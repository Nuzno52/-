export enum Page {
  ABOUT = 'ABOUT',
  PROJECTS = 'PROJECTS',
  FEEDBACK = 'FEEDBACK',
  CONSOLE = 'CONSOLE',
}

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
