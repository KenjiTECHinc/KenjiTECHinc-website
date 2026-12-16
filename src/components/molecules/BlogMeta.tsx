import { formatBlogDate } from '../../data/blogs';

interface BlogMetaProps {
    publishedAt: string;
    readMinutes: number;
    className?: string;
}

const metadataTextClasses = 'font-sans text-caption font-medium text-text-500';

export function BlogMeta({
    publishedAt,
    readMinutes,
    className = '',
}: BlogMetaProps) {
    return (
        <div className={`flex items-center divide-x divide-border-200 ${className}`}>
            <time
                dateTime={publishedAt}
                className={`${metadataTextClasses} pr-3`}
            >
                {formatBlogDate(publishedAt)}
            </time>
            <span className={`${metadataTextClasses} pl-3`}>
                {readMinutes} min read
            </span>
        </div>
    );
}
