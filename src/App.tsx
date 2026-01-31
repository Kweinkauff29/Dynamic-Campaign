import { useEffect } from 'react';
import { useGameStore } from './game/store';
import { GameMap } from './renderer/GameMap';
import './index.css';

function App() {
  const { money, time, tick, addUnit } = useGameStore();

  // Simple game loop ticker
  useEffect(() => {
    // Add a test unit on mount
    addUnit({
      type: 'AIRCRAFT',
      name: 'Viper 1-1',
      side: 'BLUE',
      heading: 90,
      speed: 400,
      altitude: 20000,
      position: { x: 150, y: 350 }
    });

    const interval = setInterval(() => {
      tick(1); // Advance 1 second
    }, 1000);
    return () => clearInterval(interval);
  }, [tick, addUnit]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {/* Top HUD */}
      <div style={{
        height: '60px',
        background: 'var(--color-panel)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        borderBottom: '1px solid #444',
        justifyContent: 'space-between',
        zIndex: 10
      }}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <h1 style={{ fontSize: '18px', marginRight: '20px' }}>Dynamic Campaign</h1>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '10px', color: '#888' }}>MONEY</span>
            <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>${money.toLocaleString()}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '10px', color: '#888' }}>TIME</span>
            <span>{new Date(time * 1000).toISOString().slice(11, 19)}</span>
          </div>
        </div>
        <div>
          <button>LOGISTICS</button>
          <button style={{ marginLeft: '10px' }}>PLANNING</button>
        </div>
      </div>

      {/* Main View Area */}
      <div style={{ flex: 1, position: 'relative', background: '#000' }}>
        <GameMap />
      </div>
    </div>
  );
}

export default App;
