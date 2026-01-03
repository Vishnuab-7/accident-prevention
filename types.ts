
export enum RiskLevel {
  LOW = 'LOW',
  MODERATE = 'MODERATE',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export interface Hotspot {
  id: string;
  lat: number;
  lng: number;
  intensity: number;
  description: string;
}

export interface RiskAnalysis {
  score: number;
  level: RiskLevel;
  factors: string[];
  recommendation: string;
  explanation: string;
}

export interface VisionDetection {
  object: string;
  confidence: number;
  isHazard: boolean;
  actionRequired: string;
}

export interface TrafficAlert {
  id: string;
  timestamp: string;
  type: 'ACCIDENT' | 'CONGESTION' | 'HAZARD';
  severity: 'INFO' | 'WARNING' | 'DANGER';
  location: string;
  message: string;
}

export type ViewType = 'DASHBOARD' | 'MAP' | 'VISION' | 'ANALYTICS';
