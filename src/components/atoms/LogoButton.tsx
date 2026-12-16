import type { ReactNode } from 'react';
import { SiGmail } from 'react-icons/si';
import { FaLinkedin, FaGithub, FaGlobe } from 'react-icons/fa6';

const lip = 'active:translate-y-1 active:shadow-none';

const colorVariants = {
    Linkedin: `bg-sky-650 text-white shadow-[0_4px_0_0_var(--color-sky-800)] hover:bg-sky-800 ${lip}`,
    Github: `bg-zinc-800 text-white shadow-[0_4px_0_0_var(--color-zinc-900)] hover:bg-zinc-900 ${lip}`,
    Gmail: `bg-red-650 text-white shadow-[0_4px_0_0_var(--color-red-700)] hover:bg-red-700 ${lip}`,
    Default: `bg-primary-550 text-white shadow-[0_4px_0_0_var(--color-primary-700)] hover:bg-primary-600 ${lip}`
} as const;

type LogoName = keyof typeof colorVariants;

const iconMap = {
    Linkedin: FaLinkedin,
    Github: FaGithub,
    Gmail: SiGmail,
    Default: FaGlobe
} satisfies Record<LogoName, unknown>;

interface LogoButtonProps {
    href: string;
    /** Unrecognized names fall back to the Default colour and globe icon. */
    name: string;
    children: ReactNode;
}

export function LogoButton({ href, name, children }: LogoButtonProps) {
    const logoKey: LogoName = name in colorVariants ? (name as LogoName) : 'Default';
    const activeColorClasses = colorVariants[logoKey];
    const IconComponent = iconMap[logoKey];

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`control control-lg ${activeColorClasses} ${href === '' ? 'pointer-events-none opacity-50' : ''}`}
        >
            <span className="flex items-center justify-center" aria-label={name}>
                <IconComponent aria-hidden="true" className="mr-2 h-5 w-5" />
                {children}
            </span>
        </a>
    );
}
