
import React, { useState, useCallback, useRef } from 'react';
import { Screen, JourneyItem, Log, Lead } from './types';
import { allItems } from './constants';
import HomeScreen from './components/HomeScreen';
import SelectionScreen from './components/SelectionScreen';
import DetailScreen from './components/DetailScreen';
import RouletteScreen from './components/RouletteScreen';
import LogScreen from './components/LogScreen';
import LeadCaptureModal from './components/LeadCaptureModal';

const App: React.FC = () => {
    const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.Home);
    const [selectedItem, setSelectedItem] = useState<JourneyItem | null>(null);
    const [showRoulette, setShowRoulette] = useState<boolean>(false);
    const [showLogs, setShowLogs] = useState<boolean>(false);
    const [showLeadCapture, setShowLeadCapture] = useState<boolean>(false);
    
    const [sessionActive, setSessionActive] = useState<boolean>(false);
    const [logs, setLogs] = useState<Log[]>([]);
    const currentSession = useRef<Log | null>(null);
    const detailScreenStartTime = useRef<Date | null>(null);

    const logEvent = useCallback((message: string) => {
        if (currentSession.current) {
            currentSession.current.events.push({ time: new Date(), message });
        }
    }, []);
    
    const logDwellTime = useCallback(() => {
        if (detailScreenStartTime.current && currentSession.current) {
            const endTime = new Date();
            const dwellTime = Math.round((endTime.getTime() - detailScreenStartTime.current.getTime()) / 1000); // in seconds
            const lastEvent = currentSession.current.events[currentSession.current.events.length - 1];
            if (lastEvent) {
                lastEvent.message += ` (Dwell: ${dwellTime}s)`;
            }
        }
        detailScreenStartTime.current = null;
    }, []);

    const startSession = useCallback(() => {
        if (sessionActive) return;
        setSessionActive(true);
        currentSession.current = {
            startTime: new Date(),
            endTime: null,
            events: [{ time: new Date(), message: 'Session Started' }],
            lead: null
        };
        console.log('Session Started');
    }, [sessionActive]);

    const endSession = useCallback(() => {
        if (!sessionActive) return;
        if (currentSession.current) {
            logDwellTime();
            currentSession.current.events.push({ time: new Date(), message: 'Session Ended' });
            currentSession.current.endTime = new Date();
            setLogs(prevLogs => [...prevLogs, currentSession.current!]);
            console.log('Session Ended:', currentSession.current);
        }
        setSessionActive(false);
        currentSession.current = null;
        setShowLeadCapture(true);
    }, [sessionActive, logDwellTime]);
    
    const handleSelectJourney = useCallback((item: JourneyItem) => {
        logDwellTime();
        setSelectedItem(item);
        setCurrentScreen(Screen.Detail);
        logEvent(`Viewed: ${item.name}`);
        detailScreenStartTime.current = new Date();
    }, [logEvent, logDwellTime]);
    
    const handleGoToSelection = useCallback(() => {
        logDwellTime();
        setCurrentScreen(Screen.Selection);
    }, [logDwellTime]);
    
    const handleGoHome = useCallback(() => {
        logDwellTime();
        setCurrentScreen(Screen.Home);
    }, [logDwellTime]);
    
    const handleStartRoulette = useCallback(() => {
        setShowRoulette(true);
    }, []);
    
    const handleRouletteEnd = useCallback((item: JourneyItem) => {
        setShowRoulette(false);
        handleSelectJourney(item);
    }, [handleSelectJourney]);
    
    const handleToggleLogs = useCallback(() => {
        setShowLogs(prev => !prev);
    }, []);
    
    const handleCaptureLead = useCallback((lead: Lead) => {
        setLogs(prevLogs => {
            const newLogs = [...prevLogs];
            if (newLogs.length > 0) {
                newLogs[newLogs.length - 1].lead = lead;
            }
            return newLogs;
        });
        console.log("Lead captured:", lead, "for session:", logs[logs.length-1]);
        setShowLeadCapture(false);
        setCurrentScreen(Screen.Home);
    }, [logs]);

    const handleSkipLead = useCallback(() => {
        setShowLeadCapture(false);
        setCurrentScreen(Screen.Home);
    }, []);

    const toggleSession = sessionActive ? endSession : startSession;

    return (
        <div className="relative w-screen h-screen">
            <HomeScreen
                isActive={currentScreen === Screen.Home}
                onNavigate={() => setCurrentScreen(Screen.Selection)}
                sessionActive={sessionActive}
                toggleSession={toggleSession}
                onShowLogs={() => setShowLogs(true)}
            />
            <SelectionScreen
                isActive={currentScreen === Screen.Selection}
                onSelectItem={handleSelectJourney}
                onGoHome={() => setCurrentScreen(Screen.Home)}
                onRandom={handleStartRoulette}
            />
            <DetailScreen
                isActive={currentScreen === Screen.Detail}
                item={selectedItem}
                onGoToSelection={handleGoToSelection}
            />
            
            {showRoulette && <RouletteScreen onFinish={handleRouletteEnd} />}
            {showLogs && <LogScreen logs={logs} onClose={handleToggleLogs} />}
            {showLeadCapture && <LeadCaptureModal onSave={handleCaptureLead} onSkip={handleSkipLead} />}

            <audio id="ambient-audio" loop src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"></audio>
        </div>
    );
};

export default App;
