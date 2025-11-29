export type Page = 'ABOUT' | 'PROJECTS' | 'FEEDBACK' | 'CONSOLE';

export const Page = {
  ABOUT: 'ABOUT',
  PROJECTS: 'PROJECTS',
  FEEDBACK: 'FEEDBACK',
  CONSOLE: 'CONSOLE',
} as const;

export interface Project {
  id: number;
  name: string;
  languages: string[];
  completion: number;
  description: string;
}

export interface ConsoleMessage {
  type: 'input' | 'output' | 'error' | 'art';
  content: string;
  timestamp: Date;
}

export interface WeatherData {
  temperature: number;
  condition: string;
}