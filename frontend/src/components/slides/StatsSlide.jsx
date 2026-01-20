export const StatsSlide = ({ content, design }) => {
    return (
        <div
            className="w-full h-full flex flex-col p-12"
            style={{ backgroundColor: design.backgroundColor, color: design.textColor }}
        >
            <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: design.accentColor }}>
                {content.title}
            </h2>

            <div className="flex-1 grid grid-cols-2 gap-8">
                {content.stats && content.stats.map((stat, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-center justify-center bg-white bg-opacity-5 rounded-2xl p-8 slide-fade-in"
                        style={{ animationDelay: `${index * 0.15}s` }}
                    >
                        <div
                            className="text-7xl font-bold mb-4"
                            style={{ color: design.accentColor }}
                        >
                            {stat.value}
                        </div>
                        <p className="text-xl text-center opacity-90">
                            {stat.label}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};
