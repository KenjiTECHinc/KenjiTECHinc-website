import { InternalLinkButton } from '../atoms/InternalLinkButton';
import { Footer } from '../molecules/Footer';
import { ProjectsGrid } from '../organisms/ProjectsGrid';
import projectsData from '../../data/projects.json';
import { useScrollToTop } from '../../hooks/useScrollToTop';

export function ProjectsPage() {
    useScrollToTop();

    return (
        <div className="flex min-h-screen flex-col bg-white">
            <main className="grow">
                <section className="flex flex-col items-center px-6 py-12 md:py-section">
                    <div className="w-full max-w-[1088px]">
                        <InternalLinkButton to="/" variant="outline" label="Return to Home">
                            ← Return to Home
                        </InternalLinkButton>

                        <h3 className="mt-16 text-center">
                            Projects 🏗️
                        </h3>

                        {projectsData.length === 0 ? (
                            <p className="mt-6 text-center">
                                No projects to display at the moment. Please check back later!
                            </p>
                        ) : (
                            <div className="mt-4">
                                <ProjectsGrid groupedProjects={projectsData} />
                            </div>
                        )}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
