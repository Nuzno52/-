import { Project } from "./types";

export const ASCII_BEAR = `
   /\\__/\\
  ( o.o )
   > ^ <
  /     \\
 (       )
 (_______)
`;

export const ASCII_VST = `
 __      __  ____________________ _________
/  \\    /  \\/   _____/\\__    ___/\\______ \\
\\   \\/\\/   /\\_____  \\   |    |    |    |  \\
 \\        / /        \\  |    |    |    \`   \\
  \\__/\\__/ /_______  /  |____|   /_______  /
                   \\/                    \\/
`;

export const PROJECTS: Project[] = [
  {
    id: 1,
    name: "CyberShield Core",
    languages: ["TypeScript", "Rust", "Python"],
    completion: 85,
    description: "Продвинутый инструмент автоматизации пентестинга и кибербезопасности."
  },
  {
    id: 2,
    name: "Nebula Chat",
    languages: ["React", "Firebase", "Node.js"],
    completion: 100,
    description: "Зашифрованная платформа обмена сообщениями в реальном времени."
  },
  {
    id: 3,
    name: "Quantum Ledger",
    languages: ["Solidity", "Go"],
    completion: 45,
    description: "Система отслеживания децентрализованных финансов."
  },
  {
    id: 4,
    name: "VST Bot",
    languages: ["Python", "Aiogram"],
    completion: 92,
    description: "Telegram-бот для управления сервером и автоматизации."
  }
];

export const SONG_URL = "https://cdn.pixabay.com/download/audio/2022/03/10/audio_c8c8a73467.mp3?filename=cyberpunk-2099-10586.mp3";
export const SONG_METADATA = {
  title: "Neon Horizon",
  artist: "CyberSynth",
  cover: "https://picsum.photos/200/200?grayscale"
};