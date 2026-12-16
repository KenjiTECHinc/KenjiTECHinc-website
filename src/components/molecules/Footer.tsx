export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="mt-auto w-full bg-primary-550 py-12 md:py-16">
            <div className="mx-auto flex w-full max-w-[1088px] flex-col items-center px-6">
                <p className="text-caption text-white">
                    © {currentYear} Kenji. All rights reserved.
                </p>

                <p className="mt-2 text-caption text-white">
                    Designed and built with love 🥰.
                </p>
            </div>
        </footer>
    );
}
