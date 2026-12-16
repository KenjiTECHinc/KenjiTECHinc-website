interface BadgeProps {
    text: string;
}

export function Badge({ text }: BadgeProps) {
    return (
        <span className="inline-flex h-[26px] items-center rounded-xs bg-primary-100 px-2 text-[12px] font-medium tracking-[0.02em] text-primary-650">
            {text}
        </span>
    );
}
