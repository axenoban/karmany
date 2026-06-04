namespace Karmany.Rules.State;

public enum GamePhase
{
    Setup,
    PlayerTurn,
    Completed
}

public enum GameActionType
{
    EndTurn,
    ExploreTile,
    MoveToTile,
    FightBeast
}

public sealed record GameSetupOptions
{
    public int Seed { get; init; }
    public DateTimeOffset StartedAt { get; init; } = DateTimeOffset.UtcNow;
    public List<PlayerSetup> Players { get; init; } = new();
    public List<string> TileDeck { get; init; } = new();
}

public sealed record PlayerSetup
{
    public string PlayerId { get; init; } = "";
    public string TrainerId { get; init; } = "";
    public string ActiveKarmanyId { get; init; } = "";
    public bool IsBot { get; init; }
}

public sealed record GameAction
{
    public GameActionType Type { get; init; }
    public string PlayerId { get; init; } = "";
    public string? TargetTileInstanceId { get; init; }
    public string? BeastId { get; init; }
    public int BonusPower { get; init; }
}

public sealed record GameEvent
{
    public int Sequence { get; init; }
    public DateTimeOffset At { get; init; }
    public string Type { get; init; } = "";
    public string PlayerId { get; init; } = "";
    public string Message { get; init; } = "";
    public Dictionary<string, string> Data { get; init; } = new();
}

public sealed class GameState
{
    public int Seed { get; init; }
    public GamePhase Phase { get; set; } = GamePhase.Setup;
    public int Round { get; set; } = 1;
    public int CurrentPlayerIndex { get; set; }
    public DateTimeOffset TurnStartedAt { get; set; }
    public DateTimeOffset TurnDeadlineAt { get; set; }
    public List<PlayerState> Players { get; init; } = new();
    public BoardState Board { get; init; } = new();
    public List<string> TileDeck { get; init; } = new();
    public List<GameEvent> Events { get; init; } = new();

    public PlayerState CurrentPlayer => Players[CurrentPlayerIndex];
}

public sealed class PlayerState
{
    public string PlayerId { get; init; } = "";
    public string TrainerId { get; init; } = "";
    public string ActiveKarmanyId { get; set; } = "";
    public bool IsBot { get; init; }
    public string LocationTileInstanceId { get; set; } = "";
    public int LegacyPoints { get; set; }
    public Dictionary<string, int> Resources { get; init; } = new(StringComparer.Ordinal);
    public List<string> Hand { get; init; } = new();
    public List<string> Equipment { get; init; } = new();
}

public sealed class BoardState
{
    public Dictionary<string, TileInstance> Tiles { get; init; } = new(StringComparer.Ordinal);
}

public sealed class TileInstance
{
    public string InstanceId { get; init; } = "";
    public string TileId { get; init; } = "";
    public int Q { get; init; }
    public int R { get; init; }
    public bool Revealed { get; set; }
}

