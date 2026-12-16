import type { ChatSuggestion } from '../../lib/chatSuggestions';

interface ChatSuggestionListProps {
    suggestions: ChatSuggestion[];
    disabled?: boolean;
    onSelect: (prompt: string) => void;
}

export function ChatSuggestionList({
    suggestions,
    disabled = false,
    onSelect,
}: ChatSuggestionListProps) {
    if (suggestions.length === 0) return null;

    return (
        <div className="absolute inset-x-0 bottom-0 z-10 hidden gap-3 overflow-x-auto bg-transparent px-4 py-4 [scrollbar-color:var(--color-border-200)_transparent] [scrollbar-width:thin] md:flex">
            {suggestions.map((suggestion, index) => (
                <button
                    key={`${suggestion.label}-${index}`}
                    type="button"
                    disabled={disabled}
                    onClick={() => onSelect(suggestion.prompt)}
                    className="control shrink-0 whitespace-nowrap bg-border-100 text-text-700 hover:bg-primary-100 hover:text-primary-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {suggestion.label}
                </button>
            ))}
        </div>
    );
}
