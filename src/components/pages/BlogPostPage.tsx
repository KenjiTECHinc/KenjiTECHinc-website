// src/components/pages/BlogPostPage.tsx
import type { MDXComponents } from 'mdx/types';
import { useLayoutEffect } from 'react';
import type { MouseEventHandler } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { InternalLinkButton } from '../atoms/InternalLinkButton';
import { Footer } from '../molecules/Footer';
import { getBlogBySlug } from '../../data/blogs';
import type { BlogNavigationState } from '../../lib/blogScroll';

const customMdxComponents: MDXComponents = {
    a: (props) => (
        <a
            {...props}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary-600 underline decoration-primary-300 underline-offset-4 hover:text-primary-800"
        >
            {props.children}
        </a>
    ),
    // Add styling to the <ul> wrapper
    ul: (props) => (
        <ul className="list-none pl-4 space-y-2 my-4
                [&>li]:relative [&>li]:pl-8 
                [&>li::before]:content-['🚀'] [&>li::before]:absolute [&>li::before]:left-0 [&>li::before]:top-0 
                text-base font-medium text-text-500">
            {props.children}
        </ul>
    ),
    ol: (props) => (
        <ol className="list-decimal list-inside pl-4 space-y-2 my-4 
                text-base font-medium text-text-500 marker:font-semibold marker:text-text-600">
            {props.children}
        </ol>
    ),
};

export function BlogPostPage() {
    const { slug } = useParams<{ slug: string }>();
    const location = useLocation();
    const navigate = useNavigate();
    const blog = getBlogBySlug(slug);
    const navigationState = location.state as BlogNavigationState | null;

    useLayoutEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }, [slug]);

    const handleBackToBlogs: MouseEventHandler<HTMLAnchorElement> = (event) => {
        if (!navigationState?.fromBlogs) return;

        event.preventDefault();
        navigate(-1);
    };

    if (!blog) {
        return (
            <div className="flex min-h-screen flex-col bg-white">
                <main className="flex grow items-center justify-center px-6 py-12 md:py-section">
                    <section className="w-full max-w-[802px] rounded-md border border-border-200 bg-white px-6 py-8 text-center md:px-8">
                        <h3>Blog Not Found</h3>
                        <p className="mt-4">
                            This blog post does not exist or may have moved.
                        </p>
                        <div className="mt-6">
                            <InternalLinkButton
                                to="/blogs"
                                variant="outline"
                                onClick={handleBackToBlogs}
                                label="Return to Blogs"
                            >
                                ← Return to Blogs
                            </InternalLinkButton>
                        </div>
                    </section>
                </main>
                <Footer />
            </div>
        );
    }

    const { Content } = blog;

    return (
        <div className="flex min-h-screen flex-col items-center bg-white px-6 py-12 md:py-section">

            <div className="mb-12 w-full max-w-[802px]">
                <InternalLinkButton
                    to="/blogs"
                    variant="outline"
                    onClick={handleBackToBlogs}
                    label="Back to Blogs"
                >
                    ← Back to Blogs
                </InternalLinkButton>
            </div>

            {/* Tailwind's 'prose' class still styles all the standard Markdown elements perfectly */}
            <article className="prose w-full max-w-[802px] rounded-md border border-border-200 bg-white px-6 py-6 font-sans md:px-8 md:py-8 prose-headings:font-mono prose-headings:font-semibold prose-headings:text-text-900 prose-p:text-base prose-p:font-medium prose-p:text-text-500 prose-a:text-primary-600">

                {/* Render the MDX just like any other React component */}
                <Content components={customMdxComponents} />

            </article>

        </div>
    );
}