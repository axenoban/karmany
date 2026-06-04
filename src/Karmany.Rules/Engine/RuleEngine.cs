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

        foreach (var (deckId, deck) in _content.Decks)
        {
            var cards = deck.Cards.ToList();
            rng.Shuffle(cards);
            state.Decks[deckId] = new DeckState
            {
                DeckId = deckId,
                DrawPile = cards
            };
        }

        state.EquipmentMarketDeck.AddRange(_content.Equipment.Keys);
        rng.Shuffle(state.EquipmentMarketDeck);
        RefillMarket(state);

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
            player.KnownTileInstanceIds.Add(startingTile.InstanceId);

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
        RefreshPhase(state);
        return state;
    }

    public IReadOnlyList<GameActionType> GetLegalActions(GameState state, string playerId)
    {
        if (state.Phase == GamePhase.Completed || state.CurrentPlayer.PlayerId != playerId)
        {
            return Array.Empty<GameActionType>();
        }

        if (state.Phase == GamePhase.WaitingForDecision)
        {
            return state.PendingDecisions.Any(d => d.PlayerId == playerId)
                ? new[] { GameActionType.ResolveDecision }
                : Array.Empty<GameActionType>();
        }

        return new[]
        {
            GameActionType.ExploreTile,
            GameActionType.MoveToTile,
            GameActionType.FightBeast,
            GameActionType.BuyEquipment,
            GameActionType.EndTurn
        };
    }

    public IReadOnlyList<GameEvent> ApplyAction(GameState state, GameAction action, DateTimeOffset now)
    {
        if (state.Phase == GamePhase.Completed)
        {
            throw new RulesException("The game is completed.");
        }

        if (state.CurrentPlayer.PlayerId != action.PlayerId)
        {
            throw new RulesException("It is not this player's turn.");
        }

        var startSequence = state.Events.Count;
        var player = state.CurrentPlayer;

        if (state.Phase == GamePhase.WaitingForDecision && action.Type != GameActionType.ResolveDecision)
        {
            throw new RulesException("A pending decision must be resolved before taking another action.");
        }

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

            case GameActionType.ResolveDecision:
                ResolveDecision(state, player, action.DecisionId, action.SelectedIds, now);
                break;

            case GameActionType.BuyEquipment:
                BuyEquipment(state, player, action.EquipmentId, now);
                break;

            default:
                throw new RulesException($"Unsupported action '{action.Type}'.");
        }

        RefreshPhase(state);
        return state.Events.Skip(startSequence).ToList();
    }

    public IReadOnlyList<GameEvent> ExpireTurnIfNeeded(GameState state, DateTimeOffset now)
    {
        if (state.Phase != GamePhase.PlayerTurn || now < state.TurnDeadlineAt)
        {
            return Array.Empty<GameEvent>();
        }

        var startSequence = state.Events.Count;
        if (state.PendingDecisions.Count > 0)
        {
            var pending = state.PendingDecisions.First();
            var player = state.Players.Single(p => p.PlayerId == pending.PlayerId);
            var automaticSelection = pending.Options.Take(pending.RequiredCount).ToList();
            AddEvent(state, now, "decision_auto_resolved", player.PlayerId, "Decision resuelta automaticamente por tiempo.", new()
            {
                ["decisionId"] = pending.DecisionId
            });
            ResolveDecision(state, player, pending.DecisionId, automaticSelection, now);
        }

        AddEvent(state, now, "turn_expired", state.CurrentPlayer.PlayerId, "El jugador perdio su turno por tiempo.");
        AdvanceTurn(state, now);
        RefreshPhase(state);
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
        var pendingPower = player.PendingPowerBonus;
        var totalPower = karmany.Power + pendingPower + Math.Max(0, bonusPower);
        player.PendingPowerBonus = 0;
        var won = totalPower >= beast.Defense;

        AddEvent(state, now, "combat_resolved", player.PlayerId, won ? $"Derrota a {beast.Name}." : $"Pierde contra {beast.Name}.", new()
        {
            ["beastId"] = beastId,
            ["power"] = totalPower.ToString(),
            ["pendingPower"] = pendingPower.ToString(),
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
            CheckVictory(state, player, now);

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
                CheckVictory(state, player, now);
                break;

            case "composite":
                foreach (var nestedEffect in effect.Effects)
                {
                    ApplyEffect(state, player, nestedEffect, now);
                }
                break;

            case "peek_tiles":
                PeekTiles(state, player, effect, effectId, now);
                break;

            case "draw_cards":
                DrawCards(state, player, effect, effectId, now);
                break;

            case "modify_power":
                player.PendingPowerBonus += effect.Power;
                AddEvent(state, now, "power_modified", player.PlayerId, $"+{effect.Power} Poder para el proximo combate.", new()
                {
                    ["effectId"] = effectId,
                    ["power"] = effect.Power.ToString(),
                    ["pendingPower"] = player.PendingPowerBonus.ToString()
                });
                break;

            default:
                throw new RulesException($"Unsupported effect kind '{effect.Kind}' for '{effectId}'.");
        }
    }

    private void DrawCards(GameState state, PlayerState player, EffectDefinition effect, string effectId, DateTimeOffset now)
    {
        if (string.IsNullOrWhiteSpace(effect.Deck) || !state.Decks.TryGetValue(effect.Deck, out var deck))
        {
            throw new RulesException($"Unknown deck '{effect.Deck}'.");
        }

        var drawn = new List<string>();
        for (var i = 0; i < effect.Count; i++)
        {
            var cardId = DrawOne(state, deck);
            if (cardId is null)
            {
                break;
            }

            player.Hand.Add(cardId);
            drawn.Add(cardId);
        }

        AddEvent(state, now, "cards_drawn", player.PlayerId, $"Roba {drawn.Count} carta(s).", new()
        {
            ["effectId"] = effectId,
            ["deck"] = effect.Deck,
            ["cards"] = string.Join(",", drawn)
        });

        var discardCount = GetMetadataInt(effect, "discard");
        if (discardCount > 0 && player.Hand.Count > 0)
        {
            var required = Math.Min(discardCount, player.Hand.Count);
            var decision = new PendingDecision
            {
                DecisionId = $"decision_{state.Events.Count + 1:0000}",
                PlayerId = player.PlayerId,
                Type = "discard_cards",
                SourceEffectId = effectId,
                DeckId = effect.Deck,
                RequiredCount = required,
                Options = player.Hand.ToList()
            };
            state.PendingDecisions.Add(decision);
            AddEvent(state, now, "decision_requested", player.PlayerId, $"Descarta {required} carta(s).", new()
            {
                ["decisionId"] = decision.DecisionId,
                ["type"] = decision.Type,
                ["options"] = string.Join(",", decision.Options),
                ["requiredCount"] = required.ToString()
            });
        }
    }

    private string? DrawOne(GameState state, DeckState deck)
    {
        if (deck.DrawPile.Count == 0 && deck.DiscardPile.Count > 0)
        {
            deck.DrawPile.AddRange(deck.DiscardPile);
            deck.DiscardPile.Clear();
            var rng = new DeterministicRandom(unchecked(state.Seed + state.Events.Count * 397));
            rng.Shuffle(deck.DrawPile);
        }

        if (deck.DrawPile.Count == 0)
        {
            return null;
        }

        var cardId = deck.DrawPile[0];
        deck.DrawPile.RemoveAt(0);
        return cardId;
    }

    private void PeekTiles(GameState state, PlayerState player, EffectDefinition effect, string effectId, DateTimeOffset now)
    {
        var candidates = state.Board.Tiles.Values
            .Where(tile => !tile.Revealed && !player.KnownTileInstanceIds.Contains(tile.InstanceId))
            .Where(tile => MatchesPeekScope(state, player, tile, effect.Scope))
            .OrderBy(tile => tile.InstanceId, StringComparer.Ordinal)
            .Take(Math.Max(1, effect.Count))
            .ToList();

        foreach (var tile in candidates)
        {
            player.KnownTileInstanceIds.Add(tile.InstanceId);
        }

        AddEvent(state, now, "tiles_peeked", player.PlayerId, $"Mira {candidates.Count} loseta(s).", new()
        {
            ["effectId"] = effectId,
            ["tiles"] = string.Join(",", candidates.Select(tile => $"{tile.InstanceId}:{tile.TileId}"))
        });
    }

    private bool MatchesPeekScope(GameState state, PlayerState player, TileInstance tile, string? scope)
    {
        if (scope == "adjacent_hidden")
        {
            return AreAdjacent(state.Board.Tiles[player.LocationTileInstanceId], tile);
        }

        if (scope == "level_1")
        {
            return _content.Tiles[tile.TileId].Level == "1";
        }

        return true;
    }

    private void ResolveDecision(GameState state, PlayerState player, string? decisionId, IReadOnlyList<string> selectedIds, DateTimeOffset now)
    {
        var decision = state.PendingDecisions.FirstOrDefault(d => d.DecisionId == decisionId && d.PlayerId == player.PlayerId);
        if (decision is null)
        {
            throw new RulesException($"Unknown decision '{decisionId}'.");
        }

        if (selectedIds.Count != decision.RequiredCount)
        {
            throw new RulesException($"Decision '{decision.DecisionId}' requires {decision.RequiredCount} selection(s).");
        }

        foreach (var selectedId in selectedIds)
        {
            if (!decision.Options.Contains(selectedId, StringComparer.Ordinal))
            {
                throw new RulesException($"Selection '{selectedId}' is not valid for decision '{decision.DecisionId}'.");
            }
        }

        switch (decision.Type)
        {
            case "discard_cards":
                if (decision.DeckId is null || !state.Decks.TryGetValue(decision.DeckId, out var deck))
                {
                    throw new RulesException($"Decision '{decision.DecisionId}' has unknown deck '{decision.DeckId}'.");
                }

                foreach (var cardId in selectedIds)
                {
                    if (!player.Hand.Remove(cardId))
                    {
                        throw new RulesException($"Card '{cardId}' is not in player hand.");
                    }

                    deck.DiscardPile.Add(cardId);
                }

                AddEvent(state, now, "cards_discarded", player.PlayerId, $"Descarta {selectedIds.Count} carta(s).", new()
                {
                    ["decisionId"] = decision.DecisionId,
                    ["deck"] = decision.DeckId,
                    ["cards"] = string.Join(",", selectedIds)
                });
                break;

            default:
                throw new RulesException($"Unsupported decision type '{decision.Type}'.");
        }

        state.PendingDecisions.Remove(decision);
    }

    private void BuyEquipment(GameState state, PlayerState player, string? equipmentId, DateTimeOffset now)
    {
        if (string.IsNullOrWhiteSpace(equipmentId) || !_content.Equipment.TryGetValue(equipmentId, out var equipment))
        {
            throw new RulesException($"Unknown equipment '{equipmentId}'.");
        }

        if (!state.Market.Contains(equipmentId, StringComparer.Ordinal))
        {
            throw new RulesException($"Equipment '{equipmentId}' is not available in the market.");
        }

        foreach (var cost in equipment.Cost)
        {
            player.Resources.TryGetValue(cost.Resource, out var current);
            if (current < cost.Amount)
            {
                throw new RulesException($"Not enough resource '{cost.Resource}' to buy '{equipmentId}'.");
            }
        }

        foreach (var cost in equipment.Cost)
        {
            AddResource(state, player, cost.Resource, -cost.Amount, now);
        }

        state.Market.Remove(equipmentId);
        player.Equipment.Add(equipmentId);
        AddEvent(state, now, "equipment_bought", player.PlayerId, $"Compra {equipment.Name}.", new()
        {
            ["equipmentId"] = equipmentId
        });

        RefillMarket(state);
    }

    private static int GetMetadataInt(EffectDefinition effect, string name)
    {
        if (!effect.Metadata.TryGetValue(name, out var value) || !value.TryGetInt32(out var result))
        {
            return 0;
        }

        return result;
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
        if (state.PendingDecisions.Count > 0)
        {
            throw new RulesException("Cannot advance turn while decisions are pending.");
        }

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

    private void CheckVictory(GameState state, PlayerState player, DateTimeOffset now)
    {
        if (state.Phase == GamePhase.Completed || player.LegacyPoints < _content.Rules.LegacyTarget)
        {
            return;
        }

        state.Phase = GamePhase.Completed;
        state.WinnerPlayerId = player.PlayerId;
        AddEvent(state, now, "game_completed", player.PlayerId, $"{player.PlayerId} gana la partida.", new()
        {
            ["winnerPlayerId"] = player.PlayerId,
            ["legacyPoints"] = player.LegacyPoints.ToString()
        });
    }

    private void RefillMarket(GameState state)
    {
        while (state.Market.Count < _content.Rules.MarketSize && state.EquipmentMarketDeck.Count > 0)
        {
            var equipmentId = state.EquipmentMarketDeck[0];
            state.EquipmentMarketDeck.RemoveAt(0);
            state.Market.Add(equipmentId);
        }
    }

    private static void RefreshPhase(GameState state)
    {
        if (state.Phase == GamePhase.Completed)
        {
            return;
        }

        state.Phase = state.PendingDecisions.Count > 0
            ? GamePhase.WaitingForDecision
            : GamePhase.PlayerTurn;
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
