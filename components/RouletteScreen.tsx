import React, { useState, useEffect, useRef } from 'react';
import { allItems } from '../constants';
import { JourneyItem } from '../types';

interface RouletteScreenProps {
    onFinish: (item: JourneyItem) => void;
}

const RouletteScreen: React.FC<RouletteScreenProps> = ({ onFinish }) => {
    const [currentItem, setCurrentItem] = useState<JourneyItem | null>(null);
    const timeoutsRef = useRef<number[]>([]);

    useEffect(() => {
        const shuffled = [...allItems].sort(() => 0.5 - Math.random());
        
        // Clear any lingering timeouts from a previous render
        timeoutsRef.current.forEach(clearTimeout);
        timeoutsRef.current = [];

        // Generate timings where each frame progressively stays longer
        const totalSteps = 25; // More steps for better progression
        const timings: number[] = [];
        let currentTime = 0;
        const initialDelay = 20; // Start extremely fast - blazing speed
        const finalDelay = 600; // End very slow for dramatic pause

        for (let i = 0; i < totalSteps; i++) {
            timings.push(Math.round(currentTime));
            // Use exponential curve that accelerates the slowdown more aggressively
            const progress = i / (totalSteps - 1); // 0 to 1
            const easedProgress = Math.pow(progress, 3); // Cubic acceleration (slower start, faster progression)
            const currentDelay = initialDelay + (finalDelay - initialDelay) * easedProgress;
            currentTime += currentDelay;
        }

        // Determine the final item that will be selected
        const finalItemIndex = (totalSteps - 1) % shuffled.length;
        const finalItem = shuffled[finalItemIndex];

        // Set up all the timeouts for the flashing images
        timings.forEach((time, index) => {
            const itemIndex = index % shuffled.length;
            const timeoutId = window.setTimeout(() => {
                setCurrentItem(shuffled[itemIndex]);
            }, time);
            timeoutsRef.current.push(timeoutId);
        });

        // The total animation duration is the time of the last flash plus a pause on the final item
        const totalAnimationDuration = currentTime + 800; // Hold on the final item for 0.8s (was 1.2s)

        const finishTimeoutId = window.setTimeout(() => {
            onFinish(finalItem);
        }, totalAnimationDuration);
        timeoutsRef.current.push(finishTimeoutId);
        
        // Cleanup function to clear all timeouts if the component unmounts mid-animation
        return () => {
            timeoutsRef.current.forEach(clearTimeout);
        };
    // The effect should run only once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="screen active bg-black flex items-center justify-center">
            {currentItem && (
                <div
                    key={currentItem.id}
                    className="absolute inset-0 bg-cover bg-center animate-roulette-flash"
                    style={{ backgroundImage: `url(${currentItem.image})` }}
                >
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center p-8">
                        <h2 
                            className="text-white text-5xl md:text-7xl font-bold text-center" 
                            style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.8)' }}
                        >
                            {currentItem.name}
                        </h2>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RouletteScreen;