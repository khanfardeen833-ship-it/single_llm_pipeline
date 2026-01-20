export const TimelineSlide = ({ content, design }) => {
    return (
        <div
            className="w-full h-full flex flex-col p-12"
            style={{ backgroundColor: design.backgroundColor, color: design.textColor }}
        >
            <h2 className="text-4xl font-bold mb-12" style={{ color: design.accentColor }}>
                {content.title}
            </h2>

            <div className="flex-1 flex items-center">
                <div className="w-full relative">
                    {/* Timeline line */}
                    <div
                        className="absolute left-0 right-0 h-1 top-1/2 transform -translate-y-1/2"
                        style={{ backgroundColor: design.accentColor, opacity: 0.3 }}
                    />

                    {/* Timeline items */}
                    <div className="grid grid-cols-4 gap-4">
                        {content.timeline && content.timeline.map((item, index) => (
                            <div key={index} className="relative slide-fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
                                {/* Dot */}
                                <div className="flex justify-center mb-4">
                                    <div
                                        className="w-6 h-6 rounded-full border-4 z-10"
                                        style={{
                                            backgroundColor: design.backgroundColor,
                                            borderColor: design.accentColor
                                        }}
                                    />
                                </div>

                                {/* Year */}
                                <div className="text-center mb-2">
                                    <span
                                        className="text-2xl font-bold"
                                        style={{ color: design.accentColor }}
                                    >
                                        {item.year}
                                    </span>
                                </div>

                                {/* Event */}
                                <p className="text-sm text-center leading-snug">
                                    {item.event}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
