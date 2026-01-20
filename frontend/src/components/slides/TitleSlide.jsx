export const TitleSlide = ({ content, design }) => {
    return (
        <div
            className="w-full h-full flex flex-col items-center justify-center p-12 relative overflow-hidden"
            style={{ backgroundColor: design.backgroundColor, color: design.textColor }}
        >
            {/* Accent decoration */}
            <div
                className="absolute top-0 left-0 w-full h-2"
                style={{ backgroundColor: design.accentColor }}
            />
            <div
                className="absolute bottom-0 right-0 w-64 h-64 opacity-10 rounded-full blur-3xl"
                style={{ backgroundColor: design.accentColor }}
            />

            <h1 className="text-6xl font-bold text-center mb-6 z-10">
                {content.title}
            </h1>
            {content.subtitle && (
                <p className="text-2xl text-center opacity-80 z-10">
                    {content.subtitle}
                </p>
            )}
        </div>
    );
};
