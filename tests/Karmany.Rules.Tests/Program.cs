using Karmany.Rules.Content;
using Karmany.Rules.Engine;
using Karmany.Rules.State;

var root = FindRepositoryRoot();
var contentPath = Path.Combine(root, "content", "core", "core.content.json");
var content = ContentLoader.FromFile(contentPath);
var engine = new RuleEngine(content);
var now = new DateTimeOffset(2026, 6, 3, 20, 0, 0, TimeSpan.Zero);

var state = StartTestGame(engine, now, ["bosque_raices"]);

AssertEqual(GamePhase.PlayerTurn, state.Phase, "game starts in player turn phase");
AssertEqual(4, state.Players.Count, "game has four players");
AssertEqual("p1", state.CurrentPlayer.PlayerId, "p1 starts");
AssertEqual(now.AddSeconds(60), state.TurnDeadlineAt, "turn deadline uses content turnSeconds");
AssertEqual(3, state.Market.Count, "market is filled from equipment content");
AssertEqual(4, state.Decks["resonance"].DrawPile.Count, "resonance deck is initialized");

engine.ApplyAction(state, new GameAction
{
    Type = GameActionType.ExploreTile,
    PlayerId = "p1",
    TargetTileInstanceId = "tile_001"
}, now.AddSeconds(5));

Assert(state.Board.Tiles["tile_001"].Revealed, "explore reveals hidden tile");
AssertEqual(2, state.Players[0].Resources["mn"], "explore applies grant resource effect");
AssertEqual(GamePhase.WaitingForDecision, state.Phase, "draw and discard creates a pending decision");
AssertEqual(2, state.Players[0].Hand.Count, "draw effect adds cards to hand");
AssertEqual(1, state.PendingDecisions.Count, "one discard decision is pending");

var discardDecision = state.PendingDecisions.Single();
engine.ApplyAction(state, new GameAction
{
    Type = GameActionType.ResolveDecision,
    PlayerId = "p1",
    DecisionId = discardDecision.DecisionId,
    SelectedIds = [state.Players[0].Hand[0]]
}, now.AddSeconds(6));

AssertEqual(GamePhase.PlayerTurn, state.Phase, "resolving decision returns to player turn");
AssertEqual(1, state.Players[0].Hand.Count, "discard decision removes selected card from hand");
AssertEqual(1, state.Decks["resonance"].DiscardPile.Count, "discarded card goes to deck discard pile");

engine.ApplyAction(state, new GameAction
{
    Type = GameActionType.MoveToTile,
    PlayerId = "p1",
    TargetTileInstanceId = "tile_001"
}, now.AddSeconds(10));

AssertEqual("tile_001", state.Players[0].LocationTileInstanceId, "move changes player location");
AssertEqual(3, state.Players[0].Resources["mn"], "route effect grants additional resource");

var marketEquipment = state.Market[0];
state.Players[0].Resources["mn"] = 10;
state.Players[0].Resources["mr"] = 10;
state.Players[0].Resources["ek"] = 10;
engine.ApplyAction(state, new GameAction
{
    Type = GameActionType.BuyEquipment,
    PlayerId = "p1",
    EquipmentId = marketEquipment
}, now.AddSeconds(12));

AssertContains(marketEquipment, state.Players[0].Equipment, "buying equipment adds it to player inventory");
Assert(!state.Market.Contains(marketEquipment), "bought equipment leaves market");

engine.ApplyAction(state, new GameAction
{
    Type = GameActionType.FightBeast,
    PlayerId = "p1",
    BeastId = "garravol",
    BonusPower = 2
}, now.AddSeconds(20));

AssertEqual(1, state.Players[0].LegacyPoints, "winning combat grants legacy points");
AssertEqual(12, state.Players[0].Resources["mn"], "winning combat grants beast reward resources after test setup");

engine.ApplyAction(state, new GameAction
{
    Type = GameActionType.EndTurn,
    PlayerId = "p1"
}, now.AddSeconds(25));

AssertEqual("p2", state.CurrentPlayer.PlayerId, "end turn advances to next player");

engine.ExpireTurnIfNeeded(state, now.AddSeconds(86));
AssertEqual("p3", state.CurrentPlayer.PlayerId, "expired turn advances to next player");

var victoryState = StartTestGame(engine, now, ["puente_musgo"]);
engine.ApplyAction(victoryState, new GameAction
{
    Type = GameActionType.ExploreTile,
    PlayerId = "p1",
    TargetTileInstanceId = "tile_001"
}, now.AddSeconds(1));

var victoryDiscard = victoryState.PendingDecisions.Single();
engine.ApplyAction(victoryState, new GameAction
{
    Type = GameActionType.ResolveDecision,
    PlayerId = "p1",
    DecisionId = victoryDiscard.DecisionId,
    SelectedIds = [victoryState.Players[0].Hand[0]]
}, now.AddSeconds(2));

engine.ApplyAction(victoryState, new GameAction
{
    Type = GameActionType.MoveToTile,
    PlayerId = "p1",
    TargetTileInstanceId = "tile_001"
}, now.AddSeconds(3));

AssertEqual(2, victoryState.Players[0].PendingPowerBonus, "route effect stores power bonus for next combat");
victoryState.Players[0].LegacyPoints = 4;
engine.ApplyAction(victoryState, new GameAction
{
    Type = GameActionType.FightBeast,
    PlayerId = "p1",
    BeastId = "garravol"
}, now.AddSeconds(4));

AssertEqual(0, victoryState.Players[0].PendingPowerBonus, "combat consumes pending power bonus");
AssertEqual(GamePhase.Completed, victoryState.Phase, "reaching legacy target completes game");
AssertEqual("p1", victoryState.WinnerPlayerId, "winner is recorded");

Console.WriteLine("Karmany.Rules.Tests passed.");

static GameState StartTestGame(RuleEngine engine, DateTimeOffset now, List<string> tileDeck)
{
    return engine.StartGame(new GameSetupOptions
    {
        Seed = 42,
        StartedAt = now,
        TileDeck = tileDeck,
        Players =
        [
            new PlayerSetup { PlayerId = "p1", TrainerId = "alderion", ActiveKarmanyId = "terrakor" },
            new PlayerSetup { PlayerId = "p2", TrainerId = "lyra", ActiveKarmanyId = "aquaris", IsBot = true },
            new PlayerSetup { PlayerId = "p3", TrainerId = "dorian", ActiveKarmanyId = "pyrox", IsBot = true },
            new PlayerSetup { PlayerId = "p4", TrainerId = "nara", ActiveKarmanyId = "lumirra", IsBot = true }
        ]
    });
}

static string FindRepositoryRoot()
{
    var current = AppContext.BaseDirectory;
    while (!string.IsNullOrWhiteSpace(current))
    {
        if (File.Exists(Path.Combine(current, "content", "core", "core.content.json")))
        {
            return current;
        }

        var parent = Directory.GetParent(current);
        if (parent is null)
        {
            break;
        }

        current = parent.FullName;
    }

    throw new InvalidOperationException("Could not find repository root.");
}

static void Assert(bool condition, string message)
{
    if (!condition)
    {
        throw new InvalidOperationException($"Assertion failed: {message}");
    }
}

static void AssertEqual<T>(T expected, T actual, string message)
{
    if (!EqualityComparer<T>.Default.Equals(expected, actual))
    {
        throw new InvalidOperationException($"Assertion failed: {message}. Expected '{expected}', got '{actual}'.");
    }
}

static void AssertContains<T>(T expected, IEnumerable<T> values, string message)
{
    if (!values.Contains(expected))
    {
        throw new InvalidOperationException($"Assertion failed: {message}. Expected collection to contain '{expected}'.");
    }
}
