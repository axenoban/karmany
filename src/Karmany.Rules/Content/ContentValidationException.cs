namespace Karmany.Rules.Content;

public sealed class ContentValidationException : Exception
{
    public ContentValidationException(string message)
        : base(message)
    {
    }
}

