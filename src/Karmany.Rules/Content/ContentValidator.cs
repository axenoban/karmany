namespace Karmany.Rules.Content;

public static class ContentValidator
{
    public static IReadOnlyList<string> Validate(GameContent content)
    {
        var errors = new List<string>();

        Require(content.Rules.PlayersMin >= 1, "rules.playersMin must be at least 1.", errors);
        Require(content.Rules.PlayersMax >= content.Rules.PlayersMin, "rules.playersMax must be >= playersMin.", errors);
        Require(content.Rules.TurnSeconds > 0, "rules.turnSeconds must be positive.", errors);
        Require(!string.IsNullOrWhiteSpace(content.Rules.StartingTileId), "rules.startingTileId is required.", errors);
        Require(content.Tiles.ContainsKey(content.Rules.StartingTileId), $"starting tile '{content.Rules.StartingTileId}' does not exist.", errors);

        ValidateKeys("resources", content.Resources.Keys, errors);
        ValidateKeys("effects", content.Effects.Keys, errors);
        ValidateKeys("tiles", content.Tiles.Keys, errors);
        ValidateKeys("trainers", content.Trainers.Keys, errors);
        ValidateKeys("karmany", content.Karmany.Keys, errors);
        ValidateKeys("beasts", content.Beasts.Keys, errors);
        ValidateKeys("equipment", content.Equipment.Keys, errors);

        foreach (var (id, effect) in content.Effects)
        {
            Require(!string.IsNullOrWhiteSpace(effect.Kind), $"effect '{id}' requires kind.", errors);
            if (!string.IsNullOrWhiteSpace(effect.Resource))
            {
                Require(content.Resources.ContainsKey(effect.Resource), $"effect '{id}' references unknown resource '{effect.Resource}'.", errors);
            }

            foreach (var nestedEffect in effect.Effects)
            {
                Require(content.Effects.ContainsKey(nestedEffect), $"effect '{id}' references unknown nested effect '{nestedEffect}'.", errors);
            }
        }

        foreach (var (id, tile) in content.Tiles)
        {
            Require(!string.IsNullOrWhiteSpace(tile.Name), $"tile '{id}' requires name.", errors);
            ValidateEffectRefs($"tile '{id}' exploreEffects", tile.ExploreEffects, content, errors);
            ValidateEffectRefs($"tile '{id}' routeEffects", tile.RouteEffects, content, errors);
        }

        foreach (var (id, trainer) in content.Trainers)
        {
            Require(!string.IsNullOrWhiteSpace(trainer.Name), $"trainer '{id}' requires name.", errors);
            ValidateEffectRefs($"trainer '{id}' passiveEffects", trainer.PassiveEffects, content, errors);
            ValidateEffectRefs($"trainer '{id}' activeEffects", trainer.ActiveEffects, content, errors);
            ValidateEffectRefs($"trainer '{id}' startEffects", trainer.StartEffects, content, errors);
        }

        foreach (var (id, karmany) in content.Karmany)
        {
            Require(!string.IsNullOrWhiteSpace(karmany.Name), $"karmany '{id}' requires name.", errors);
            Require(karmany.Power >= 0, $"karmany '{id}' power must be >= 0.", errors);
            Require(karmany.LegacyPoints >= 0, $"karmany '{id}' legacyPoints must be >= 0.", errors);
            ValidateEffectRefs($"karmany '{id}' abilityEffects", karmany.AbilityEffects, content, errors);
        }

        foreach (var (id, beast) in content.Beasts)
        {
            Require(!string.IsNullOrWhiteSpace(beast.Name), $"beast '{id}' requires name.", errors);
            Require(beast.Defense >= 0, $"beast '{id}' defense must be >= 0.", errors);
            Require(beast.LegacyReward >= 0, $"beast '{id}' legacyReward must be >= 0.", errors);
            ValidateResourceAmounts($"beast '{id}' resourceRewards", beast.ResourceRewards, content, errors);
            ValidateEffectRefs($"beast '{id}' defeatEffects", beast.DefeatEffects, content, errors);
            ValidateEffectRefs($"beast '{id}' staticEffects", beast.StaticEffects, content, errors);
        }

        foreach (var (id, equipment) in content.Equipment)
        {
            Require(!string.IsNullOrWhiteSpace(equipment.Name), $"equipment '{id}' requires name.", errors);
            ValidateResourceAmounts($"equipment '{id}' cost", equipment.Cost, content, errors);
            ValidateEffectRefs($"equipment '{id}' effects", equipment.Effects, content, errors);
        }

        return errors;
    }

    public static void ValidateAndThrow(GameContent content)
    {
        var errors = Validate(content);
        if (errors.Count > 0)
        {
            throw new ContentValidationException(string.Join(Environment.NewLine, errors));
        }
    }

    private static void ValidateKeys(string scope, IEnumerable<string> keys, List<string> errors)
    {
        var seen = new HashSet<string>(StringComparer.Ordinal);
        foreach (var key in keys)
        {
            Require(IsStableId(key), $"{scope} key '{key}' must use stable id format [a-z0-9_]+.", errors);
            Require(seen.Add(key), $"{scope} key '{key}' is duplicated.", errors);
        }
    }

    private static bool IsStableId(string value)
    {
        return value.Length > 0 && value.All(c => c is >= 'a' and <= 'z' or >= '0' and <= '9' or '_');
    }

    private static void ValidateEffectRefs(string scope, IEnumerable<string> effectIds, GameContent content, List<string> errors)
    {
        foreach (var effectId in effectIds)
        {
            Require(content.Effects.ContainsKey(effectId), $"{scope} references unknown effect '{effectId}'.", errors);
        }
    }

    private static void ValidateResourceAmounts(string scope, IEnumerable<ResourceAmount> amounts, GameContent content, List<string> errors)
    {
        foreach (var amount in amounts)
        {
            Require(content.Resources.ContainsKey(amount.Resource), $"{scope} references unknown resource '{amount.Resource}'.", errors);
            Require(amount.Amount >= 0, $"{scope} amount for '{amount.Resource}' must be >= 0.", errors);
        }
    }

    private static void Require(bool condition, string message, List<string> errors)
    {
        if (!condition)
        {
            errors.Add(message);
        }
    }
}

