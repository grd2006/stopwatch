'use client'
import { useState, useRef, useEffect } from "react";

export default function Home() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const [mode, setMode] = useState('purple');
  const intervalRef = useRef(null);
  const lastLapTimeRef = useRef(0);

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
  };

  const startStop = () => {
    if (isRunning) {
      clearInterval(intervalRef.current);
    } else {
      const startTime = Date.now() - time;
      intervalRef.current = setInterval(() => {
        setTime(Date.now() - startTime);
      }, 10);
    }
    setIsRunning(!isRunning);
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    setTime(0);
    setIsRunning(false);
    setLaps([]);
    lastLapTimeRef.current = 0;
  };

  const lap = () => {
    const lapTime = time - lastLapTimeRef.current;
    setLaps([...laps, lapTime]);
    lastLapTimeRef.current = time;
  };

  const copyToClipboard = () => {
    const totalTime = formatTime(time);
    const formattedLaps = laps.map((lapTime, index) => 
      `${index + 1}. ${formatTime(lapTime)}`
    ).join('\n');
    
    const textToCopy = `My time is ${totalTime}\nLap times:\n${formattedLaps}`;
    navigator.clipboard.writeText(textToCopy);
  };

  const themeConfig = {
    purple: {
      background: 'bg-purple-200',
      button: 'bg-purple-300 hover:bg-purple-400',
      ring: 'focus:ring-purple-500',
      select: 'bg-purple-300 hover:bg-purple-400 text-black',
      text: 'text-black'
    },
    rose: {
      background: 'bg-rose-200',
      button: 'bg-rose-300 hover:bg-rose-400',
      ring: 'focus:ring-rose-500',
      select: 'bg-rose-300 hover:bg-rose-400 text-black',
      text: 'text-black'
    },
    light: {
      background: 'bg-white',
      button: 'bg-gray-800 hover:bg-black',
      ring: 'focus:ring-gray-800',
      select: 'bg-white hover:bg-gray-100 text-black',
      text: 'text-black'
    },
    dark: {
      background: 'bg-gray-900',
      button: 'bg-gray-800 hover:bg-gray-700',
      ring: 'focus:ring-gray-700',
      select: 'bg-gray-800 hover:bg-gray-700 text-white',
      text: 'text-white'
    }
  };

  const getThemeClasses = () => themeConfig[mode];

  const themeClasses = getThemeClasses();

  return (
    <main className={`flex min-h-screen flex-col items-center justify-center p-24 ${themeClasses.background} relative`}>
      {/* Mode Selector */}
      <div className="absolute top-8 right-8">
        <select 
          value={mode} 
          onChange={(e) => setMode(e.target.value)}
          className={`${themeClasses.select} border-none rounded-md px-3 py-1 shadow-sm focus:outline-none focus:ring-2 focus:ring-opacity-50 ${themeClasses.ring} transition-colors duration-200`}
        >
          {Object.keys(themeConfig).map(themeName => (
            <option 
              key={themeName} 
              value={themeName}
              className={`${themeConfig[themeName].select}`}
            >
              {themeName.charAt(0).toUpperCase() + themeName.slice(1)} Mode
            </option>
          ))}
        </select>
      </div>

      <div className="text-center">
        <div className={`text-6xl font-mono mb-8 ${themeClasses.text}`}>
          {formatTime(time)}
        </div>
        
        <div className="space-x-4 mb-8">
          <button
            onClick={startStop}
            className={`${themeClasses.button} text-white font-bold py-2 px-4 rounded`}
          >
            {isRunning ? 'Pause' : 'Start'}
          </button>
          
          <button
            onClick={lap}
            className={`${themeClasses.button} text-white font-bold py-2 px-4 rounded`}
          >
            Lap
          </button>
          
          <button
            onClick={reset}
            className={`${themeClasses.button} text-white font-bold py-2 px-4 rounded`}
          >
            Reset
          </button>
          
          <button
            onClick={copyToClipboard}
            disabled={laps.length === 0}
            className={`${themeClasses.button} text-white font-bold py-2 px-4 rounded disabled:opacity-50`}
          >
            Copy Times
          </button>
        </div>

        {laps.length > 0 && (
          <div className="max-h-60 overflow-y-auto">
            <h2 className={`text-xl font-bold mb-2 ${themeClasses.text}`}>Lap Times:</h2>
            <ul className={`space-y-1 ${themeClasses.text}`}>
              {laps.map((lapTime, index) => (
                <li key={index} className="font-mono">
                  {index + 1}. {formatTime(lapTime)}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </main>
  );
}
