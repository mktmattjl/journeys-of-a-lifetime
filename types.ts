
export interface JourneyItem {
    id: string;
    name: string;
    image: string;
    description: string;
}

export interface LogEvent {
    time: Date;
    message: string;
}

export interface Lead {
    name: string;
    agency: string;
    email: string;
}

export interface Log {
    startTime: Date;
    endTime: Date | null;
    events: LogEvent[];
    lead: Lead | null;
}

export enum Screen {
    Home = 'home',
    Selection = 'selection',
    Detail = 'detail',
}
