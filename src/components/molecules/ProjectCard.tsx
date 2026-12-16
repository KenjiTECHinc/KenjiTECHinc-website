import { Badge } from '../atoms/Badge';
import { ExternalButton } from '../atoms/ExternalButton';

interface ProjectCardProps {
    title: string;
    description: string;
    techStack: string[];
    repoLink: string;
    imageLink?: string | null;
    liveLink?: string | null;
}

export function ProjectCard({ title, description, techStack, repoLink }: ProjectCardProps) {
    return (
        <div className="flex h-full min-h-64 flex-col rounded-md border border-border-200 bg-white px-8 py-6">
            <h6>{title}</h6>
            <p className="mt-2 grow">{description}</p>

            <div className="mt-6 mb-6 flex flex-wrap gap-2">
                {techStack.sort().map((tech, index) => (
                    <Badge key={index} text={tech} />
                ))}
            </div>

            <div className="mt-auto">
                <ExternalButton href={repoLink}>
                    Go to Project
                </ExternalButton>
            </div>
        </div>
    );
}
