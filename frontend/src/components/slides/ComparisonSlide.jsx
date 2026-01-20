export const ComparisonSlide = ({ content, design }) => {
    return (
        <div
            className="w-full h-full flex flex-col p-12"
            style={{ backgroundColor: design.backgroundColor, color: design.textColor }}
        >
            <h2 className="text-4xl font-bold mb-8 text-center" style={{ color: design.accentColor }}>
                {content.title}
            </h2>

            <div className="flex-1 grid grid-cols-2 gap-8 items-center">
                {/* Left side */}
                {content.comparison && (
                    <>
                        <div className="bg-white bg-opacity-5 rounded-2xl p-8 h-full flex flex-col">
                            <h3 className="text-3xl font-bold mb-6 text-center" style={{ color: design.accentColor }}>
                                {content.comparison.left.title}
                            </h3>
                            <div className="space-y-4 flex-1">
                                {content.comparison.left.points && content.comparison.left.points.map((point, index) => (
                                    <div key={index} className="flex items-start space-x-3">
                                        <svg className="w-6 h-6 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20" style={{ color: design.accentColor }}>
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <p className="text-lg">{point}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* VS divider */}
                        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                            <div
                                className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold border-4"
                                style={{
                                    backgroundColor: design.backgroundColor,
                                    borderColor: design.accentColor,
                                    color: design.accentColor
                                }}
                            >
                                VS
                            </div>
                        </div>

                        {/* Right side */}
                        <div className="bg-white bg-opacity-5 rounded-2xl p-8 h-full flex flex-col">
                            <h3 className="text-3xl font-bold mb-6 text-center" style={{ color: design.accentColor }}>
                                {content.comparison.right.title}
                            </h3>
                            <div className="space-y-4 flex-1">
                                {content.comparison.right.points && content.comparison.right.points.map((point, index) => (
                                    <div key={index} className="flex items-start space-x-3">
                                        <svg className="w-6 h-6 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20" style={{ color: design.accentColor }}>
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <p className="text-lg">{point}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};
