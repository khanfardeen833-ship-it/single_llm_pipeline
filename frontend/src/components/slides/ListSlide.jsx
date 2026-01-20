export const ListSlide = ({ content, design }) => {
    return (
        <div
            className="w-full h-full flex flex-col p-12"
            style={{ backgroundColor: design.backgroundColor, color: design.textColor }}
        >
            <h2 className="text-4xl font-bold mb-8" style={{ color: design.accentColor }}>
                {content.title}
            </h2>

            <div className="flex-1 flex flex-col justify-center space-y-6">
                {content.bullets && content.bullets.map((item, index) => (
                    <div
                        key={index}
                        className="flex items-center space-x-6 bg-white bg-opacity-5 rounded-xl p-6 slide-fade-in"
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        <div
                            className="w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0"
                            style={{ backgroundColor: design.accentColor, color: design.backgroundColor }}
                        >
                            {index + 1}
                        </div>
                        <p className="text-xl">{item}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};
