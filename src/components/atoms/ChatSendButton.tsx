interface ChatSendButtonProps {
    disabled?: boolean;
}

export function ChatSendButton({ disabled = false }: ChatSendButtonProps) {
    return (
        <button
            type="submit"
            disabled={disabled}
            aria-label="Send message"
            className="control control-primary shrink-0"
        >
            Send
        </button>
    );
}
