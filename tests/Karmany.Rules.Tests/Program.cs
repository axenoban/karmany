using Karmany.Rules.Content;
using Karmany.Rules.Engine;
using Karmany.Rules.State;

var root = FindRepositoryRoot();
var contentPath = Path.Combine(root, "content", "core", "core.content.json");
var content = ContentLoader.FromFile(contentPath);
var engine = new RuleEngine(content);
var now = new DateTimeOffset(2026, 6, 3, 20, 0, 0, TimeSpan.Zero);

var state = engine.StartGame(new GameSetupOptions
{
    Seed = 42,
    StartedAt = now,
    TileDeck = ["bosque_raices"],
    Players =
    [
        new PlayerSetup { PlayerId = "p1", TrainerId = "alderion", ActiveKarmanyId = "terrakor" },
        new PlayerSetup { PlayerId = "p2", TrainerId = "lyra", ActiveKarmanyId = "aquaris", IsBot = true },
        new PlayerSetup { PlayerId = "p3", TrainerId = "dorian", ActiveKarmanyId = "pyrox", IsBot = true },
        new PlayerSetup { PlayerId = "p4", TrainerId = "nara", ActiveKarmanyId = "lumirra", IsBot = true }
    ]
});

AssertEqual(GamePhase.PlayerTurn, state.Phase, "game starts in player turn phase");
AssertEqual(4, state.Players.Count, "game has four players");
AssertEqual("p1", state.CurrentPlayer.PlayerId, "p1 starts");
AssertEqual(now.AddSeconds(60), state.TurnDeadlineAt, "turn deadline uses content turnSeconds");

engine.ApplyAction(state, new GameAction
{
    Type = GameActionType.ExploreTile,
    PlayerId = "p1",
    TargetTileInstanceId = "tile_001"
}, now.AddSeconds(5));

Assert(state.Board.Tiles["tile_001"].Revealed, "explore reveals hidden tile");
AssertEqual(2, state.Players[0].Resources["mn"], "explore applies grant resource effect");

engine.ApplyAction(state, new GameAction
{
    Type = GameActionType.MoveToTile,
    PlayerId = "p1",
    TargetTileInstanceId = "tile_001"
}, now.AddSeconds(10));

AssertEqual("tile_001", state.Players[0].LocationTileInstanceId, "move changes player location");
AssertEqual(3, state.Players[0].Resources["mn"], "route effect grants additional resource");

engine.ApplyAction(state, new GameAction
{
    Type = GameActionType.FightBeast,
    PlayerId = "p1",
    BeastId = "garravol",
    BonusPower = 2
}, now.AddSeconds(20));

AssertEqual(1, state.Players[0].LegacyPoints, "winning combat grants legacy points");
AssertEqual(5, state.Players[0].Resources["mn"], "winning combat grants beast reward resources");

engine.ApplyAction(state, new GameAction
{
    Type = GameActionType.EndTurn,
    PlayerId = "p1"
}, now.AddSeconds(25));

AssertEqual("p2", state.CurrentPlayer.PlayerId, "end turn advances to next player");

engine.ExpireTurnIfNeeded(state, now.AddSeconds(86));
AssertEqual("p3", state.CurrentPlayer.PlayerId, "expired turn advances to next player");

Console.WriteLine("Karmany.Rules.Tests passed.");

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

