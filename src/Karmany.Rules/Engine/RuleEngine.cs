using Karmany.Rules.Content;
using Karmany.Rules.State;

namespace Karmany.Rules.Engine;

public sealed class RuleEngine
{
    private readonly GameContent _content;

    public RuleEngine(GameContent content)
    {
        ContentValidator.ValidateAndThrow(content);
        _content = content;
    }

    public GameState StartGame(GameSetupOptions options)
    {
        ValidateSetup(options);

        var state = new GameState
        {
            Seed = options.Seed,
            Phase = GamePhase.PlayerTurn,
            TurnStartedAt = options.StartedAt,
            TurnDeadlineAt = options.StartedAt.AddSeconds(_content.Rules.TurnSeconds)
        };

        var startingTile = new TileInstance
        {
            InstanceId = "tile_000",
            TileId = _content.Rules.StartingTileId,
            Q = 0,
            R = 0,
            Revealed = true
        };
        state.Board.Tiles.Add(startingTile.InstanceId, startingTile);

        var tileDeck = options.TileDeck.Count > 0
            ? options.TileDeck.ToList()
            : _content.Tiles.Keys.Where(id => id != _content.Rules.StartingTileId).ToList();

        var rng = new DeterministicRandom(options.Seed);
        rng.Shuffle(tileDeck);
        state.TileDeck.AddRange(tileDeck);

        var hiddenPositions = HexPositionsAroundOrigin(tileDeck.Count);
        for (var i = 0; i < tileDeck.Count; i++)
        {
            var position = hiddenPositions[i];
            var instance = new TileInstance
            {
                InstanceId = $"tile_{i + 1:000}",
                TileId = tileDeck[i],
                Q = position.Q,
                R = position.R,
                Revealed = false
            };
            state.Board.Tiles.Add(instance.InstanceId, instance);
        }

        foreach (var playerSetup in options.Players)
        {
            var player = new PlayerState
            {
                PlayerId = playerSetup.PlayerId,
                TrainerId = playerSetup.TrainerId,
                ActiveKarmanyId = playerSetup.ActiveKarmanyId,
                IsBot = playerSetup.IsBot,
                LocationTileInstanceId = startingTile.InstanceId,
                LegacyPoints = _content.Rules.StartingLegacyPoints
            };

            foreach (var resourceId in _content.Resources.Keys)
            {
                player.Resources[resourceId] = 0;
            }

            foreach (var effectId in _content.Trainers[player.TrainerId].StartEffects)
            {
                ApplyEffect(state, player, effectId, options.StartedAt);
            }

            state.Players.Add(player);
        }

        AddEvent(state, options.StartedAt, "game_started", "", "Partida iniciada.");
        AddEvent(state, options.StartedAt, "turn_started", state.CurrentPlayer.PlayerId, "Turno iniciado.");
        return state;
    }

    public IReadOnlyList<GameActionType> GetLegalActions(GameState state, string playerId)
    {
        if (state.Phase != GamePhase.PlayerTurn || state.CurrentPlayer.PlayerId != playerId)
        {
            return Array.Empty<GameActionType>();
        }

        return new[]
        {
            GameActionType.ExploreTile,
            GameActionType.MoveToTile,
            GameActionType.FightBeast,
            GameActionType.EndTurn
        };
    }

    public IReadOnlyList<GameEvent> ApplyAction(GameState state, GameAction action, DateTimeOffset now)
    {
        if (state.Phase != GamePhase.PlayerTurn)
        {
            throw new RulesException("The game is not accepting player actions.");
        }

        if (state.CurrentPlayer.PlayerId != action.PlayerId)
        {
            throw new RulesException("It is not this player's turn.");
        }

        var startSequence = state.Events.Count;
        var player = state.CurrentPlayer;

        switch (action.Type)
        {
            case GameActionType.EndTurn:
                AddEvent(state, now, "turn_ended", player.PlayerId, "Turno finalizado.");
                AdvanceTurn(state, now);
                break;

            case GameActionType.ExploreTile:
                ExploreTile(state, player, action.TargetTileInstanceId, now);
                break;

            case GameActionType.MoveToTile:
                MoveToTile(state, player, action.TargetTileInstanceId, now);
                break;

            case GameActionType.FightBeast:
                FightBeast(state, player, action.BeastId, action.BonusPower, now);
                break;

            default:
                throw new RulesException($"Unsupported action '{action.Type}'.");
        }

        return state.Events.Skip(startSequence).ToList();
    }

    public IReadOnlyList<GameEvent> ExpireTurnIfNeeded(GameState state, DateTimeOffset now)
    {
        if (state.Phase != GamePhase.PlayerTurn || now < state.TurnDeadlineAt)
        {
            return Array.Empty<GameEvent>();
        }

        var startSequence = state.Events.Count;
        AddEvent(state, now, "turn_expired", state.CurrentPlayer.PlayerId, "El jugador perdio su turno por tiempo.");
        AdvanceTurn(state, now);
        return state.Events.Skip(startSequence).ToList();
    }

    private void ExploreTile(GameState state, PlayerState player, string? tileInstanceId, DateTimeOffset now)
    {
        var tile = RequireTile(state, tileInstanceId);
        var current = state.Board.Tiles[player.LocationTileInstanceId];
        if (tile.Revealed)
        {
            throw new RulesException("The target tile is already revealed.");
        }

        if (!AreAdjacent(current, tile))
        {
            throw new RulesException("Only adjacent hidden tiles can be explored.");
        }

        tile.Revealed = true;
        var tileDefinition = _content.Tiles[tile.TileId];
        AddEvent(state, now, "tile_revealed", player.PlayerId, $"Revela {tileDefinition.Name}.", new()
        {
            ["tileInstanceId"] = tile.InstanceId,
            ["tileId"] = tile.TileId
        });

        foreach (var effectId in tileDefinition.ExploreEffects)
        {
            ApplyEffect(state, player, effectId, now);
        }
    }

    private void MoveToTile(GameState state, PlayerState player, string? tileInstanceId, DateTimeOffset now)
    {
        var target = RequireTile(state, tileInstanceId);
        var current = state.Board.Tiles[player.LocationTileInstanceId];
        if (!target.Revealed)
        {
            throw new RulesException("Cannot move to a hidden tile.");
        }

        if (!AreAdjacent(current, target))
        {
            throw new RulesException("Cannot move to a non-adjacent tile.");
        }

        player.LocationTileInstanceId = target.InstanceId;
        var tileDefinition = _content.Tiles[target.TileId];
        AddEvent(state, now, "player_moved", player.PlayerId, $"Se mueve a {tileDefinition.Name}.", new()
        {
            ["tileInstanceId"] = target.InstanceId,
            ["tileId"] = target.TileId
        });

        foreach (var effectId in tileDefinition.RouteEffects)
        {
            ApplyEffect(state, player, effectId, now);
        }
    }

    private void FightBeast(GameState state, PlayerState player, string? beastId, int bonusPower, DateTimeOffset now)
    {
        if (string.IsNullOrWhiteSpace(beastId) || !_content.Beasts.TryGetValue(beastId, out var beast))
        {
            throw new RulesException($"Unknown beast '{beastId}'.");
        }

        var karmany = _content.Karmany[player.ActiveKarmanyId];
        var totalPower = karmany.Power + Math.Max(0, bonusPower);
        var won = totalPower >= beast.Defense;

        AddEvent(state, now, "combat_resolved", player.PlayerId, won ? $"Derrota a {beast.Name}." : $"Pierde contra {beast.Name}.", new()
        {
            ["beastId"] = beastId,
            ["power"] = totalPower.ToString(),
            ["defense"] = beast.Defense.ToString(),
            ["result"] = won ? "win" : "loss"
        });

        if (won)
        {
            player.LegacyPoints += beast.LegacyReward;
            AddEvent(state, now, "legacy_points_gained", player.PlayerId, $"+{beast.LegacyReward} PL.", new()
            {
                ["amount"] = beast.LegacyReward.ToString()
            });

            foreach (var reward in beast.ResourceRewards)
            {
                AddResource(state, player, reward.Resource, reward.Amount, now);
            }
        }
        else
        {
            foreach (var effectId in beast.DefeatEffects)
            {
                ApplyEffect(state, player, effectId, now);
            }
        }
    }

    private void ApplyEffect(GameState state, PlayerState player, string effectId, DateTimeOffset now)
    {
        var effect = _content.Effects[effectId];
        switch (effect.Kind)
        {
            case "grant_resource":
                AddResource(state, player, RequireResource(effect), effect.Amount, now);
                break;

            case "lose_resource":
                AddResource(state, player, RequireResource(effect), -effect.Amount, now);
                break;

            case "gain_legacy_points":
                player.LegacyPoints += effect.Amount;
                AddEvent(state, now, "legacy_points_gained", player.PlayerId, $"+{effect.Amount} PL.", new()
                {
                    ["effectId"] = effectId,
                    ["amount"] = effect.Amount.ToString()
                });
                break;

            case "composite":
                foreach (var nestedEffect in effect.Effects)
                {
                    ApplyEffect(state, player, nestedEffect, now);
                }
                break;

            case "peek_tiles":
            case "draw_cards":
            case "modify_power":
                AddEvent(state, now, "effect_pending_choice", player.PlayerId, $"Efecto pendiente: {effect.Kind}.", new()
                {
                    ["effectId"] = effectId
                });
                break;

            default:
                throw new RulesException($"Unsupported effect kind '{effect.Kind}' for '{effectId}'.");
        }
    }

    private static string RequireResource(EffectDefinition effect)
    {
        if (string.IsNullOrWhiteSpace(effect.Resource))
        {
            throw new RulesException($"Effect '{effect.Kind}' requires a resource.");
        }

        return effect.Resource;
    }

    private void AddResource(GameState state, PlayerState player, string resourceId, int amount, DateTimeOffset now)
    {
        player.Resources.TryGetValue(resourceId, out var current);
        var next = Math.Max(0, current + amount);
        player.Resources[resourceId] = next;

        var resource = _content.Resources[resourceId];
        var sign = amount >= 0 ? "+" : "";
        AddEvent(state, now, "resource_changed", player.PlayerId, $"{sign}{amount} {resource.Abbreviation}.", new()
        {
            ["resource"] = resourceId,
            ["amount"] = amount.ToString(),
            ["total"] = next.ToString()
        });
    }

    private void AdvanceTurn(GameState state, DateTimeOffset now)
    {
        state.CurrentPlayerIndex++;
        if (state.CurrentPlayerIndex >= state.Players.Count)
        {
            state.CurrentPlayerIndex = 0;
            state.Round++;
            AddEvent(state, now, "round_started", "", $"Ronda {state.Round} iniciada.", new()
            {
                ["round"] = state.Round.ToString()
            });
        }

        state.TurnStartedAt = now;
        state.TurnDeadlineAt = now.AddSeconds(_content.Rules.TurnSeconds);
        AddEvent(state, now, "turn_started", state.CurrentPlayer.PlayerId, "Turno iniciado.");
    }

    private TileInstance RequireTile(GameState state, string? tileInstanceId)
    {
        if (string.IsNullOrWhiteSpace(tileInstanceId) || !state.Board.Tiles.TryGetValue(tileInstanceId, out var tile))
        {
            throw new RulesException($"Unknown tile instance '{tileInstanceId}'.");
        }

        return tile;
    }

    private void ValidateSetup(GameSetupOptions options)
    {
        if (options.Players.Count < _content.Rules.PlayersMin || options.Players.Count > _content.Rules.PlayersMax)
        {
            throw new RulesException($"Player count must be between {_content.Rules.PlayersMin} and {_content.Rules.PlayersMax}.");
        }

        var playerIds = new HashSet<string>(StringComparer.Ordinal);
        foreach (var player in options.Players)
        {
            if (!playerIds.Add(player.PlayerId))
            {
                throw new RulesException($"Duplicated player id '{player.PlayerId}'.");
            }

            if (!_content.Trainers.ContainsKey(player.TrainerId))
            {
                throw new RulesException($"Unknown trainer '{player.TrainerId}'.");
            }

            if (!_content.Karmany.ContainsKey(player.ActiveKarmanyId))
            {
                throw new RulesException($"Unknown Karmany '{player.ActiveKarmanyId}'.");
            }
        }

        foreach (var tileId in options.TileDeck)
        {
            if (!_content.Tiles.ContainsKey(tileId))
            {
                throw new RulesException($"Unknown tile '{tileId}'.");
            }
        }
    }

    private static bool AreAdjacent(TileInstance a, TileInstance b)
    {
        var dq = a.Q - b.Q;
        var dr = a.R - b.R;
        return Math.Abs(dq) <= 1 && Math.Abs(dr) <= 1 && Math.Abs(dq + dr) <= 1 && (dq != 0 || dr != 0);
    }

    private static List<(int Q, int R)> HexPositionsAroundOrigin(int count)
    {
        var positions = new List<(int Q, int R)>();
        var radius = 1;
        while (positions.Count < count)
        {
            for (var q = -radius; q <= radius; q++)
            {
                for (var r = -radius; r <= radius; r++)
                {
                    var s = -q - r;
                    if (Math.Max(Math.Abs(q), Math.Max(Math.Abs(r), Math.Abs(s))) == radius)
                    {
                        positions.Add((q, r));
                        if (positions.Count == count)
                        {
                            return positions;
                        }
                    }
                }
            }

            radius++;
        }

        return positions;
    }

    private static void AddEvent(GameState state, DateTimeOffset at, string type, string playerId, string message, Dictionary<string, string>? data = null)
    {
        state.Events.Add(new GameEvent
        {
            Sequence = state.Events.Count + 1,
            At = at,
            Type = type,
            PlayerId = playerId,
            Message = message,
            Data = data ?? new Dictionary<string, string>()
        });
    }
}

