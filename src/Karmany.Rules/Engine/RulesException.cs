namespace Karmany.Rules.Engine;

public sealed class RulesException : Exception
{
    public RulesException(string message)
        : base(message)
    {
    }
}

