import { TitleSlide } from './slides/TitleSlide';
import { ContentSlide } from './slides/ContentSlide';
import { TwoColumnSlide } from './slides/TwoColumnSlide';
import { ImageSlide } from './slides/ImageSlide';
import { QuoteSlide } from './slides/QuoteSlide';
import { TimelineSlide } from './slides/TimelineSlide';
import { ComparisonSlide } from './slides/ComparisonSlide';
import { StatsSlide } from './slides/StatsSlide';
import { ListSlide } from './slides/ListSlide';
import { ConclusionSlide } from './slides/ConclusionSlide';

const slideComponents = {
    'title': TitleSlide,
    'content': ContentSlide,
    'two-column': TwoColumnSlide,
    'image': ImageSlide,
    'quote': QuoteSlide,
    'timeline': TimelineSlide,
    'comparison': ComparisonSlide,
    'stats': StatsSlide,
    'list': ListSlide,
    'conclusion': ConclusionSlide,
};

export const SlideRenderer = ({ slide, isActive }) => {
    const SlideComponent = slideComponents[slide.type] || ContentSlide;

    return (
        <div
            className={`slide-container w-full h-full ${isActive ? 'active' : 'opacity-50'}`}
        >
            <SlideComponent
                content={slide.content}
                design={slide.design}
                slideNumber={slide.slideNumber}
            />

            {/* Slide number indicator */}
            <div className="absolute bottom-4 right-4 text-sm opacity-50">
                {slide.slideNumber}
            </div>
        </div>
    );
};
