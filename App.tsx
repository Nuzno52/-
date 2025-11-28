import React, { useState, useEffect } from 'react';
import { Menu, Wifi, Battery, BatteryCharging, Cloud, MapPin, Send, ExternalLink, ShieldCheck } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Console from './components/Console';
import MusicPlayer from './components/MusicPlayer';
import { Page, WeatherData, Project } from './types';
import { PROJECTS } from './constants';

const App: React.FC = () => {
  const [activePage, setPage] = useState<Page>(Page.ABOUT);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [time, setTime] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);

  // Time GMT+5
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      // GMT+5 (Asia/Almaty or just manual calc)
      const options: Intl.DateTimeFormatOptions = { 
        timeZone: 'Asia/Almaty', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: false 
      };
      setTime(new Intl.DateTimeFormat('ru-RU', options).format(now));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Weather Mock
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=54.8753&longitude=69.1622&current_weather=true');
        const data = await res.json();
        if (data.current_weather) {
          setWeather({
            temperature: data.current_weather.temperature,
            condition: data.current_weather.weathercode > 3 ? 'Облачно' : 'Ясно'
          });
        }
      } catch (e) {
        console.error("Weather fetch failed", e);
        setWeather({ temperature: -15, condition: 'Снег' });
      }
    };
    fetchWeather();
  }, []);

  const renderContent = () => {
    switch (activePage) {
      case Page.ABOUT:
        return (
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 animate-slide-in">
            <div className="flex-1 order-2 md:order-1 space-y-4">
              <div className="border-l-2 border-teal-500 pl-4 py-2 bg-teal-900/10 backdrop-blur-sm">
                <h1 className="text-3xl md:text-5xl font-display text-teal-400 mb-2 glitch-text relative inline-block">
                  Valentin Stars
                </h1>
                <p className="text-teal-600 font-mono text-sm md:text-base">FULL STACK РАЗРАБОТЧИК // CREATIVE CODER</p>
              </div>
              
              <div className="font-mono text-teal-300 leading-relaxed text-sm md:text-base p-4 border border-dashed border-teal-800 rounded bg-black/40">
                <p className="mb-4 text-justify">
                  <span className="text-teal-500 font-bold">{'>'} Обо мне_</span>
                  <br/>
                  Разработчик, живущий в цифровой пустоте. Я создаю системы, работающие через командную строку, и интерфейсы, выглядящие как будущее. 
                  Одержим чистым кодом, темной эстетикой и эффективными алгоритмами.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-6">
                   <div className="bg-teal-900/20 p-2 rounded">
                      <span className="block text-xs text-gray-500">ЛОКАЦИЯ</span>
                      Петропавловск, КЗ
                   </div>
                   <div className="bg-teal-900/20 p-2 rounded">
                      <span className="block text-xs text-gray-500">СТАТУС</span>
                      В сети / Пишу код
                   </div>
                </div>
              </div>
            </div>

            <div className="order-1 md:order-2 flex flex-col items-center">
              <div className="relative group w-48 h-48 md:w-64 md:h-64 mb-4">
                <div className="absolute inset-0 bg-teal-500 rounded-full blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-teal-500/50 group-hover:border-teal-400 transition-all duration-300 transform group-hover:scale-105 group-hover:shadow-[0_0_30px_rgba(45,212,191,0.3)]">
                  <img 
                    src="https://picsum.photos/400/400" 
                    alt="Valentin Stars"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:rotate-6 group-hover:scale-110" 
                  />
                  {/* Glitch Overlay Effect on Hover */}
                  <div className="absolute inset-0 bg-teal-500/20 mix-blend-overlay opacity-0 group-hover:opacity-100 animate-pulse"></div>
                </div>
              </div>
              <h2 className="text-2xl font-display text-teal-300">Valentin Stars</h2>
              <span className="text-xs text-teal-700 font-mono mt-1 tracking-widest">[ USER_ID: 001 ]</span>
            </div>
          </div>
        );

      case Page.PROJECTS:
        return (
          <div className="space-y-6 animate-slide-in">
            <h2 className="text-3xl font-display text-teal-400 border-b border-teal-800 pb-2 mb-6">Активные проекты</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROJECTS.map((project: Project) => (
                <div key={project.id} className="bg-terminal-dark/50 border border-teal-900/50 p-5 rounded hover:border-teal-500/50 transition-colors group">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-teal-300 group-hover:text-teal-200">{project.name}</h3>
                    <span className="text-xs font-mono text-teal-700 border border-teal-900 px-2 py-0.5 rounded bg-black">v1.0.{project.id}</span>
                  </div>
                  <p className="text-gray-400 text-sm mb-4 font-mono h-12">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.languages.map(lang => (
                      <span key={lang} className="text-xs font-mono bg-teal-900/30 text-teal-400 px-2 py-1 rounded">
                        {lang}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-mono text-gray-500">
                      <span>Прогресс</span>
                      <span>{project.completion}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${project.completion === 100 ? 'bg-teal-400' : 'bg-teal-600'} transition-all duration-1000 ease-out`}
                        style={{ width: `${project.completion}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case Page.FEEDBACK:
        return (
          <div className="max-w-2xl mx-auto animate-slide-in">
             {/* Header */}
             <div className="border-b border-teal-900/50 pb-4 mb-8 flex justify-between items-end">
               <div>
                 <h2 className="text-3xl font-display text-teal-400">Канал Связи</h2>
                 <p className="text-teal-700 font-mono text-xs md:text-sm mt-1">ЗАШИФРОВАННЫЙ_КАНАЛ // VST_NET</p>
               </div>
               <div className="hidden md:block">
                 <div className="flex gap-1">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" style={{animationDelay: `${i*200}ms`}}></div>
                    ))}
                 </div>
               </div>
             </div>

             {/* Main Card */}
             <div className="grid gap-6">
                <div className="bg-terminal-dark/50 border border-teal-900/50 p-6 rounded hover:border-teal-500/30 transition-all group relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Send size={100} />
                  </div>
                  
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold text-teal-300 mb-2 flex items-center gap-2">
                      <ShieldCheck size={20} />
                      Telegram Direct
                    </h3>
                    <p className="text-gray-400 font-mono text-sm mb-6 max-w-md">
                      Начать защищенный чат через протокол Telegram. <br/>
                      ID цели: <span className="text-teal-400">@wildvstbot</span>
                    </p>

                    <a 
                      href="https://t.me/wildvstbot" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 bg-teal-900/20 hover:bg-teal-500/20 text-teal-400 px-6 py-3 rounded border border-teal-500/30 hover:border-teal-400 hover:shadow-[0_0_15px_rgba(45,212,191,0.2)] transition-all font-mono text-sm uppercase tracking-wider group-hover:text-teal-300"
                    >
                      <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                      <span>Открыть канал</span>
                      <ExternalLink size={14} className="opacity-50" />
                    </a>
                  </div>
                </div>

                {/* Status Box */}
                <div className="bg-terminal-dark/50 border border-teal-900/50 p-6 rounded">
                   <h3 className="text-lg font-bold text-teal-700 mb-4 font-display tracking-wide">ДАННЫЕ_ПЕРЕДАЧИ</h3>
                   <div className="font-mono text-xs space-y-2 text-gray-500">
                      <div className="flex justify-between border-b border-gray-900 pb-1">
                        <span>СТАТУС_СЕТИ</span>
                        <span className="text-teal-500 animate-pulse">ОНЛАЙН</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-900 pb-1">
                        <span>ШИФРОВАНИЕ</span>
                        <span className="text-teal-500">AES-256</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-900 pb-1">
                        <span>ПРОТОКОЛ</span>
                        <span className="text-teal-500">HTTPS / MTPROTO</span>
                      </div>
                      <div className="flex justify-between">
                        <span>ОПЕРАТОР</span>
                        <span className="text-teal-500">Valentin Stars</span>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        );

      case Page.CONSOLE:
        return (
          <div className="h-[70vh] animate-slide-in">
             <Console />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-terminal-black text-teal-400 font-sans selection:bg-teal-500/30 selection:text-white crt flex flex-col">
      {/* Top Bar */}
      <header className="h-12 border-b border-teal-900/50 bg-terminal-dark flex items-center justify-between px-4 fixed top-0 w-full z-30">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setSidebarOpen(!isSidebarOpen)} 
            className="text-teal-600 hover:text-teal-300 transition-colors focus:outline-none"
          >
            <Menu />
          </button>
          <div className="hidden md:flex items-center gap-2 text-xs font-mono text-teal-700">
            <Wifi size={14} />
            <span>ПОДКЛЮЧЕНО: VST_NET</span>
          </div>
        </div>

        <div className="flex items-center gap-6 font-mono text-sm">
           <div className="flex items-center gap-2 text-teal-500">
              <MapPin size={14} />
              <span className="hidden sm:inline">ПЕТРОПАВЛОВСК</span>
              {weather && (
                <span className="text-teal-300">
                  {weather.temperature}°C {weather.condition}
                </span>
              )}
           </div>
           <div className="text-teal-300 font-bold bg-teal-900/20 px-2 py-0.5 rounded border border-teal-800/50">
             {time} <span className="text-[10px] text-teal-600">GMT+5</span>
           </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex pt-12 min-h-screen">
        <Sidebar 
          isOpen={isSidebarOpen} 
          onClose={() => setSidebarOpen(false)} 
          activePage={activePage}
          setPage={setPage}
        />

        <main className={`flex-1 p-4 md:p-8 transition-all duration-300 ${isSidebarOpen ? 'md:ml-64' : 'ml-0'}`}>
          <div className="max-w-5xl mx-auto mt-4 mb-20">
             {renderContent()}
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="fixed bottom-0 w-full bg-terminal-dark border-t border-teal-900/50 py-2 px-4 text-xs font-mono text-teal-800 flex flex-col md:flex-row justify-between items-center z-20">
        <div>
          <span>2025 Valentin Stars. </span>
          <span className="text-teal-600">Копирование разрешено, всем плевать!</span>
        </div>
        <a 
          href="https://t.me/wildvstbot" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-teal-400 transition-colors mt-1 md:mt-0"
        >
          <Send size={12} />
          @wildvstbot
        </a>
      </footer>

      <MusicPlayer />
    </div>
  );
};

export default App;