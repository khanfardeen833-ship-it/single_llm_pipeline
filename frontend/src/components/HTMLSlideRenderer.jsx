import { useEffect, useRef, useState } from 'react';

export const HTMLSlideRenderer = ({ slide }) => {
    const iframeRef = useRef(null);
    const [scale, setScale] = useState(1);
    const containerRef = useRef(null);

    useEffect(() => {
        const updateScale = () => {
            if (containerRef.current) {
                const container = containerRef.current;
                const containerWidth = container.clientWidth;
                const containerHeight = container.clientHeight;

                // Templates are 1280x720
                const slideWidth = 1280;
                const slideHeight = 720;

                const scaleX = containerWidth / slideWidth;
                const scaleY = containerHeight / slideHeight;
                const newScale = Math.min(scaleX, scaleY);

                setScale(newScale);
            }
        };

        updateScale();
        window.addEventListener('resize', updateScale);
        return () => window.removeEventListener('resize', updateScale);
    }, []);

    useEffect(() => {
        if (iframeRef.current && slide.html) {
            const iframe = iframeRef.current;
            const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;

            iframeDoc.open();
            iframeDoc.write(slide.html);
            iframeDoc.close();
        }
    }, [slide.html]);

    return (
        <div
            ref={containerRef}
            className="w-full h-full flex items-center justify-center bg-black overflow-hidden"
            style={{ aspectRatio: '16/9' }}
        >
            <div
                style={{
                    width: '1280px',
                    height: '720px',
                    transform: `scale(${scale})`,
                    transformOrigin: 'center center',
                }}
            >
                <iframe
                    ref={iframeRef}
                    className="w-full h-full"
                    style={{
                        width: '1280px',
                        height: '720px',
                        border: 'none',
                        display: 'block',
                        backgroundColor: 'transparent'
                    }}
                    sandbox="allow-same-origin allow-scripts"
                    title={`Slide ${slide.slideNumber}`}
                />
            </div>
        </div>
    );
};
