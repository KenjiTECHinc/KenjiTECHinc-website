import type { ReactNode } from 'react';

interface ExternalButtonProps {
    href: string;
    children: ReactNode;
}

export function ExternalButton({ href, children }: ExternalButtonProps) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`control control-primary ${href === '' ? 'pointer-events-none opacity-50' : ''}`}
        >
            {children}
        </a>
    );
}
