
import React from 'react';
import { JourneyItem } from '../types';
import HomeIcon from './icons/HomeIcon';

interface DetailScreenProps {
    isActive: boolean;
    item: JourneyItem | null;
    onGoToSelection: () => void;
}

const DetailScreen: React.FC<DetailScreenProps> = ({ isActive, item, onGoToSelection }) => {
    if (!item) return null;

    return (
        <div id="detail-screen" className={`screen ${isActive ? 'active' : ''}`}>
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${item.image})` }}>
                <div className="ken-burns absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${item.image})` }}></div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
            <div className="relative w-full h-full flex flex-col justify-end p-8 md:p-16 text-white">
                <button onClick={onGoToSelection} className="absolute top-8 left-8 p-3 bg-black bg-opacity-40 rounded-full hover:bg-opacity-60 transition">
                    <HomeIcon />
                </button>
                <div className="max-w-4xl" style={{ textShadow: '1px 1px 6px rgba(0,0,0,0.8)' }}>
                    <h2 className="text-5xl md:text-7xl font-bold mb-4">{item.name}</h2>
                    <p className="text-xl md:text-2xl mt-2">{item.description}</p>
                </div>
            </div>
        </div>
    );
};

export default DetailScreen;
