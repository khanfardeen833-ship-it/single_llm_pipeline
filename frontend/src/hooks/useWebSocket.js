import { useState, useCallback, useRef } from 'react';

export const useWebSocket = () => {
    const [slides, setSlides] = useState([]);
    const [isGenerating, setIsGenerating] = useState(false);
    const [status, setStatus] = useState('');
    const [error, setError] = useState(null);
    const wsRef = useRef(null);

    const generatePresentation = useCallback((topic, numSlides = 8) => {
        setSlides([]);
        setIsGenerating(true);
        setError(null);
        setStatus('Connecting...');

        const ws = new WebSocket('ws://localhost:8000/ws/generate');
        wsRef.current = ws;

        ws.onopen = () => {
            console.log('WebSocket connected');
            ws.send(JSON.stringify({ topic, numSlides }));
        };

        ws.onmessage = (event) => {
            const message = JSON.parse(event.data);

            switch (message.type) {
                case 'status':
                    setStatus(message.message);
                    break;
                case 'slide':
                    setSlides(prev => [...prev, message.data]);
                    break;
                case 'complete':
                    setIsGenerating(false);
                    setStatus(message.message);
                    break;
                case 'error':
                    setError(message.message);
                    setIsGenerating(false);
                    setStatus('');
                    break;
            }
        };

        ws.onerror = (error) => {
            console.error('WebSocket error:', error);
            setError('WebSocket connection failed. Make sure the backend is running.');
            setIsGenerating(false);
            setStatus('');
        };

        ws.onclose = () => {
            console.log('WebSocket closed');
            if (isGenerating) {
                setIsGenerating(false);
            }
        };
    }, [isGenerating]);

    const cancelGeneration = useCallback(() => {
        if (wsRef.current) {
            wsRef.current.close();
        }
        setIsGenerating(false);
        setStatus('Generation cancelled');
    }, []);

    return {
        slides,
        isGenerating,
        status,
        error,
        generatePresentation,
        cancelGeneration
    };
};
