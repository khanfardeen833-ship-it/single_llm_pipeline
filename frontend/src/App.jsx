import { useState, useEffect } from 'react';
import { useWebSocket } from './hooks/useWebSocket';
import { HTMLSlideRenderer } from './components/HTMLSlideRenderer';
import './index.css';

function App() {
  const [topic, setTopic] = useState('');
  const [numSlides, setNumSlides] = useState(8);
  const { slides, isGenerating, status, error, generatePresentation, cancelGeneration } = useWebSocket();

  const handleGenerate = (e) => {
    e.preventDefault();
    if (topic.trim()) {
      generatePresentation(topic, numSlides);
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5] text-slate-900 font-sans">
      {/* Top Navigation / Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          {isGenerating ? (
            <button
              onClick={cancelGeneration}
              className="px-4 py-1.5 border border-gray-300 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          ) : (
            <div className="w-20" /> /* Placeholder to keep title centered */
          )}
        </div>

        <div className="flex-1 text-center">
          <h1 className="text-lg font-semibold text-gray-800 tracking-tight">
            {topic || 'AI Presentation Designer'}
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs text-gray-400 font-medium uppercase tracking-widest">
            {slides.length > 0 ? `${slides.length} slides generated` : ''}
          </span>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto pb-20">
        {/* Input Form - only show if not generated yet or want to create new */}
        {slides.length === 0 && !isGenerating && (
          <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
            <div className="w-full max-w-xl bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
              <h2 className="text-3xl font-bold mb-6 text-center text-gray-900">What's your topic?</h2>
              <form onSubmit={handleGenerate} className="space-y-6">
                <div>
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g., The Future of Artificial Intelligence"
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-lg transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Number of Slides: {numSlides}</label>
                  <input
                    type="range"
                    min="4"
                    max="15"
                    value={numSlides}
                    onChange={(e) => setNumSlides(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all transform active:scale-[0.98]"
                >
                  Generate Presentation
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Status Messages */}
        {(status || isGenerating) && slides.length === 0 && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] animate-pulse">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-6"></div>
            <p className="text-xl text-gray-600 font-medium">{status || 'Analyzing topic...'}</p>
          </div>
        )}

        {/* Error Notification */}
        {error && (
          <div className="fixed bottom-6 right-6 bg-red-600 text-white px-6 py-4 rounded-xl shadow-2xl z-[100] animate-bounce">
            <p className="font-bold">Error: {error}</p>
          </div>
        )}

        {/* Grid View of Slides */}
        {slides.length > 0 && (
          <div className="slide-grid">
            {slides.map((slide, index) => (
              <div
                key={index}
                className="slide-card animate-fade-in group relative"
              >
                <HTMLSlideRenderer slide={slide} />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors pointer-events-none" />
                <div className="absolute top-4 left-4 w-8 h-8 bg-black/50 backdrop-blur-md text-white flex items-center justify-center rounded-full text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  {index + 1}
                </div>
              </div>
            ))}

            {/* Loading Placeholder if generating */}
            {isGenerating && (
              <div className="slide-card bg-gray-100 flex flex-col items-center justify-center border-2 border-dashed border-gray-300">
                <div className="w-10 h-10 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-sm text-gray-400 font-medium uppercase tracking-widest">{status || 'Generating...'}</p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Floating Action Button for New Gen when slides exist */}
      {slides.length > 0 && !isGenerating && (
        <button
          onClick={() => window.location.reload()}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white text-gray-800 px-8 py-3 rounded-full shadow-2xl border border-gray-200 font-bold hover:bg-gray-50 transition-all z-50 flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Presentation
        </button>
      )}
    </div>
  );
}

export default App;
