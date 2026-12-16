import { MessageCircle, X } from 'lucide-react';

interface ChatLauncherButtonProps {
    isOpen: boolean;
    onDark?: boolean;
    onClick: () => void;
}

export function ChatLauncherButton({ isOpen, onDark = false, onClick }: ChatLauncherButtonProps) {
    const colorClasses = onDark
        ? 'bg-white text-primary-550 hover:bg-primary-50'
        : 'bg-primary-550 text-white hover:bg-primary-600';

    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={isOpen ? 'Close chat' : 'Open chat'}
            className={`flex h-16 w-16 cursor-pointer items-center justify-center rounded-full shadow-[0_10px_24px_-8px_rgba(33,37,48,0.35)] ${colorClasses}`}
        >
            {isOpen ? (
                <X aria-hidden="true" className="h-6 w-6" />
            ) : (
                <MessageCircle aria-hidden="true" className="h-6 w-6" />
            )}
        </button>
    );
}
