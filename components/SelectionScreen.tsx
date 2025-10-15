import React from 'react';
import { regions, thematics } from '../constants';
import { JourneyItem } from '../types';
import SelectionCard from './SelectionCard';
import BackIcon from './icons/BackIcon';

interface SelectionScreenProps {
    isActive: boolean;
    onSelectItem: (item: JourneyItem) => void;
    onGoHome: () => void;
    onRandom: () => void;
}

const SelectionScreen: React.FC<SelectionScreenProps> = ({ isActive, onSelectItem, onGoHome, onRandom }) => {
    return (
        <div id="selection-screen" className={`screen bg-gradient-to-br from-[#FDFBF7] via-[#F9F6F0] to-[#F5F1E8] text-gray-800 overflow-y-auto ${isActive ? 'active' : ''}`}>
            <div className="min-h-screen p-6 md:p-10 flex flex-col items-center">
                <button onClick={onGoHome} className="absolute top-8 left-8 p-3 bg-white/70 backdrop-blur-md text-gray-800 rounded-full hover:bg-white/90 hover:scale-105 transition-all duration-200 z-10 shadow-lg">
                    <BackIcon />
                </button>
                <div className="text-center mb-12 mt-4">
                    <h2 className="text-6xl font-light tracking-wide text-gray-900 mb-3">Find Your Journey</h2>
                    <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-brand-accent to-transparent mx-auto"></div>
                </div>
                <div className="w-full max-w-8xl grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                <div className="flex flex-col">
                    <div className="text-center mb-8">
                        <h3 className="text-4xl font-light text-brand-accent">Explore by Region</h3>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {regions.map(item => (
                            <SelectionCard key={item.id} item={item} onSelect={() => onSelectItem(item)} />
                        ))}
                    </div>
                </div>
                <div className="flex flex-col">
                    <div className="text-center mb-8">
                        <h3 className="text-4xl font-light text-brand-accent">Explore by Thematic</h3>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {thematics.map(item => (
                            <SelectionCard key={item.id} item={item} onSelect={() => onSelectItem(item)} />
                        ))}
                    </div>
                </div>
                </div>
                <div className="mt-8 text-center pb-8">
                    <button 
                        onClick={onRandom} 
                        className="relative bg-brand-accent text-white py-2 px-6 rounded text-sm font-medium shadow-md hover:shadow-lg active:scale-95 hover:scale-105 transition-all duration-200 transform hover:-translate-y-0.5 border border-brand-accent/30 touch-manipulation"
                    >
                        <span className="relative z-10">
                            Surprise Me
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SelectionScreen;