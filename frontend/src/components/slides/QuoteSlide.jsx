export const QuoteSlide = ({ content, design }) => {
    return (
        <div
            className="w-full h-full flex flex-col items-center justify-center p-12 relative"
            style={{ backgroundColor: design.backgroundColor, color: design.textColor }}
        >
            {/* Large quotation mark */}
            <div
                className="absolute top-16 left-16 text-9xl font-serif opacity-10"
                style={{ color: design.accentColor }}
            >
                "
            </div>

            <div className="max-w-4xl z-10">
                <p className="text-4xl italic text-center leading-relaxed mb-8">
                    {content.quote}
                </p>

                {content.author && (
                    <p className="text-2xl text-center opacity-80">
                        <span style={{ color: design.accentColor }}>—</span> {content.author}
                    </p>
                )}
            </div>

            {/* Bottom quotation mark */}
            <div
                className="absolute bottom-16 right-16 text-9xl font-serif opacity-10 rotate-180"
                style={{ color: design.accentColor }}
            >
                "
            </div>
        </div>
    );
};
