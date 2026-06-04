using System.Text.Json;

namespace Karmany.Rules.Content;

public static class ContentLoader
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNameCaseInsensitive = true,
        ReadCommentHandling = JsonCommentHandling.Skip,
        AllowTrailingCommas = true
    };

    public static GameContent FromJson(string json)
    {
        var content = JsonSerializer.Deserialize<GameContent>(json, JsonOptions)
            ?? throw new ContentValidationException("Content JSON could not be deserialized.");

        ContentValidator.ValidateAndThrow(content);
        return content;
    }

    public static GameContent FromFile(string path)
    {
        return FromJson(File.ReadAllText(path));
    }
}

