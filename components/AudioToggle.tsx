
import React, { useState, useRef, useCallback } from 'react';
import AudioOnIcon from './icons/AudioOnIcon';
import AudioOffIcon from './icons/AudioOffIcon';

const AudioToggle: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const toggleAudio = useCallback((e: React.MouseEvent) => {
        e.stopPropagation();
        if (!audioRef.current) {
            audioRef.current = document.getElementById('ambient-audio') as HTMLAudioElement;
        }

        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
                setIsPlaying(false);
            } else {
                audioRef.current.play().catch(error => console.error("Audio playback failed:", error));
                setIsPlaying(true);
            }
        }
    }, [isPlaying]);

    return (
        <div onClick={toggleAudio} className="absolute bottom-5 right-5 z-20 p-3 bg-black bg-opacity-30 rounded-full cursor-pointer">
            {isPlaying ? <AudioOnIcon /> : <AudioOffIcon />}
        </div>
    );
};

export default AudioToggle;
