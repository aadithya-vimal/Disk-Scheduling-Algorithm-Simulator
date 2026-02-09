import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, BarChart2, ChevronDown, BookOpen, Calculator, Check, X, Lightbulb, Settings, Info } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { 
  generateFCFS, 
  generateSSTF, 
  generateSCAN, 
  generateCSCAN, 
  generateLOOK, 
  generateCLOOK 
} from '../utils/algorithms';
import { algorithmInfo } from '../utils/theoryData';

// Register Chart.js
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

// --- Sub-Component: Native Select ---
const NativeSelect = ({ label, value, onChange, options }) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-[13px] font-medium text-gray-400 ml-0.5">{label}</label>
      <div className="relative group">
        <select 
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none bg-[#2c2c2e] border border-transparent focus:border-[#007AFF] text-white rounded-lg px-3 py-2.5 pr-10 focus:outline-none focus:ring-0 transition-all duration-200 cursor-pointer text-[15px]"
        >
          {options.map(opt => (
            <option key={opt.value} value={opt.value} className="bg-[#2c2c2e] text-white">
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={16} />
      </div>
    </div>
  );
};

const DiskScheduler = () => {
  const [queueStr, setQueueStr] = useState('98, 183, 37, 122, 14, 124, 65, 67');
  const [head, setHead] = useState(53);
  const [algorithm, setAlgorithm] = useState('FCFS');
  const [direction, setDirection] = useState('right');
  const [results, setResults] = useState(null);
  const [comparisonResults, setComparisonResults] = useState(null);
  const [viewMode, setViewMode] = useState('single');
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
  }, []);

  const getQueue = () => queueStr.split(',').map(num => parseInt(num.trim())).filter(n => !isNaN(n));

  const handleSimulate = () => {
    const queue = getQueue();
    if (queue.length === 0) return alert("Invalid Queue");

    let output;
    switch (algorithm) {
      case 'FCFS': output = generateFCFS(head, queue); break;
      case 'SSTF': output = generateSSTF(head, queue); break;
      case 'SCAN': output = generateSCAN(head, queue, direction); break;
      case 'CSCAN': output = generateCSCAN(head, queue, direction); break;
      case 'LOOK': output = generateLOOK(head, queue, direction); break;
      case 'CLOOK': output = generateCLOOK(head, queue, direction); break;
      default: output = generateFCFS(head, queue);
    }
    setResults(output);
    setViewMode('single');
  };

  const handleCompareAll = () => {
    const queue = getQueue();
    if (queue.length === 0) return alert("Invalid Queue");
    const data = [
      { name: 'FCFS', val: generateFCFS(head, queue).seekTime },
      { name: 'SSTF', val: generateSSTF(head, queue).seekTime },
      { name: 'SCAN', val: generateSCAN(head, queue, direction).seekTime },
      { name: 'C-SCAN', val: generateCSCAN(head, queue, direction).seekTime },
      { name: 'LOOK', val: generateLOOK(head, queue, direction).seekTime },
      { name: 'C-LOOK', val: generateCLOOK(head, queue, direction).seekTime },
    ];
    setComparisonResults(data);
    setViewMode('compare');
  };

  const handleReset = () => {
    setResults(null);
    setComparisonResults(null);
    setViewMode('single');
    setHead(53);
    setQueueStr('98, 183, 37, 122, 14, 124, 65, 67');
  };

  // Clean Chart Options
  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 800, easing: 'easeOutQuart' },
    scales: {
      y: { 
        grid: { color: '#3a3a3c', drawBorder: false }, 
        ticks: { color: '#8e8e93', font: { family: '-apple-system, BlinkMacSystemFont, sans-serif', size: 11 } },
        border: { display: false }
      },
      x: { 
        grid: { color: '#3a3a3c', drawBorder: false }, 
        ticks: { color: '#8e8e93', font: { family: '-apple-system, BlinkMacSystemFont, sans-serif', size: 11 } },
        border: { display: false }
      }
    },
    plugins: { 
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1c1c1e',
        titleFont: { family: '-apple-system, BlinkMacSystemFont, sans-serif', size: 13 },
        bodyFont: { family: '-apple-system, BlinkMacSystemFont, sans-serif', size: 13 },
        padding: 10,
        cornerRadius: 8,
        displayColors: false,
        borderColor: '#3a3a3c',
        borderWidth: 1
      }
    }
  };

  const lineChartData = {
    labels: results ? results.sequence.map((_, i) => i) : [],
    datasets: [{
      label: 'Head Movement',
      data: results ? results.sequence : [],
      borderColor: '#0A84FF', // Apple System Blue
      backgroundColor: 'rgba(10, 132, 255, 0.1)',
      tension: 0.2,
      pointBackgroundColor: '#0A84FF',
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
      pointRadius: 4,
    }],
  };

  const barChartData = {
    labels: comparisonResults ? comparisonResults.map(d => d.name) : [],
    datasets: [{
      label: 'Total Seek Operations',
      data: comparisonResults ? comparisonResults.map(d => d.val) : [],
      backgroundColor: [
        '#FF453A', // Apple Red
        '#0A84FF', // Apple Blue
        '#FFD60A', // Apple Yellow
        '#30D158', // Apple Green
        '#BF5AF2', // Apple Purple
        '#FF9F0A', // Apple Orange
      ],
      borderRadius: 4,
      borderSkipped: false,
    }],
  };

  const currentInfo = algorithmInfo[algorithm];

  return (
    // Background: Pure Black (Apple Dark Mode Base)
    <div className={`min-h-screen bg-black text-[#f5f5f7] p-6 md:p-12 font-[-apple-system,BlinkMacSystemFont,"Segoe_UI",Roboto,Helvetica,Arial,sans-serif] transition-opacity duration-700 ${isAnimating ? 'opacity-100' : 'opacity-0'}`}>
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header - Clean & Simple */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#38383a] pb-6">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-white">Disk Scheduling Simulator</h1>
            <p className="text-[#86868b] mt-1 text-[15px]">CS432P Operating Systems • Project Based Learning</p>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-[#1c1c1e] rounded-full text-xs font-medium text-[#86868b] border border-[#38383a]">v2.4.0</span>
          </div>
        </header>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Controls Panel - The "Sidebar" Look */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#1c1c1e] p-6 rounded-2xl border border-[#38383a]">
              <div className="flex items-center gap-2 mb-6">
                <Settings size={18} className="text-[#0A84FF]" />
                <h2 className="text-[17px] font-semibold">Configuration</h2>
              </div>
              
              <div className="space-y-5">
                <div className="flex flex-col gap-2">
                  <label className="text-[13px] font-medium text-gray-400 ml-0.5">Request Queue</label>
                  <input 
                    type="text" 
                    value={queueStr}
                    onChange={(e) => setQueueStr(e.target.value)}
                    className="w-full bg-[#2c2c2e] border border-transparent focus:border-[#0A84FF] text-white rounded-lg px-3 py-2.5 focus:outline-none focus:ring-0 transition-all duration-200 text-[15px] font-mono"
                    placeholder="e.g., 98, 183, 37..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-[13px] font-medium text-gray-400 ml-0.5">Initial Head</label>
                    <input 
                      type="number" 
                      value={head}
                      onChange={(e) => setHead(Math.max(0, Math.min(199, Number(e.target.value))))}
                      className="w-full bg-[#2c2c2e] border border-transparent focus:border-[#0A84FF] text-white rounded-lg px-3 py-2.5 focus:outline-none focus:ring-0 transition-all duration-200 text-[15px] font-mono"
                    />
                  </div>
                  
                  <NativeSelect 
                    label="Direction"
                    value={direction}
                    onChange={setDirection}
                    options={[
                      { value: 'right', label: 'Right (High)' },
                      { value: 'left', label: 'Left (Low)' }
                    ]}
                  />
                </div>

                <NativeSelect 
                  label="Algorithm"
                  value={algorithm}
                  onChange={setAlgorithm}
                  options={[
                    { value: 'FCFS', label: 'First Come First Serve' },
                    { value: 'SSTF', label: 'Shortest Seek Time First' },
                    { value: 'SCAN', label: 'SCAN (Elevator)' },
                    { value: 'CSCAN', label: 'C-SCAN (Circular)' },
                    { value: 'LOOK', label: 'LOOK' },
                    { value: 'CLOOK', label: 'C-LOOK' }
                  ]}
                />

                <div className="pt-2 space-y-3">
                  <div className="flex gap-3">
                    <button 
                      onClick={handleSimulate}
                      className="flex-1 bg-[#007AFF] hover:bg-[#0062cc] text-white px-4 py-2.5 rounded-lg font-medium text-[15px] transition-colors flex items-center justify-center gap-2"
                    >
                      <Play size={16} fill="currentColor" /> Run Simulation
                    </button>
                    <button 
                      onClick={handleReset}
                      className="px-4 py-2.5 bg-[#2c2c2e] hover:bg-[#3a3a3c] text-white rounded-lg transition-colors flex items-center justify-center border border-[#38383a]"
                    >
                      <RotateCcw size={16} />
                    </button>
                  </div>
                  <button 
                    onClick={handleCompareAll}
                    className="w-full bg-[#2c2c2e] hover:bg-[#3a3a3c] text-[#BF5AF2] border border-[#38383a] px-4 py-2.5 rounded-lg font-medium text-[15px] transition-colors flex items-center justify-center gap-2"
                  >
                    <BarChart2 size={16} /> Compare Performance
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Stats - "Widget" Look */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#1c1c1e] p-4 rounded-xl border border-[#38383a]">
                <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">Total Seek</p>
                <p className="text-2xl font-semibold mt-1 text-white">
                  {viewMode === 'single' && results ? results.seekTime : '-'}
                  <span className="text-sm font-normal text-gray-500 ml-1">cyl</span>
                </p>
              </div>
              <div className="bg-[#1c1c1e] p-4 rounded-xl border border-[#38383a]">
                <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">Avg Seek</p>
                <p className="text-2xl font-semibold mt-1 text-white">
                  {viewMode === 'single' && results ? results.average.toFixed(2) : '-'}
                  <span className="text-sm font-normal text-gray-500 ml-1">ms</span>
                </p>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Chart Container - The "App Window" Look */}
            <div className="bg-[#1c1c1e] p-6 rounded-2xl border border-[#38383a] min-h-[480px] flex flex-col">
               <div className="flex justify-between items-center mb-6">
                 <h3 className="text-[17px] font-semibold">Visualization</h3>
                 {viewMode === 'compare' && <span className="text-xs bg-[#BF5AF2]/20 text-[#BF5AF2] px-2 py-1 rounded">Comparison Mode</span>}
               </div>

               <div className="flex-1 flex items-center justify-center relative">
                 {viewMode === 'single' && results && (
                   <div className="w-full h-full min-h-[400px]">
                     <Line data={lineChartData} options={commonOptions} />
                   </div>
                 )}

                 {viewMode === 'compare' && comparisonResults && (
                   <div className="w-full h-full min-h-[400px]">
                     <Bar data={barChartData} options={commonOptions} />
                   </div>
                 )}

                 {!results && !comparisonResults && (
                   <div className="text-center">
                     <div className="w-16 h-16 bg-[#2c2c2e] rounded-full mx-auto flex items-center justify-center mb-4">
                       <BarChart2 className="text-gray-500" size={32} />
                     </div>
                     <p className="text-lg font-medium text-white">No Simulation Data</p>
                     <p className="text-sm text-gray-500 mt-1">Run a simulation to see the results here.</p>
                   </div>
                 )}
               </div>
            </div>

            {/* Bottom Panel: Theory or Log */}
            {viewMode === 'single' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Theory Card */}
                <div className="bg-[#1c1c1e] p-6 rounded-2xl border border-[#38383a]">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <BookOpen size={18} className="text-[#30D158]" />
                      <h3 className="text-[17px] font-semibold">{currentInfo?.title}</h3>
                    </div>
                    <span className="text-xs font-mono bg-[#2c2c2e] px-2 py-1 rounded text-gray-400 border border-[#38383a]">{currentInfo?.complexity}</span>
                  </div>
                  <p className="text-[15px] leading-relaxed text-[#aeaeb2] mb-6">
                    {currentInfo?.description}
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-[11px] font-bold text-gray-500 uppercase tracking-wide mb-2">Advantages</h4>
                      <ul className="space-y-2">
                        {currentInfo?.pros.map((pro, i) => (
                          <li key={i} className="flex items-start gap-2 text-[14px] text-[#e5e5ea]">
                            <Check size={14} className="text-[#30D158] mt-1 shrink-0" /> {pro}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold text-gray-500 uppercase tracking-wide mb-2">Disadvantages</h4>
                      <ul className="space-y-2">
                        {currentInfo?.cons.map((con, i) => (
                          <li key={i} className="flex items-start gap-2 text-[14px] text-[#e5e5ea]">
                            <X size={14} className="text-[#FF453A] mt-1 shrink-0" /> {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Log Card */}
                <div className="bg-[#1c1c1e] rounded-2xl border border-[#38383a] flex flex-col h-[400px]">
                  <div className="p-4 border-b border-[#38383a] flex items-center gap-2">
                    <Calculator size={16} className="text-[#FF9F0A]" />
                    <h3 className="text-[15px] font-semibold">Calculation Log</h3>
                  </div>
                  {results && results.log ? (
                    <div className="flex-1 overflow-y-auto p-2">
                       <table className="w-full text-left border-collapse">
                         <thead className="sticky top-0 bg-[#1c1c1e] text-[11px] uppercase text-gray-500 font-semibold">
                           <tr>
                             <th className="p-2 pb-3">Step</th>
                             <th className="p-2 pb-3">Operation</th>
                             <th className="p-2 pb-3 text-right">Distance</th>
                           </tr>
                         </thead>
                         <tbody className="text-[13px] font-mono text-gray-300">
                           {results.log.map((step, i) => (
                             <tr key={i} className="border-b border-[#2c2c2e] hover:bg-[#2c2c2e]">
                               <td className="p-2 text-gray-500">{String(i + 1).padStart(2, '0')}</td>
                               <td className="p-2">{step.split('(')[0]}</td>
                               <td className="p-2 text-right text-[#0A84FF]">{step.split('(')[1].replace('Seek: ', '').replace(')', '')}</td>
                             </tr>
                           ))}
                         </tbody>
                       </table>
                    </div>
                  ) : (
                    <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
                      No data calculated yet.
                    </div>
                  )}
                  <div className="p-4 border-t border-[#38383a] bg-[#2c2c2e]/50 flex justify-between items-center rounded-b-2xl">
                    <span className="text-sm font-medium text-gray-400">Total Movement</span>
                    <span className="text-lg font-bold text-white">{results ? results.seekTime : 0}</span>
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiskScheduler;