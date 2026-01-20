export const ImageSlide = ({ content, design }) => {
    return (
        <div
            className="w-full h-full flex flex-col p-12"
            style={{ backgroundColor: design.backgroundColor, color: design.textColor }}
        >
            <h2 className="text-4xl font-bold mb-8" style={{ color: design.accentColor }}>
                {content.title}
            </h2>

            <div className="flex-1 flex flex-col items-center justify-center">
                {/* Image placeholder */}
                <div
                    className="w-full max-w-3xl aspect-video rounded-lg flex items-center justify-center border-2 border-dashed"
                    style={{ borderColor: design.accentColor, backgroundColor: `${design.accentColor}15` }}
                >
                    <div className="text-center p-8">
                        <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <p className="text-sm opacity-70 italic">{content.imagePrompt || 'Image placeholder'}</p>
                    </div>
                </div>

                {content.caption && (
                    <p className="mt-4 text-lg text-center opacity-80 italic">
                        {content.caption}
                    </p>
                )}
            </div>
        </div>
    );
};
