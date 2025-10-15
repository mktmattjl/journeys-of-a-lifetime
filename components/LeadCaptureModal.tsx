
import React, { useState } from 'react';
import { Lead } from '../types';

interface LeadCaptureModalProps {
    onSave: (lead: Lead) => void;
    onSkip: () => void;
}

const LeadCaptureModal: React.FC<LeadCaptureModalProps> = ({ onSave, onSkip }) => {
    const [name, setName] = useState('');
    const [agency, setAgency] = useState('');
    const [email, setEmail] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({ name, agency, email });
        setName('');
        setAgency('');
        setEmail('');
    };

    return (
        <div className="screen active items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm">
            <div className="bg-gray-800 text-white rounded-lg shadow-2xl w-11/12 max-w-lg p-8">
                <h3 className="text-3xl font-bold text-brand-accent mb-6 text-center">Capture Lead</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-lg mb-1">Name</label>
                        <input 
                            type="text" 
                            id="name" 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-accent"
                        />
                    </div>
                    <div>
                        <label htmlFor="agency" className="block text-lg mb-1">Agency</label>
                        <input 
                            type="text" 
                            id="agency" 
                            value={agency}
                            onChange={(e) => setAgency(e.target.value)}
                            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-accent"
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-lg mb-1">Email</label>
                        <input 
                            type="email" 
                            id="email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-accent"
                        />
                    </div>
                    <div className="flex justify-between items-center pt-4">
                        <button type="button" onClick={onSkip} className="text-gray-400 hover:text-white transition">Skip</button>
                        <button type="submit" className="bg-brand-accent text-white py-3 px-12 rounded-full text-xl hover:bg-opacity-90 transition">Save Lead</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LeadCaptureModal;
