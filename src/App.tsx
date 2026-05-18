import { useState } from 'react';
import { Controls } from './components/Controls';
import { GridCube } from './components/GridCube';

function App() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const [c, setC] = useState(5);
  const [explode, setExplode] = useState(false);
  const [showOuter, setShowOuter] = useState(true);

  return (
    <div className="app-container">
      <Controls 
        a={a} b={b} c={c}
        setA={setA} setB={setB} setC={setC}
        explode={explode} setExplode={setExplode}
        showOuter={showOuter} setShowOuter={setShowOuter}
      />
      
      <div className="right-panel">
        <GridCube 
          a={a} b={b} c={c}
          explode={explode}
          showOuter={showOuter}
        />
        
        <div className="canvas-overlay">
          <div className="status-dot"></div>
          <span style={{ fontSize: '14px', fontWeight: 500 }}>Interactive 3D Engine Active</span>
        </div>
      </div>
    </div>
  );
}

export default App;
