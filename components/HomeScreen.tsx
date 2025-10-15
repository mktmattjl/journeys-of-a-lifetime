
import React, { useRef, useEffect, useCallback } from 'react';

interface HomeScreenProps {
    isActive: boolean;
    onNavigate: () => void;
    sessionActive: boolean;
    toggleSession: () => void;
    onShowLogs: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ isActive, onNavigate, sessionActive, toggleSession, onShowLogs }) => {
    const pressTimer = useRef<number | null>(null);
    const lastTap = useRef(0);
    const logoRef = useRef<HTMLDivElement>(null);

    const handlePointerDown = useCallback(() => {
        pressTimer.current = window.setTimeout(() => {
            toggleSession();
        }, 1500);
    }, [toggleSession]);

    const handlePointerUp = useCallback(() => {
        if (pressTimer.current) {
            clearTimeout(pressTimer.current);
            pressTimer.current = null;
        }
    }, []);

    const handleTouchend = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
        const currentTime = new Date().getTime();
        const tapLength = currentTime - lastTap.current;
        if (tapLength < 300 && tapLength > 0) {
            if (logoRef.current && logoRef.current.contains(e.target as Node)) {
                onShowLogs();
            }
        }
        lastTap.current = currentTime;
    }, [onShowLogs]);

    useEffect(() => {
        return () => {
            if (pressTimer.current) {
                clearTimeout(pressTimer.current);
            }
        };
    }, []);

    const bgImage = "/images/Main.jpg";

    return (
        <div 
            id="home-screen" 
            className={`screen bg-cover bg-center cursor-pointer ${isActive ? 'active' : ''}`} 
            style={{ backgroundImage: `url(${bgImage})` }}
            onClick={onNavigate}
            onTouchEnd={handleTouchend}
        >
            <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col justify-center items-center">
                <div className="ken-burns absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${bgImage})` }}></div>
                <div className="absolute inset-0 bg-black bg-opacity-30"></div>

                <div
                    ref={logoRef}
                    id="logo-container" 
                    className={`z-10 text-center transition-all duration-500 absolute top-24 left-1/2 transform -translate-x-1/2 ${sessionActive ? 'border-2 border-brand-accent rounded-2xl p-4' : ''}`}
                    onPointerDown={handlePointerDown}
                    onPointerUp={handlePointerUp}
                    onPointerLeave={handlePointerUp}
                    onClick={(e) => e.stopPropagation()}
                >
                    <h1 className="text-5xl md:text-7xl text-white tracking-widest" style={{ textShadow: '3px 3px 12px rgba(0,0,0,0.9), 0px 0px 20px rgba(0,0,0,0.5)' }}>
                        Journeys of a Lifetime
                    </h1>
                    <p className="text-white text-xl mt-4" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.8), 0px 0px 16px rgba(0,0,0,0.4)' }}>Tap to begin</p>
                </div>

            </div>
        </div>
    );
};

export default HomeScreen;
