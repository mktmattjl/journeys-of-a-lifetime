
import React from 'react';

const CompassIcon: React.FC = () => (
    <svg className="h-20 w-20 text-white mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24,7.76 14.12,14.12 7.76,16.24 9.88,9.88" fill="currentColor" fillOpacity="0.3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l1 2-1 1-1-1 1-2z" />
    </svg>
);

export default CompassIcon;
