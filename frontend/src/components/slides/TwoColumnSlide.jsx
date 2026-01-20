export const TwoColumnSlide = ({ content, design }) => {
    return (
        <div
            className="w-full h-full flex flex-col p-12"
            style={{ backgroundColor: design.backgroundColor, color: design.textColor }}
        >
            <h2 className="text-4xl font-bold mb-8" style={{ color: design.accentColor }}>
                {content.title}
            </h2>

            <div className="flex-1 grid grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="flex flex-col">
                    {content.leftColumn && (
                        <>
                            <h3 className="text-2xl font-semibold mb-4 opacity-90">
                                {content.leftColumn.heading}
                            </h3>
                            <div className="space-y-3">
                                {content.leftColumn.points && content.leftColumn.points.map((point, index) => (
                                    <div key={index} className="flex items-start space-x-3">
                                        <div
                                            className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                                            style={{ backgroundColor: design.accentColor }}
                                        />
                                        <p className="text-lg">{point}</p>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>

                {/* Divider */}
                <div className="absolute left-1/2 top-24 bottom-12 w-px opacity-20" style={{ backgroundColor: design.textColor }} />

                {/* Right Column */}
                <div className="flex flex-col">
                    {content.rightColumn && (
                        <>
                            <h3 className="text-2xl font-semibold mb-4 opacity-90">
                                {content.rightColumn.heading}
                            </h3>
                            <div className="space-y-3">
                                {content.rightColumn.points && content.rightColumn.points.map((point, index) => (
                                    <div key={index} className="flex items-start space-x-3">
                                        <div
                                            className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                                            style={{ backgroundColor: design.accentColor }}
                                        />
                                        <p className="text-lg">{point}</p>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};
