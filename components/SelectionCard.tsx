
import React from 'react';
import { JourneyItem } from '../types';

interface SelectionCardProps {
    item: JourneyItem;
    onSelect: () => void;
}

const SelectionCard: React.FC<SelectionCardProps> = ({ item, onSelect }) => {
    return (
        <div 
            className="group relative overflow-hidden rounded-xl cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-white shadow-lg"
            onClick={onSelect}
        >
            <div
                className="h-32 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${item.image.includes('http') ? item.image.replace('w=1200', 'w=400') : item.image})` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/50 to-transparent">
                <h4 className="text-white text-lg font-semibold leading-tight" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.9), 0px 0px 8px rgba(0,0,0,0.7), 1px 1px 2px rgba(0,0,0,1)' }}>{item.name}</h4>
            </div>
            <div className="absolute inset-0 border border-white/20 rounded-xl pointer-events-none"></div>
        </div>
    );
};

export default SelectionCard;
