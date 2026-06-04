using System.Text.Json;

namespace Karmany.Rules.Content;

public sealed record GameContent
{
    public string SchemaVersion { get; init; } = "1.0.0";
    public string ContentVersion { get; init; } = "0.1.0";
    public RuleConfig Rules { get; init; } = new();
    public Dictionary<string, ResourceDefinition> Resources { get; init; } = new();
    public Dictionary<string, EffectDefinition> Effects { get; init; } = new();
    public Dictionary<string, TileDefinition> Tiles { get; init; } = new();
    public Dictionary<string, TrainerDefinition> Trainers { get; init; } = new();
    public Dictionary<string, KarmanyDefinition> Karmany { get; init; } = new();
    public Dictionary<string, BeastDefinition> Beasts { get; init; } = new();
    public Dictionary<string, EquipmentDefinition> Equipment { get; init; } = new();
    public Dictionary<string, CardDefinition> Cards { get; init; } = new();
    public Dictionary<string, DeckDefinition> Decks { get; init; } = new();
}

public sealed record RuleConfig
{
    public int PlayersMin { get; init; } = 2;
    public int PlayersMax { get; init; } = 4;
    public int TurnSeconds { get; init; } = 60;
    public int StartingHandSize { get; init; } = 0;
    public int StartingLegacyPoints { get; init; } = 0;
    public int LegacyTarget { get; init; } = 10;
    public int MarketSize { get; init; } = 3;
    public string StartingTileId { get; init; } = "";
}

public sealed record ResourceDefinition
{
    public string Name { get; init; } = "";
    public string Abbreviation { get; init; } = "";
    public bool IsScore { get; init; }
    public bool IsPremiumGameplayResource { get; init; }
}

public sealed record EffectDefinition
{
    public string Kind { get; init; } = "";
    public string? Resource { get; init; }
    public int Amount { get; init; }
    public int Count { get; init; }
    public int Power { get; init; }
    public string? Deck { get; init; }
    public string? Scope { get; init; }
    public string? ChoiceGroup { get; init; }
    public List<string> Effects { get; init; } = new();
    public Dictionary<string, JsonElement> Metadata { get; init; } = new();
}

public sealed record TileDefinition
{
    public string Name { get; init; } = "";
    public string Level { get; init; } = "";
    public string Image { get; init; } = "";
    public List<string> Tags { get; init; } = new();
    public List<string> ExploreEffects { get; init; } = new();
    public List<string> RouteEffects { get; init; } = new();
}

public sealed record TrainerDefinition
{
    public string Name { get; init; } = "";
    public string Role { get; init; } = "";
    public string Image { get; init; } = "";
    public List<string> PassiveEffects { get; init; } = new();
    public List<string> ActiveEffects { get; init; } = new();
    public List<string> StartEffects { get; init; } = new();
}

public sealed record KarmanyDefinition
{
    public string Name { get; init; } = "";
    public string Level { get; init; } = "";
    public string Type { get; init; } = "";
    public int Power { get; init; }
    public int LinkDefense { get; init; }
    public int LegacyPoints { get; init; }
    public string Image { get; init; } = "";
    public string Acquisition { get; init; } = "";
    public List<string> AbilityEffects { get; init; } = new();
}

public sealed record BeastDefinition
{
    public string Name { get; init; } = "";
    public string Classification { get; init; } = "";
    public int Defense { get; init; }
    public int LegacyReward { get; init; }
    public string Image { get; init; } = "";
    public List<ResourceAmount> ResourceRewards { get; init; } = new();
    public List<string> DefeatEffects { get; init; } = new();
    public List<string> StaticEffects { get; init; } = new();
}

public sealed record EquipmentDefinition
{
    public string Name { get; init; } = "";
    public string Rarity { get; init; } = "";
    public string Image { get; init; } = "";
    public List<ResourceAmount> Cost { get; init; } = new();
    public List<string> Effects { get; init; } = new();
}

public sealed record CardDefinition
{
    public string Name { get; init; } = "";
    public string Type { get; init; } = "";
    public string Image { get; init; } = "";
    public int Power { get; init; }
    public List<string> Effects { get; init; } = new();
}

public sealed record DeckDefinition
{
    public string Name { get; init; } = "";
    public List<string> Cards { get; init; } = new();
}

public sealed record ResourceAmount
{
    public string Resource { get; init; } = "";
    public int Amount { get; init; }
}
