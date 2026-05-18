import React, { useState } from 'react';
import { Layers, Maximize, Scissors, BookOpen, ChevronRight } from 'lucide-react';

interface ControlsProps {
  a: number;
  b: number;
  c: number;
  setA: (val: number) => void;
  setB: (val: number) => void;
  setC: (val: number) => void;
  explode: boolean;
  setExplode: (val: boolean) => void;
  showOuter: boolean;
  setShowOuter: (val: boolean) => void;
}

export const Controls: React.FC<ControlsProps> = ({
  a, b, c, setA, setB, setC, explode, setExplode, showOuter, setShowOuter
}) => {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const totalCubes = a * b * c;
  const internalCubes = Math.max(0, a - 2) * Math.max(0, b - 2) * Math.max(0, c - 2);
  const totalCuts = (a - 1) + (b - 1) + (c - 1);

  const applyStep = (stepIndex: number, newExplode: boolean, newShowOuter: boolean) => {
    setActiveStep(stepIndex);
    setExplode(newExplode);
    setShowOuter(newShowOuter);
  };

  return (
    <div className="left-panel" style={{ overflowY: 'auto' }}>
      <div>
        <h1>3D Cube Visualizer</h1>
        <p>Interactive explanation of the cube division and internal volume concept.</p>
      </div>

      <div className="card">
        <h2><BookOpen className="inline-block mr-2 w-5 h-5" /> Interactive Guide</h2>
        <p className="mb-3 text-sm">Click the steps below to follow along with the concept:</p>
        
        <div className="flex flex-col gap-2" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button 
            className={`text-left p-3 rounded-lg border transition-all ${activeStep === 1 ? 'border-blue-500 bg-blue-900/30' : 'border-[#334155] bg-[#1e293b] hover:bg-[#334155]'}`}
            onClick={() => applyStep(1, false, true)}
          >
            <div className="font-semibold text-white flex items-center justify-between">
              Step 1: The Whole Block <ChevronRight className="w-4 h-4" />
            </div>
            <div className="text-sm mt-1 text-[#94a3b8]">Observe the complete structure.</div>
          </button>
          
          <button 
            className={`text-left p-3 rounded-lg border transition-all ${activeStep === 2 ? 'border-blue-500 bg-blue-900/30' : 'border-[#334155] bg-[#1e293b] hover:bg-[#334155]'}`}
            onClick={() => applyStep(2, true, true)}
          >
            <div className="font-semibold text-white flex items-center justify-between">
              Step 2: Slicing the Block <ChevronRight className="w-4 h-4" />
            </div>
            <div className="text-sm mt-1 text-[#94a3b8]">Make ({a}-1)+({b}-1)+({c}-1) cuts to divide it into {totalCubes} pieces.</div>
          </button>

          <button 
            className={`text-left p-3 rounded-lg border transition-all ${activeStep === 3 ? 'border-orange-500 bg-orange-900/30' : 'border-[#334155] bg-[#1e293b] hover:bg-[#334155]'}`}
            onClick={() => applyStep(3, true, false)}
          >
            <div className="font-semibold text-white flex items-center justify-between">
              Step 3: Removing the Outer Layer <ChevronRight className="w-4 h-4" />
            </div>
            <div className="text-sm mt-1 text-[#94a3b8]">Peel off the painted cubes touching the exterior faces.</div>
          </button>

          <button 
            className={`text-left p-3 rounded-lg border transition-all ${activeStep === 4 ? 'border-orange-500 bg-orange-900/30' : 'border-[#334155] bg-[#1e293b] hover:bg-[#334155]'}`}
            onClick={() => applyStep(4, false, false)}
          >
            <div className="font-semibold text-white flex items-center justify-between">
              Step 4: The Internal Core <ChevronRight className="w-4 h-4" />
            </div>
            <div className="text-sm mt-1 text-[#94a3b8]">What remains is the unpainted internal core.</div>
          </button>
        </div>
      </div>

      <div className="card">
        <h2><Scissors className="inline-block mr-2 w-5 h-5" /> Volume & Cuts Logic</h2>
        <div className="text-sm text-[#94a3b8] flex flex-col gap-2" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <p>
            When a block is divided into <strong>a</strong> parts along its width, <strong>b</strong> parts along its height, and <strong>c</strong> parts along its depth, it forms a 3D grid. The total number of smaller pieces is simply the volume of this grid:
          </p>
          <div className="math-block" style={{margin: '4px 0'}}>
            Total Pieces = a × b × c = {a} × {b} × {c} = <strong>{totalCubes}</strong>
          </div>
          
          <p className="mt-2 text-white">How many cuts are needed?</p>
          <p>To divide any dimension into <code style={{background: 'rgba(255,255,255,0.1)', padding: '2px 4px', borderRadius: '4px'}}>n</code> parts, you only need <code style={{background: 'rgba(255,255,255,0.1)', padding: '2px 4px', borderRadius: '4px'}}>n - 1</code> cuts.</p>
          <ul style={{ listStyleType: 'disc', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <li>{a} parts (Width) → <strong>{a - 1} cuts</strong></li>
            <li>{b} parts (Height) → <strong>{b - 1} cuts</strong></li>
            <li>{c} parts (Depth) → <strong>{c - 1} cuts</strong></li>
          </ul>
          <p className="mt-1">
            Total minimum cuts = ({a}-1) + ({b}-1) + ({c}-1) = <strong>{totalCuts}</strong>
          </p>
        </div>
      </div>

      <div className="card">
        <h2><Layers className="inline-block mr-2 w-5 h-5" /> Understanding the Formula</h2>
        <p className="text-sm mb-3">
          Why is the formula for internal unpainted cubes <code style={{background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '4px'}}>(a-2)(b-2)(c-2)</code>?
        </p>
        <div className="text-sm text-[#94a3b8] flex flex-col gap-2" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <p>Think dimension by dimension:</p>
          <ul style={{ listStyleType: 'disc', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <li>Along any single dimension (like width <strong>a={a}</strong>), the cubes at the <strong>two ends</strong> touch the outer faces, so they are painted yellow.</li>
            <li>Only the cubes <strong>between them</strong> remain fully inside and unpainted.</li>
            <li>So, the number of internal cubes along the width is simply <strong>{a} - 2 = {Math.max(0, a-2)}</strong>.</li>
          </ul>
          <p className="mt-2">Applying this to all sides, we subtract 2 from every dimension:</p>
          <ul style={{ listStyleType: 'disc', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <li>Width: <strong>{a} - 2 = {Math.max(0, a-2)}</strong></li>
            <li>Height: <strong>{b} - 2 = {Math.max(0, b-2)}</strong></li>
            <li>Depth: <strong>{c} - 2 = {Math.max(0, c-2)}</strong></li>
          </ul>
          <p className="mt-1 text-white">Hence, the total completely internal cubes are:</p>
        </div>
        
        <div className="math-block mt-3" style={{marginTop: '12px'}}>
          ({a} - 2) × ({b} - 2) × ({c} - 2)<br/>
          = {Math.max(0, a-2)} × {Math.max(0, b-2)} × {Math.max(0, c-2)}<br/>
          = <span className="highlight-orange" style={{fontSize: '18px', fontWeight: 'bold'}}>{internalCubes} Internal Cubes</span>
        </div>
      </div>

      <div className="card">
        <h2><Scissors className="inline-block mr-2 w-5 h-5" /> Dimensions Config</h2>
        <div className="slider-group mt-4">
          <div className="slider-row">
            <span className="slider-label">Width (a)</span>
            <input type="range" min="1" max="8" value={a} onChange={e => {setA(Number(e.target.value)); setActiveStep(null);}} />
            <span className="slider-label slider-value">{a}</span>
          </div>
          <div className="slider-row">
            <span className="slider-label">Height (b)</span>
            <input type="range" min="1" max="8" value={b} onChange={e => {setB(Number(e.target.value)); setActiveStep(null);}} />
            <span className="slider-label slider-value">{b}</span>
          </div>
          <div className="slider-row">
            <span className="slider-label">Depth (c)</span>
            <input type="range" min="1" max="8" value={c} onChange={e => {setC(Number(e.target.value)); setActiveStep(null);}} />
            <span className="slider-label slider-value">{c}</span>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '24px' }}>
        <h2><Maximize className="inline-block mr-2 w-5 h-5" /> Manual Overrides</h2>
        <div className="toggle-group mt-4">
          <label className="toggle-row">
            <span>Explode View</span>
            <input 
              type="checkbox" 
              className="toggle-switch"
              checked={explode}
              onChange={e => {setExplode(e.target.checked); setActiveStep(null);}}
            />
          </label>
          <label className="toggle-row">
            <span>Show Outer Layers</span>
            <input 
              type="checkbox" 
              className="toggle-switch"
              checked={showOuter}
              onChange={e => {setShowOuter(e.target.checked); setActiveStep(null);}}
            />
          </label>
        </div>
      </div>
    </div>
  );
};
