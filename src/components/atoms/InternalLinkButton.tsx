import { Link } from 'react-router-dom';
import type { MouseEventHandler, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'outline';
type ButtonSize = 'compact' | 'lg';

interface InternalLinkButtonProps {
    to: string;
    children: ReactNode;
    variant?: ButtonVariant;
    size?: ButtonSize;
    label?: string;
    state?: unknown;
    onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export function InternalLinkButton({
    to,
    children,
    variant = 'primary',
    size = 'compact',
    label,
    state,
    onClick,
}: InternalLinkButtonProps) {
    const variantClass = variant === 'outline' ? 'control-secondary' : 'control-primary';
    const sizeClass = size === 'lg' ? 'control-lg' : '';
    const lipClass = variant === 'primary' && size === 'lg' ? 'control-lip' : '';

    return (
        <Link
            to={to}
            state={state}
            onClick={onClick}
            className={`control ${sizeClass} ${variantClass} ${lipClass}`}
            aria-label={label}
        >
            {children}
        </Link>
    );
}
