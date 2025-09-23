import React, { createContext, useContext, useState, useEffect } from 'react';

export interface PlayerStats {
  energy: number;
  stress: number;
  finance: number;
  reputation: number;
  performance: number;
  health: number;
  happiness: number;
}

export interface PlayerSkills {
  hospitality: number;
  communication: number;
  efficiency: number;
  composure: number;
  leadership: number;
  crisisManagement: number;
  networking: number;
  techSkills: number;
}

export interface PlayerInfo {
  name: string;
  age: number;
  position: string;
  hotel: string;
  salary: number;
  hourlyWage: number;
  experience: string;
  backgroundPath: string;
  traits: string[];
  appearance: string;
  bankAccount: number;
  debt: number;
  apartmentQuality: number;
}

export interface Relationship {
  name: string;
  role: string;
  relationship: number; // -100 to 100
  personality: string;
  lastInteraction: string;
}

export interface GameEvent {
  id: string;
  type: 'guest' | 'coworker' | 'management' | 'emergency' | 'personal';
  title: string;
  description: string;
  options: EventOption[];
  timestamp: Date;
  urgency: 'low' | 'medium' | 'high' | 'critical';
}

export interface EventOption {
  text: string;
  consequences: {
    stats?: Partial<PlayerStats>;
    skills?: Partial<PlayerSkills>;
    relationships?: { name: string; change: number }[];
    money?: number;
  };
  requiresSkill?: { skill: keyof PlayerSkills; level: number };
}

export type GamePhase = 'menu' | 'character' | 'interview' | 'offer' | 'orientation' | 'gameplay' | 'dashboard';

interface GameContextType {
  phase: GamePhase;
  setPhase: (phase: GamePhase) => void;
  playerStats: PlayerStats;
  setPlayerStats: React.Dispatch<React.SetStateAction<PlayerStats>>;
  playerSkills: PlayerSkills;
  setPlayerSkills: React.Dispatch<React.SetStateAction<PlayerSkills>>;
  playerInfo: PlayerInfo;
  setPlayerInfo: React.Dispatch<React.SetStateAction<PlayerInfo>>;
  relationships: Relationship[];
  setRelationships: React.Dispatch<React.SetStateAction<Relationship[]>>;
  currentEvents: GameEvent[];
  setCurrentEvents: React.Dispatch<React.SetStateAction<GameEvent[]>>;
  gameTime: {
    day: number;
    shift: 'day' | 'evening' | 'night';
    week: number;
    month: number;
  };
  setGameTime: React.Dispatch<React.SetStateAction<{
    day: number;
    shift: 'day' | 'evening' | 'night';
    week: number;
    month: number;
  }>>;
  interviewProgress: {
    currentQuestion: number;
    managerInterest: number;
    responses: string[];
  };
  setInterviewProgress: React.Dispatch<React.SetStateAction<{
    currentQuestion: number;
    managerInterest: number;
    responses: string[];
  }>>;
}

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<GamePhase>('menu');
  
  const [playerStats, setPlayerStats] = useState<PlayerStats>({
    energy: 80,
    stress: 20,
    finance: 5,
    reputation: 10,
    performance: 50,
    health: 85,
    happiness: 60
  });

  const [playerSkills, setPlayerSkills] = useState<PlayerSkills>({
    hospitality: 15,
    communication: 20,
    efficiency: 10,
    composure: 25,
    leadership: 5,
    crisisManagement: 8,
    networking: 12,
    techSkills: 30
  });

  const [playerInfo, setPlayerInfo] = useState<PlayerInfo>({
    name: '',
    age: 22,
    position: 'Unemployed',
    hotel: 'None',
    salary: 0,
    hourlyWage: 0,
    experience: 'None',
    backgroundPath: '',
    traits: [],
    appearance: 'Casual',
    bankAccount: 450,
    debt: 2500,
    apartmentQuality: 20
  });

  const [relationships, setRelationships] = useState<Relationship[]>([
    { name: 'Marcus Chen', role: 'Night Manager', relationship: 0, personality: 'Cynical', lastInteraction: 'Never met' },
    { name: 'Sofia Rodriguez', role: 'Day Shift Clerk', relationship: 0, personality: 'Helpful', lastInteraction: 'Never met' },
    { name: 'David Kim', role: 'Security Guard', relationship: 0, personality: 'Laid-back', lastInteraction: 'Never met' },
    { name: 'Regional Manager', role: 'Corporate', relationship: 0, personality: 'Demanding', lastInteraction: 'Never met' }
  ]);

  const [currentEvents, setCurrentEvents] = useState<GameEvent[]>([]);

  const [gameTime, setGameTime] = useState({
    day: 1,
    shift: 'night' as 'day' | 'evening' | 'night',
    week: 1,
    month: 1
  });

  const [interviewProgress, setInterviewProgress] = useState({
    currentQuestion: 0,
    managerInterest: 50,
    responses: []
  });

  return (
    <GameContext.Provider value={{
      phase, setPhase,
      playerStats, setPlayerStats,
      playerSkills, setPlayerSkills,
      playerInfo, setPlayerInfo,
      relationships, setRelationships,
      currentEvents, setCurrentEvents,
      gameTime, setGameTime,
      interviewProgress, setInterviewProgress
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGameState() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGameState must be used within GameProvider');
  }
  return context;
}