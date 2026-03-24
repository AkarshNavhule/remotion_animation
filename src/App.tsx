import { useState } from 'react';
import { Player } from '@remotion/player';
import { InstaReel } from './InstaReel';
import { NothingReel } from './NothingReel';
import { MyComp } from './MyComp';

const compositions = [
  {
    id: 'InstaReel',
    label: 'Insta Reel',
    component: InstaReel,
    durationInFrames: 900,
    fps: 30,
    compositionWidth: 1920,
    compositionHeight: 1080,
  },
  {
    id: 'NothingReel',
    label: 'Nothing Reel',
    component: NothingReel,
    durationInFrames: 900,
    fps: 30,
    compositionWidth: 1920,
    compositionHeight: 1080,
  },
  {
    id: 'MyComp',
    label: 'My Comp',
    component: MyComp,
    durationInFrames: 570,
    fps: 30,
    compositionWidth: 1920,
    compositionHeight: 1080,
  },
] as const;

export default function App() {
  const [active, setActive] = useState(0);
  const comp = compositions[active];

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0a',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '40px 20px',
      fontFamily: '"Helvetica Neue", Arial, sans-serif',
    }}>
      {/* Tabs */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 32 }}>
        {compositions.map((c, i) => (
          <button
            key={c.id}
            onClick={() => setActive(i)}
            style={{
              padding: '10px 24px',
              borderRadius: 30,
              border: active === i ? '1px solid #9b5de5' : '1px solid #333',
              background: active === i ? '#9b5de5' : 'transparent',
              color: '#fff',
              fontSize: 14,
              letterSpacing: 2,
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Player */}
      <div style={{ width: '100%', maxWidth: 960 }}>
        <Player
          key={comp.id}
          component={comp.component as React.ComponentType}
          durationInFrames={comp.durationInFrames}
          fps={comp.fps}
          compositionWidth={comp.compositionWidth}
          compositionHeight={comp.compositionHeight}
          controls
          loop
          style={{ width: '100%', borderRadius: 12, overflow: 'hidden' }}
        />
      </div>

      <p style={{ color: '#555', marginTop: 24, fontSize: 13, letterSpacing: 1 }}>
        {comp.durationInFrames / comp.fps}s · {comp.fps}fps · {comp.compositionWidth}×{comp.compositionHeight}
      </p>
    </div>
  );
}
