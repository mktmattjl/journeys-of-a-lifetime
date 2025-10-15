
import React from 'react';
import { Log } from '../types';
import CloseIcon from './icons/CloseIcon';

interface LogScreenProps {
    logs: Log[];
    onClose: () => void;
}

const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
};

const LogScreen: React.FC<LogScreenProps> = ({ logs, onClose }) => {
    return (
        <div className="screen active items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm">
            <div className="bg-gray-800 text-white rounded-lg shadow-2xl w-11/12 max-w-4xl h-5/6 flex flex-col">
                <div className="p-6 border-b border-gray-700 flex justify-between items-center">
                    <h3 className="text-3xl font-bold text-brand-accent">Session Logs</h3>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-700 transition">
                       <CloseIcon />
                    </button>
                </div>
                <div className="log-container p-6 overflow-y-auto flex-grow">
                    {logs.length === 0 ? (
                        <p className="text-gray-400">No sessions recorded yet.</p>
                    ) : (
                        logs.slice().reverse().map((s, index) => (
                            <div key={index} className="mb-6 p-4 bg-gray-900 rounded-lg">
                                <h4 className="text-xl font-bold text-white">Session #{logs.length - index}</h4>
                                <p className="text-gray-400 text-sm mb-2">Started: {s.startTime.toLocaleString()}</p>
                                {s.events.map((e, i) => (
                                    <p key={i} className="ml-4 text-gray-300">
                                        <span className="text-gray-500 mr-2">{formatTime(e.time)}</span>
                                        {e.message}
                                    </p>
                                ))}
                                { s.lead && (
                                     <div className="mt-2 pt-2 border-t border-gray-700">
                                        <p className="text-gray-300 font-semibold">Lead Captured:</p>
                                        <p className="ml-4 text-gray-400">Name: {s.lead.name}</p>
                                        <p className="ml-4 text-gray-400">Agency: {s.lead.agency}</p>
                                        <p className="ml-4 text-gray-400">Email: {s.lead.email}</p>
                                     </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default LogScreen;
