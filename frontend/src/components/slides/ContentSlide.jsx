export const ContentSlide = ({ content, design }) => {
    return (
        <div
            className="w-full h-full flex flex-col p-12"
            style={{ backgroundColor: design.backgroundColor, color: design.textColor }}
        >
            <h2 className="text-4xl font-bold mb-8" style={{ color: design.accentColor }}>
                {content.title}
            </h2>

            <div className="flex-1 flex flex-col justify-center space-y-4">
                {content.bullets && content.bullets.map((bullet, index) => (
                    <div key={index} className="flex items-start space-x-4 slide-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                        <div
                            className="w-3 h-3 rounded-full mt-2 flex-shrink-0"
                            style={{ backgroundColor: design.accentColor }}
                        />
                        <p className="text-xl leading-relaxed">{bullet}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};
