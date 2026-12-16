import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ProjectCard } from '../molecules/ProjectCard';
import type { YearGroup } from '../../types';

interface ProjectsGridProps {
    groupedProjects: YearGroup[];
}

interface ProjectTagSelectProps {
    tags: string[];
    value: string;
    onChange: (tag: string) => void;
}

const selectType = 'break-words text-left text-[14.5px] font-medium leading-[1.35] tracking-[0.01em]';

function ProjectTagSelect({ tags, value, onChange }: ProjectTagSelectProps) {
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const longestTag = tags.reduce((longest, tag) => (tag.length > longest.length ? tag : longest), tags[0] ?? '');

    useEffect(() => {
        if (!open) return;

        const handlePointerDown = (event: MouseEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setOpen(false);
        };

        document.addEventListener('mousedown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [open]);

    return (
        <div ref={rootRef} className="relative z-30 grid w-max max-w-full">
            <span
                aria-hidden
                className={`invisible col-start-1 row-start-1 max-w-full px-2 py-[7px] pr-8 ${selectType}`}
            >
                {longestTag}
            </span>
            <button
                type="button"
                className={`relative col-start-1 row-start-1 flex min-h-[34px] w-full items-center rounded-sm bg-border-100 px-2 py-[7px] pr-8 text-text-900 ${selectType}`}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-labelledby="project-filter-label"
                onClick={() => setOpen((current) => !current)}
            >
                <span className="break-words">{value}</span>
                <ChevronDown
                    aria-hidden
                    className={`pointer-events-none absolute top-1/2 right-2 h-4 w-4 -translate-y-1/2 text-text-700 ${open ? 'rotate-180' : ''}`}
                />
            </button>
            {open && (
                <ul
                    role="listbox"
                    aria-labelledby="project-filter-label"
                    className="absolute top-full left-0 z-20 mt-1 max-h-60 w-full overflow-x-hidden overflow-y-auto scroll-smooth rounded-md border border-border-200 bg-white shadow-[0_14px_19px_-9px_rgba(33,37,48,0.28)]"
                >
                    {tags.map((tag) => {
                        const selected = tag === value;
                        return (
                            <li key={tag} className="border-b border-border-200 last:border-b-0">
                                <button
                                    type="button"
                                    role="option"
                                    aria-selected={selected}
                                    className={`min-h-[34px] w-full px-2 py-[7px] ${selectType} ${selected ? 'bg-primary-100 text-primary-700' : 'text-text-900 hover:bg-border-100'}`}
                                    onClick={() => {
                                        onChange(tag);
                                        setOpen(false);
                                    }}
                                >
                                    {tag}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}

export function ProjectsGrid({ groupedProjects }: ProjectsGridProps) {
    const [activeFilter, setActiveFilter] = useState('All');

    const allProjectsFlat = groupedProjects.flatMap(group => group.projects);
    const uniqueSortedTags = [...new Set(allProjectsFlat.flatMap(project => project.techStack))].sort();
    const allTags = ['All', ...uniqueSortedTags];

    return (
        <section>
            <div className="mb-8 flex max-w-full flex-wrap items-center justify-center gap-2">
                <p id="project-filter-label">I'm looking for projects that uses...</p>
                <ProjectTagSelect tags={allTags} value={activeFilter} onChange={setActiveFilter} />
            </div>

            <div className="space-y-section">
                {groupedProjects.map((yearGroup) => {
                    const filteredProjectsForYear = activeFilter === 'All'
                        ? yearGroup.projects
                        : yearGroup.projects.filter(project => project.techStack.includes(activeFilter));

                    if (filteredProjectsForYear.length === 0) {
                        return null;
                    }

                    return (
                        <div key={yearGroup.year}>
                            <div className="mb-6 flex items-center">
                                <h4 className="mr-4">
                                    {yearGroup.year}
                                </h4>
                                <div className="h-px grow bg-border-200"></div>
                            </div>

                            <div className="grid grid-cols-1 gap-12 md:grid-cols-2 xl:grid-cols-3">
                                {filteredProjectsForYear.map(project => (
                                    <ProjectCard
                                        key={project.id}
                                        title={project.title}
                                        description={project.description}
                                        techStack={project.techStack}
                                        repoLink={project.repoUrl}
                                    />
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            {allProjectsFlat.filter(project => activeFilter === 'All' || project.techStack.includes(activeFilter)).length === 0 && (
                <div className="mt-12 w-full text-center">
                    <p>No projects found right now.</p>
                </div>
            )}
        </section>
    );
}
