import React, { useState, useRef, useEffect } from 'react';
import { ConsoleMessage } from '../types';
import { ASCII_BEAR, ASCII_VST } from '../constants';

const Console: React.FC = () => {
  const [history, setHistory] = useState<ConsoleMessage[]>([
    { type: 'output', content: 'Добро пожаловать в терминал VST_OS. Введите "help" для списка команд.', timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const cmd = input.trim().toLowerCase();
    const newHistory = [...history, { type: 'input' as const, content: input, timestamp: new Date() }];

    switch (cmd) {
      case 'mishka':
        newHistory.push({ type: 'art', content: ASCII_BEAR, timestamp: new Date() });
        break;
      case 'vstdevelopers':
        newHistory.push({ type: 'art', content: ASCII_VST, timestamp: new Date() });
        break;
      case 'telegram':
        newHistory.push({ type: 'output', content: 'Инициализация протокола защищенной связи...\nПеренаправление на @wildvstbot', timestamp: new Date() });
        setTimeout(() => {
          window.open('https://t.me/wildvstbot', '_blank');
        }, 1000);
        break;
      case 'clear':
        setHistory([]);
        setInput('');
        return; // Early return to avoid adding history to empty array
      case 'help':
        newHistory.push({ 
          type: 'output', 
          content: 'Доступные команды:\n  > mishka          - Показать Мишку\n  > vstdevelopers   - Показать заголовок VST\n  > telegram        - Открыть чат Telegram\n  > clear           - Очистить терминал\n  > help            - Показать это сообщение', 
          timestamp: new Date() 
        });
        break;
      default:
        newHistory.push({ type: 'error', content: `Команда не найдена: "${input}". Попробуйте "help".`, timestamp: new Date() });
    }

    setHistory(newHistory);
    setInput('');
  };

  return (
    <div className="flex flex-col h-full bg-black border border-teal-900/50 rounded p-4 font-mono text-sm md:text-base shadow-inner shadow-black overflow-hidden relative">
      {/* Scanline overlay for this specific component too if desired, but global is enough */}
      <div className="flex-1 overflow-y-auto space-y-2 mb-4 scrollbar-hide">
        {history.map((msg, idx) => (
          <div key={idx} className={`${msg.type === 'error' ? 'text-red-500' : msg.type === 'input' ? 'text-yellow-400' : 'text-teal-400'}`}>
            <span className="opacity-50 text-xs mr-2">[{msg.timestamp.toLocaleTimeString([], {hour12: false})}]</span>
            {msg.type === 'input' && <span className="mr-2">$</span>}
            {msg.type === 'art' ? (
              <pre className="whitespace-pre overflow-x-auto text-xs md:text-sm text-teal-300 leading-none">{msg.content}</pre>
            ) : (
              <span className="whitespace-pre-wrap">{msg.content}</span>
            )}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleCommand} className="flex items-center gap-2 border-t border-teal-900/30 pt-2">
        <span className="text-teal-500 animate-pulse">{'>'}</span>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-transparent border-none outline-none text-teal-300 placeholder-teal-900"
          placeholder="Введите команду..."
          autoFocus
        />
      </form>
    </div>
  );
};

export default Console;