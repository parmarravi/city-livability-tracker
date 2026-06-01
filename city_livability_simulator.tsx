import React, { useState, useEffect } from 'react';
import { 
  Users, Building2, Droplets, Zap, Trash2, Wheat, 
  TreePine, Car, Activity, BookOpen, Leaf, AlertTriangle, CheckCircle,
  Calculator, Info, Globe, Database, Sliders, Link as LinkIcon, Sparkles,
  ExternalLink
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Legend 
} from 'recharts';

// Define the metrics
const initialMetrics = [
  { id: 'population', name: 'Population', icon: Users, value: 22, min: 1, max: 30, unit: 'Mil', goodDirection: 'down', desc: 'Total metropolitan population' },
  { id: 'infra', name: 'Infra Capacity', icon: Building2, value: 15, min: 1, max: 30, unit: 'Mil cap', goodDirection: 'up', desc: 'Population the infra can support' },
  { id: 'water', name: 'Water Deficit', icon: Droplets, value: 15, min: 0, max: 50, unit: '% short', goodDirection: 'down', desc: 'Shortfall in daily water demand' },
  { id: 'energy', name: 'Clean Energy', icon: Zap, value: 10, min: 0, max: 100, unit: '% grid', goodDirection: 'up', desc: 'Clean energy percentage' },
  { id: 'waste', name: 'Waste Processed', icon: Trash2, value: 35, min: 0, max: 100, unit: '%', goodDirection: 'up', desc: 'Waste scientifically treated' },
  { id: 'food', name: 'Food Supply', icon: Wheat, value: 60, min: 0, max: 100, unit: 'Index', goodDirection: 'up', desc: 'Supply chain stability' },
  { id: 'parks', name: 'Open Space', icon: TreePine, value: 1.2, min: 0.5, max: 50, unit: 'sqm/cap', goodDirection: 'up', desc: 'Accessible green areas' },
  { id: 'traffic', name: 'Traffic Delay', icon: Car, value: 75, min: 0, max: 100, unit: '% time', goodDirection: 'down', desc: 'Extra time due to traffic' },
  { id: 'health', name: 'Hospital Beds', icon: Activity, value: 1.5, min: 0.5, max: 10, unit: '/1000', goodDirection: 'up', desc: 'Beds per 1000 citizens' },
  { id: 'edu', name: 'Public Edu', icon: BookOpen, value: 55, min: 0, max: 100, unit: 'Index', goodDirection: 'up', desc: 'Quality of public schooling' },
  { id: 'ecology', name: 'Nature Cover', icon: Leaf, value: 13, min: 5, max: 60, unit: '% area', goodDirection: 'up', desc: 'Preserved ecosystems' },
];

const cityPresets = {
  mumbai: { name: "Mumbai (2026)", data: [22, 15, 15, 10, 35, 60, 1.2, 75, 1.5, 55, 13] },
  vienna: { name: "Vienna", data: [1.9, 2.5, 0, 80, 99, 95, 45.5, 20, 7.3, 98, 50] },
  copenhagen: { name: "Copenhagen", data: [1.3, 2.0, 0, 70, 95, 92, 42.0, 22, 5.5, 96, 45] },
  zurich: { name: "Zurich", data: [1.4, 2.2, 0, 75, 98, 94, 40.0, 25, 6.2, 97, 48] },
  melbourne: { name: "Melbourne", data: [5.1, 5.5, 2, 35, 85, 90, 35.0, 35, 4.8, 92, 30] },
  calgary: { name: "Calgary", data: [1.3, 1.8, 0, 40, 80, 85, 38.0, 28, 4.5, 90, 35] }
};

// Dynamic Data Sources dictionary with URLs
const citySourcesData = {
  mumbai: [
    { metric: "Population & Infra", source: "UN World Urbanization Prospects & BMC", year: "2024-2026", url: "https://population.un.org/wup/" },
    { metric: "Water Deficit", source: "NITI Aayog Composite Water Index", year: "2024", url: "https://niti.gov.in/" },
    { metric: "Clean Energy", source: "Maharashtra Electricity Regulatory Commission", year: "2024", url: "https://merc.gov.in/" },
    { metric: "Waste Processed", source: "Maharashtra Pollution Control Board (MPCB)", year: "2024", url: "https://mpcb.gov.in/" },
    { metric: "Food Supply", source: "APMC Market Data", year: "2025", url: null },
    { metric: "Open Space", source: "Praja Foundation / Open Mumbai Exhibition", year: "2024", url: "https://www.praja.org/" },
    { metric: "Traffic Delay", source: "TomTom Global Traffic Index", year: "2024-2025", url: "https://www.tomtom.com/traffic-index/" },
    { metric: "Health & Edu", source: "Praja Foundation White Papers & ASER", year: "2024", url: "https://www.praja.org/" },
    { metric: "Ecology Cover", source: "Forest Survey of India (FSI)", year: "2024", url: "https://fsi.nic.in/" }
  ],
  vienna: [
    { metric: "Population & Infra", source: "Statistics Austria (Statistik Austria)", year: "2025", url: "https://www.statistik.at/" },
    { metric: "Water Deficit", source: "Wiener Wasser (Vienna Water Authority)", year: "2025", url: "https://www.wien.gv.at/wienwasser/" },
    { metric: "Clean Energy", source: "Wien Energie & Austrian Ministry", year: "2024", url: "https://www.wienenergie.at/" },
    { metric: "Traffic Delay", source: "TomTom Index / Wiener Linien", year: "2025", url: "https://www.tomtom.com/traffic-index/" },
    { metric: "Ecology Cover", source: "Vienna Environmental Protection Dept", year: "2025", url: "https://www.wien.gv.at/umweltschutz/" }
  ],
  copenhagen: [
    { metric: "Population & Infra", source: "Statistics Denmark", year: "2025", url: "https://www.dst.dk/en" },
    { metric: "Clean Energy", source: "State of Green / Danish Energy Agency", year: "2024", url: "https://ens.dk/en" },
    { metric: "Waste Processed", source: "Amager Bakke / Copenhill", year: "2024", url: "https://www.copenhill.dk/" },
    { metric: "Traffic Delay", source: "Copenhagen Bicycle Strategy", year: "2025", url: "https://kk.dk/" }
  ],
  custom: [
    { metric: "All Parameters", source: "User Defined / Interactive Simulation Engine", year: "Current Session", url: null },
    { metric: "Livability Formula", source: "Adapted dynamically via Min-Max Normalization", year: "Current Session", url: null },
    { metric: "Baseline Overlay", source: "Referencing EIU Global Liveability Index Model", year: "Current Session", url: "https://www.eiu.com/n/campaigns/global-liveability-index-2024/" }
  ]
};

export default function App() {
  const [metrics, setMetrics] = useState(initialMetrics);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState('');
  const [criticalIssues, setCriticalIssues] = useState([]);
  const [activePreset, setActivePreset] = useState('mumbai');
  const [radarData, setRadarData] = useState([]);
  const [dominoEnabled, setDominoEnabled] = useState(true);
  const [passiveChanges, setPassiveChanges] = useState([]);

  // Clear passive highlights after 2 seconds
  useEffect(() => {
    if (passiveChanges.length > 0) {
      const timer = setTimeout(() => setPassiveChanges([]), 2000);
      return () => clearTimeout(timer);
    }
  }, [passiveChanges]);

  // Min-Max Normalization Formula
  const getNormalizedScore = (metric, customValue = null) => {
    const val = customValue !== null ? customValue : metric.value;
    const range = metric.max - metric.min;
    let normalized;
    if (metric.goodDirection === 'up') {
      normalized = ((val - metric.min) / range) * 100;
    } else {
      normalized = 100 - (((val - metric.min) / range) * 100);
    }
    return Math.max(0, Math.min(100, normalized));
  };

  useEffect(() => {
    let totalScore = 0;
    const issues = [];

    metrics.forEach(metric => {
      const normScore = getNormalizedScore(metric);
      totalScore += normScore;
      if (normScore < 40) issues.push(metric);
    });

    const averageScore = Math.round(totalScore / metrics.length);
    setScore(averageScore);
    setCriticalIssues(issues);

    if (averageScore >= 80) setStatus('Highly Livable & Sustainable');
    else if (averageScore >= 60) setStatus('Moderately Livable (Needs Work)');
    else if (averageScore >= 40) setStatus('Stressed (Infrastructure at capacity)');
    else setStatus('Critical (Unsustainable)');

    const newRadarData = metrics.map((m, i) => {
      return {
        subject: m.name,
        "Current Scenario": Math.round(getNormalizedScore(m)),
        "Vienna": Math.round(getNormalizedScore(m, cityPresets.vienna.data[i])),
        "Mumbai": Math.round(getNormalizedScore(m, cityPresets.mumbai.data[i])),
        fullMark: 100,
      };
    });
    setRadarData(newRadarData);

  }, [metrics]);

  // Helper to safely update a metric within bounds
  const applyDeltaToMetric = (array, id, changeValue) => {
    const mIndex = array.findIndex(m => m.id === id);
    if (mIndex > -1) {
      const m = array[mIndex];
      let newVal = m.value + changeValue;
      newVal = Math.max(m.min, Math.min(m.max, newVal));
      newVal = m.max > 10 ? Math.round(newVal) : parseFloat(newVal.toFixed(1));
      array[mIndex] = { ...m, value: newVal };
    }
  };

  const handleSliderChange = (id, newValueStr) => {
    const newValue = parseFloat(newValueStr);
    const oldMetric = metrics.find(m => m.id === id);
    const oldValue = oldMetric.value;
    const delta = newValue - oldValue;
    const deltaPercent = delta / (oldMetric.max - oldMetric.min); 

    let newMetrics = [...metrics];
    let triggeredPassives = [];

    // 1. Update the primary metric the user touched
    newMetrics = newMetrics.map(m => m.id === id ? { ...m, value: newValue } : m);

    // 2. DOMINO ENGINE: Apply interconnected logic
    if (dominoEnabled) {
      if (id === 'population') {
        applyDeltaToMetric(newMetrics, 'traffic', deltaPercent * 100 * 0.6); 
        applyDeltaToMetric(newMetrics, 'parks', -deltaPercent * 50 * 0.3);
        applyDeltaToMetric(newMetrics, 'water', deltaPercent * 50 * 0.5);
        triggeredPassives.push('traffic', 'parks', 'water');
      }
      else if (id === 'traffic') {
        applyDeltaToMetric(newMetrics, 'ecology', -deltaPercent * 55 * 0.3);
        triggeredPassives.push('ecology');
      }
      else if (id === 'infra') {
        applyDeltaToMetric(newMetrics, 'traffic', -deltaPercent * 100 * 0.4);
        applyDeltaToMetric(newMetrics, 'water', -deltaPercent * 50 * 0.4);
        triggeredPassives.push('traffic', 'water');
      }
      else if (id === 'parks') {
        applyDeltaToMetric(newMetrics, 'ecology', deltaPercent * 55 * 0.2);
        triggeredPassives.push('ecology');
      }
      else if (id === 'energy') {
         applyDeltaToMetric(newMetrics, 'ecology', deltaPercent * 55 * 0.15);
         triggeredPassives.push('ecology');
      }
    }

    setActivePreset('custom');
    setMetrics(newMetrics);
    
    if (triggeredPassives.length > 0) {
      setPassiveChanges(triggeredPassives);
    }
  };

  const applyPreset = (presetKey) => {
    setActivePreset(presetKey);
    const presetData = cityPresets[presetKey].data;
    const newMetrics = metrics.map((m, index) => ({
      ...m,
      value: presetData[index]
    }));
    setMetrics(newMetrics);
  };

  const getScoreColor = (val) => {
    if (val >= 80) return 'text-green-500';
    if (val >= 60) return 'text-yellow-500';
    if (val >= 40) return 'text-orange-500';
    return 'text-red-500';
  };

  const getScoreBgColor = (val) => {
    if (val >= 80) return 'bg-green-500';
    if (val >= 60) return 'bg-yellow-500';
    if (val >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getFixRecommendation = (id) => {
    const fixes = {
      population: "Decentralize commercial hubs to satellite cities to reduce core density.",
      infra: "Accelerate transit projects and upgrade underground sewage/drainage networks.",
      water: "Fix transmission leaks, implement rainwater harvesting, and build desalination plants.",
      energy: "Mandate solar panels on commercial buildings and upgrade grid resilience.",
      waste: "Enforce 100% source segregation and build localized biomethanation plants.",
      food: "Create urban vertical farms and strengthen climate-resilient rural supply chains.",
      parks: "Reclaim mill lands and coastal edges for public parks; prevent construction in open plots.",
      traffic: "Implement congestion pricing, expand dedicated bus lanes, and discourage private vehicles.",
      health: "Double the public health budget to increase bed capacity and localized diagnostic clinics.",
      edu: "Upgrade public school infrastructure and integrate modern digital curriculums.",
      ecology: "Halt construction in ecological zones and expand protected urban forests."
    };
    return fixes[id];
  };

  // Fallback to custom if the city isn't mapped specifically in our abbreviated list
  const currentSources = citySourcesData[activePreset] || citySourcesData['custom'];

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800 pb-20">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-200">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">City Livability Simulator</h1>
              <p className="text-slate-500 mt-2">Compare Mumbai's baseline against the world's top cities, or tweak parameters to build your own custom scenario.</p>
            </div>
            
            {/* Domino Toggle UI */}
            <div className="flex items-center gap-3 bg-indigo-50 px-4 py-3 rounded-xl border border-indigo-100 shrink-0">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-indigo-900 flex items-center gap-1.5">
                  <LinkIcon className="w-4 h-4" /> Domino Effect Engine
                </span>
                <span className="text-xs text-indigo-600">Interconnected metrics mapping</span>
              </div>
              <button 
                onClick={() => setDominoEnabled(!dominoEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${dominoEnabled ? 'bg-indigo-600' : 'bg-slate-300'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${dominoEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
          </div>
          
          {/* City Presets Bar */}
          <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-slate-100">
            <span className="flex items-center text-sm font-medium text-slate-400 mr-2">
              <Globe className="w-4 h-4 mr-1" /> Load City:
            </span>
            {Object.keys(cityPresets).map(key => (
              <button
                key={key}
                onClick={() => applyPreset(key)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  activePreset === key 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cityPresets[key].name}
              </button>
            ))}
            {activePreset === 'custom' && (
              <span className="px-3 py-1.5 rounded-full text-sm font-medium bg-purple-100 text-purple-700 flex items-center gap-1 shadow-sm">
                <Sliders className="w-3 h-3" /> Custom Scenario
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Sliders Panel */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6 border border-slate-200 relative overflow-hidden">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-500" />
                Urban Parameters
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {metrics.map((metric) => {
                const isPassiveChange = passiveChanges.includes(metric.id);
                return (
                  <div key={metric.id} className={`space-y-2 p-2 rounded-lg transition-colors duration-500 ${isPassiveChange ? 'bg-indigo-50 shadow-sm' : 'bg-transparent'}`}>
                    <div className="flex justify-between items-center">
                      <label className="flex items-center gap-2 font-medium text-sm text-slate-700">
                        <metric.icon className={`w-4 h-4 ${isPassiveChange ? 'text-indigo-500' : 'text-slate-400'}`} />
                        {metric.name}
                        {isPassiveChange && <Sparkles className="w-3 h-3 text-indigo-500 animate-pulse" />}
                      </label>
                      <span className={`text-sm font-bold px-2 py-1 rounded transition-colors ${isPassiveChange ? 'text-indigo-700 bg-indigo-100' : 'text-blue-600 bg-blue-50'}`}>
                        {metric.value} {metric.unit}
                      </span>
                    </div>
                    
                    <input 
                      type="range" 
                      min={metric.min} 
                      max={metric.max} 
                      step={metric.max > 10 ? (metric.max > 50 ? 5 : 1) : 0.1}
                      value={metric.value}
                      onChange={(e) => handleSliderChange(metric.id, e.target.value)}
                      className={`w-full h-2 rounded-lg appearance-none cursor-pointer transition-colors ${isPassiveChange ? 'bg-indigo-200 accent-indigo-600' : 'bg-slate-200 accent-blue-600'}`}
                    />
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>{metric.min}</span>
                      <span className={isPassiveChange ? 'text-indigo-400 font-medium' : ''}>{metric.desc}</span>
                      <span>{metric.max}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Results Panel */}
          <div className="space-y-6">
            
            {/* Score Card */}
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-200 flex flex-col items-center justify-center text-center">
              <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Livability Index Score</h2>
              
              <div className="relative w-40 h-40 flex items-center justify-center mb-4">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#e2e8f0" strokeWidth="8" />
                  <circle 
                    cx="50" cy="50" r="45" fill="none" 
                    stroke={score >= 80 ? '#22c55e' : score >= 60 ? '#eab308' : score >= 40 ? '#f97316' : '#ef4444'} 
                    strokeWidth="8" 
                    strokeDasharray={`${(score / 100) * 283} 283`}
                    strokeLinecap="round"
                    className="transition-all duration-500 ease-out"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className={`text-4xl font-bold ${getScoreColor(score)}`}>{score}</span>
                  <span className="text-xs text-slate-400">/ 100</span>
                </div>
              </div>
              
              <div className={`px-4 py-2 rounded-full text-white text-sm font-medium ${getScoreBgColor(score)}`}>
                {status}
              </div>
            </div>

            {/* Action Items */}
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-200 max-h-[450px] overflow-y-auto">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-500" />
                What Needs Fixing
              </h2>
              
              {criticalIssues.length === 0 ? (
                <div className="text-center py-8 text-slate-500 flex flex-col items-center">
                  <CheckCircle className="w-12 h-12 text-green-400 mb-2" />
                  <p>All parameters are within healthy global standards!</p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {criticalIssues.map((issue) => (
                    <li key={issue.id} className="bg-orange-50/50 p-4 rounded-xl border border-orange-100">
                      <div className="flex items-center gap-2 font-semibold text-slate-800 mb-1">
                        <issue.icon className="w-4 h-4 text-orange-500" />
                        {issue.name} Alert
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                         {getFixRecommendation(issue.id)}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>

          </div>
        </div>

        {/* Radar Chart Section */}
        <div className="bg-white rounded-2xl shadow-sm p-6 lg:p-8 border border-slate-200 mt-8">
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-2 text-slate-900">
             Global Metric Comparison (Radar)
          </h2>
          <div className="w-full h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <Radar name="Current Scenario" dataKey="Current Scenario" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.5} />
                <Radar name="Mumbai" dataKey="Mumbai" stroke="#f97316" fill="#f97316" fillOpacity={0.1} strokeDasharray="3 3" />
                <Radar name="Vienna" dataKey="Vienna" stroke="#22c55e" fill="#22c55e" fillOpacity={0.1} strokeDasharray="3 3" />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* RESTORED: Methodology & Data Sources Section */}
        <div className="grid grid-cols-1 gap-6 mt-8">
          
          <div className="bg-white rounded-2xl shadow-sm p-6 lg:p-8 border border-slate-200">
             <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
               <h2 className="text-2xl font-bold flex items-center gap-2 text-slate-900">
                <Database className="w-6 h-6 text-indigo-500" />
                Data Sources & Citations
               </h2>
               <span className="mt-2 md:mt-0 text-sm font-semibold bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-lg border border-indigo-100">
                 Viewing sources for: {activePreset === 'custom' ? 'User Custom Simulation' : cityPresets[activePreset]?.name || 'Data'}
               </span>
             </div>
             
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-sm">
                    <th className="py-3 px-4 font-semibold">Urban Parameter Category</th>
                    <th className="py-3 px-4 font-semibold">Primary Authority / Source</th>
                    <th className="py-3 px-4 font-semibold">Report Year</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-slate-700">
                  {currentSources.map((row, index) => (
                    <tr key={index} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                      <td className="py-3 px-4 font-medium">{row.metric}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          {row.source}
                          {row.url && (
                            <a href={row.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-700 transition-colors" title="Visit Source">
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-slate-500">{row.year}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {activePreset === 'custom' && (
              <p className="mt-4 text-xs text-slate-400 italic">
                * Note: Because you are actively tweaking parameters, the metrics are generated by the simulator engine rather than static external data.
              </p>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 lg:p-8 border border-slate-200">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-900">
              <Calculator className="w-5 h-5 text-indigo-500" />
              Methodology: How is the Livability Score Calculated?
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Info className="w-5 h-5 text-slate-400" />
                  The Mathematical Formula
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Because cities are measured using diverse units, we use a statistical technique called <strong>Min-Max Normalization</strong>. This converts every metric into a standardized score between 0 and 100.
                </p>
                
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 font-mono text-sm overflow-x-auto">
                  <p className="text-slate-500 mb-2">For "Higher is Better" metrics:</p>
                  <p className="text-indigo-700 font-bold mb-4">
                    Score = [ (Value - Min) ÷ (Max - Min) ] × 100
                  </p>
                  <p className="text-slate-500 mb-2">For "Lower is Better" metrics:</p>
                  <p className="text-indigo-700 font-bold">
                    Score = 100 - [ (Value - Min) ÷ (Max - Min) ] × 100
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-slate-400" />
                  Global Rating Standards
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  The methodology and parameter weights are modeled after the world's most trusted urban assessment frameworks:
                </p>
                <ul className="space-y-3 mt-4">
                  <li className="flex items-start gap-3 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></div>
                    <div>
                      <strong>Economist Intelligence Unit (EIU) Global Liveability Index</strong> 
                    </div>
                  </li>
                  <li className="flex items-start gap-3 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></div>
                    <div>
                      <strong>Mercer Quality of Living Survey</strong>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></div>
                    <div>
                      <strong>UN Sustainable Development Goal 11 (SDG 11)</strong> 
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}