export const ConclusionSlide = ({ content, design }) => {
    return (
        <div
            className="w-full h-full flex flex-col p-12 relative overflow-hidden"
            style={{ backgroundColor: design.backgroundColor, color: design.textColor }}
        >
            {/* Decorative elements */}
            <div
                className="absolute top-0 right-0 w-96 h-96 opacity-10 rounded-full blur-3xl"
                style={{ backgroundColor: design.accentColor }}
            />

            <h2 className="text-5xl font-bold mb-12 z-10" style={{ color: design.accentColor }}>
                {content.title || 'Key Takeaways'}
            </h2>

            <div className="flex-1 flex flex-col justify-center space-y-6 z-10">
                {content.bullets && content.bullets.map((bullet, index) => (
                    <div
                        key={index}
                        className="flex items-start space-x-4 slide-fade-in"
                        style={{ animationDelay: `${index * 0.15}s` }}
                    >
                        <svg
                            className="w-8 h-8 flex-shrink-0 mt-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            style={{ color: design.accentColor }}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                        <p className="text-2xl leading-relaxed">{bullet}</p>
                    </div>
                ))}
            </div>

            {/* Bottom accent line */}
            <div
                className="absolute bottom-0 left-0 w-full h-2 z-10"
                style={{ backgroundColor: design.accentColor }}
            />
        </div>
    );
};
