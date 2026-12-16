import { useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { InternalLinkButton } from '../atoms/InternalLinkButton';
import { Footer } from '../molecules/Footer';
import { BlogGrid } from '../organisms/BlogGrid';
import { blogs } from '../../data/blogs';
import { consumeBlogsScrollPosition } from '../../lib/blogScroll';

export function BlogsPage() {
    const location = useLocation();
    const navigationType = useNavigationType();

    useLayoutEffect(() => {
        const scrollY = consumeBlogsScrollPosition(location.key);

        if (navigationType !== 'POP' || scrollY === null) {
            window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
            return;
        }

        const animationFrame = requestAnimationFrame(() => {
            window.scrollTo({ top: scrollY, left: 0, behavior: 'auto' });
        });

        return () => cancelAnimationFrame(animationFrame);
    }, [location.key, navigationType]);

    return (
        <div className="flex min-h-screen flex-col bg-white">
            <main className="mx-auto w-full max-w-[1088px] flex-1 px-6 py-12 md:py-section">
                <InternalLinkButton to="/" variant="outline" label="Return to Home">
                    ← Return to Home
                </InternalLinkButton>

                <section className="mt-16">
                    <h3 className="text-center">The Great&apos;s Blogs 📝</h3>
                    <p className="lead mx-auto mt-4 max-w-[65ch] text-center">No AI-slop blogs zone, all content are from my genuine interests, thoughts and experiences.</p>
                    <div className="mt-12">
                        <BlogGrid blogs={blogs} />
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
