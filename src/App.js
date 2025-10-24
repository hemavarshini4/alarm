import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [alarms, setAlarms] = useState([]);
  const [alarmTime, setAlarmTime] = useState('');
  const [isRinging, setIsRinging] = useState(false);
  const [ringingAlarm, setRingingAlarm] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const audioRef = useRef(null); // <- added

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);

      const currentFormatted = now.toTimeString().slice(0, 5);
      alarms.forEach(alarm => {
        if (alarm.time === currentFormatted && !alarm.rung) {
          setIsRinging(true);
          setRingingAlarm(alarm.time);
          alarm.rung = true;

          if (audioRef.current) {
            audioRef.current.play(); // Play alarm sound
          }
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [alarms]);

  const addAlarm = () => {
    if (alarmTime) {
      setAlarms([...alarms, { time: alarmTime, rung: false }]);
      setAlarmTime('');
    }
  };

  const stopAlarm = () => {
    setIsRinging(false);
    setRingingAlarm(null);
    if (audioRef.current) audioRef.current.pause(); // Stop sound
    if (audioRef.current) audioRef.current.currentTime = 0;
  };

  const snoozeAlarm = () => {
    const snoozeTime = new Date();
    snoozeTime.setMinutes(snoozeTime.getMinutes() + 5);
    const formatted = snoozeTime.toTimeString().slice(0, 5);
    setAlarms([...alarms, { time: formatted, rung: false }]);
    stopAlarm();
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <audio ref={audioRef} src="/alarm.mp3" preload="auto" />
      
      <h1>⏰ Alarm Clock</h1>
      <button className="theme-toggle" onClick={toggleTheme}>
        Switch to {darkMode ? 'Light' : 'Dark'} Mode
      </button>

      <div className="clock">
        {currentTime.toLocaleTimeString()}
        <div>{currentTime.toDateString()}</div>
      </div>

      <div className="set-alarm card">
        <input
          type="time"
          value={alarmTime}
          onChange={(e) => setAlarmTime(e.target.value)}
        />
        <button onClick={addAlarm}>Set Alarm</button>
      </div>

      <div className="alarms card">
        <h3>Set Alarms</h3>
        <ul>
          {alarms.map((alarm, idx) => (
            <li key={idx}>{alarm.time}</li>
          ))}
        </ul>
      </div>

      {isRinging && (
        <div className="alarm-ring card">
          <h2>⏰ Alarm for {ringingAlarm}!</h2>
          <button onClick={stopAlarm} className="stop">Stop</button>
          <button onClick={snoozeAlarm} className="snooze">Snooze 5 min</button>
        </div>
      )}
    </div>
  );
}

export default App;
