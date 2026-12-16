import { ButtonCollection } from '../molecules/ButtonCollection';
import { InternalLinkButton } from '../atoms/InternalLinkButton';
import { Footer } from '../molecules/Footer';

import connectData from '../../data/connect.json';


export function HomePage() {
    return (
        <div className="flex min-h-screen flex-col">
            <main className="flex flex-1 flex-col">
                <section className="mx-auto flex w-full max-w-[1088px] flex-1 flex-col items-center justify-center px-6 py-12 text-center md:py-section">
                    <h1>
                        Hi, I'm Kenji 👋
                    </h1>
                    <h2 className="mt-4">
                        Welcome to my personal website!
                    </h2>

                    <p className="kicker mt-12">Just looking to connect? 🤝</p>
                    <ButtonCollection buttons={connectData} />

                    <div className="mt-16 flex flex-wrap items-center justify-center gap-3">
                        <InternalLinkButton to="/agent" size="lg" label="Visit Agent Page">
                            Visit Agent 🤖
                        </InternalLinkButton>

                        <InternalLinkButton to="/blogs" size="lg" label="View Blogs">
                            View Blogs 📝
                        </InternalLinkButton>

                        <InternalLinkButton to="/projects" size="lg" label="View Projects">
                            View Projects 🏗️
                        </InternalLinkButton>
                    </div>

                    <p className="mt-12 max-w-[36rem] text-balance">
                        This website is constantly under development, so expect new features and updates in the future! 🚀
                    </p>
                </section>
            </main>
            <Footer />
        </div>
    )
}
