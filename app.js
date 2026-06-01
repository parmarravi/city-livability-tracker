// City Livability Simulator Core Engine
document.addEventListener("DOMContentLoaded", () => {
  // Define original metrics metadata
  const initialMetrics = [
    { id: 'population', name: 'Population', icon: 'users', value: 22, min: 1, max: 30, unit: 'Mil', goodDirection: 'down', desc: 'Total metropolitan population' },
    { id: 'infra', name: 'Infra Capacity', icon: 'building-2', value: 15, min: 1, max: 30, unit: 'Mil cap', goodDirection: 'up', desc: 'Population the infra can support' },
    { id: 'water', name: 'Water Deficit', icon: 'droplets', value: 15, min: 0, max: 50, unit: '% short', goodDirection: 'down', desc: 'Shortfall in daily water demand' },
    { id: 'energy', name: 'Clean Energy', icon: 'zap', value: 10, min: 0, max: 100, unit: '% grid', goodDirection: 'up', desc: 'Clean energy percentage' },
    { id: 'waste', name: 'Waste Processed', icon: 'trash-2', value: 35, min: 0, max: 100, unit: '%', goodDirection: 'up', desc: 'Waste scientifically treated' },
    { id: 'food', name: 'Food Supply', icon: 'wheat', value: 60, min: 0, max: 100, unit: 'Index', goodDirection: 'up', desc: 'Supply chain stability' },
    { id: 'parks', name: 'Open Space', icon: 'tree-pine', value: 1.2, min: 0.5, max: 50, unit: 'sqm/cap', goodDirection: 'up', desc: 'Accessible green areas' },
    { id: 'traffic', name: 'Traffic Delay', icon: 'car', value: 75, min: 0, max: 100, unit: '% time', goodDirection: 'down', desc: 'Extra time due to traffic' },
    { id: 'health', name: 'Hospital Beds', icon: 'activity', value: 1.5, min: 0.5, max: 10, unit: '/1000', goodDirection: 'up', desc: 'Beds per 1000 citizens' },
    { id: 'edu', name: 'Public Edu', icon: 'book-open', value: 55, min: 0, max: 100, unit: 'Index', goodDirection: 'up', desc: 'Quality of public schooling' },
    { id: 'ecology', name: 'Nature Cover', icon: 'leaf', value: 13, min: 5, max: 60, unit: '% area', goodDirection: 'up', desc: 'Preserved ecosystems' }
  ];

  // Presets definition
  const cityPresets = {
    mumbai: { name: "Mumbai (2026)", data: [22, 15, 15, 10, 35, 60, 1.2, 75, 1.5, 55, 13] },
    vienna: { name: "Vienna", data: [1.9, 2.5, 0, 80, 99, 95, 45.5, 20, 7.3, 98, 50] },
    copenhagen: { name: "Copenhagen", data: [1.3, 2.0, 0, 70, 95, 92, 42.0, 22, 5.5, 96, 45] },
    zurich: { name: "Zurich", data: [1.4, 2.2, 0, 75, 98, 94, 40.0, 25, 6.2, 97, 48] },
    melbourne: { name: "Melbourne", data: [5.1, 5.5, 2, 35, 85, 90, 35.0, 35, 4.8, 92, 30] },
    calgary: { name: "Calgary", data: [1.3, 1.8, 0, 40, 80, 85, 38.0, 28, 4.5, 90, 35] }
  };

  // Data Sources table dictionary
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

  const fixRecommendations = {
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

  // State Management
  let metrics = JSON.parse(JSON.stringify(initialMetrics)); // Deep copy initial
  let activePreset = 'mumbai';
  let dominoEnabled = true;
  let passiveChanges = [];
  let highlightTimer = null;

  // DOM Elements
  const slidersContainer = document.getElementById("sliders-container");
  const presetsButtonsContainer = document.getElementById("presets-buttons-container");
  const customBadgeContainer = document.getElementById("custom-badge-container");
  const scoreDisplay = document.getElementById("score-display");
  const scoreFill = document.getElementById("score-fill");
  const scoreBadge = document.getElementById("score-badge");
  const alertsList = document.getElementById("alerts-list");
  const sourcesTableBody = document.getElementById("sources-table-body");
  const sourcesActivePreset = document.getElementById("sources-active-preset");
  const sourcesCustomWarning = document.getElementById("sources-custom-warning");
  const dominoToggle = document.getElementById("domino-toggle");
  const radarSvg = document.getElementById("radar-svg");

  // Min-Max Normalization Score calculator
  function getNormalizedScore(metric, customValue = null) {
    const val = customValue !== null ? customValue : metric.value;
    const range = metric.max - metric.min;
    if (range === 0) return 0;
    
    let normalized;
    if (metric.goodDirection === 'up') {
      normalized = ((val - metric.min) / range) * 100;
    } else {
      normalized = 100 - (((val - metric.min) / range) * 100);
    }
    return Math.max(0, Math.min(100, normalized));
  }

  // Update overall gauge, recommendations, radar, table, UI
  function updateSimulator() {
    let totalScore = 0;
    const criticalIssues = [];

    // 1. Compute Individual Scores & Find Alerts
    metrics.forEach(metric => {
      const normScore = getNormalizedScore(metric);
      totalScore += normScore;
      if (normScore < 40) {
        criticalIssues.push(metric);
      }
    });

    const averageScore = Math.round(totalScore / metrics.length);

    // 2. Set Score Display text
    scoreDisplay.textContent = averageScore;

    // 3. Set Score Circle color and Badge Status
    let statusText = '';
    let statusColor = '';
    let statusBg = '';

    if (averageScore >= 80) {
      statusText = 'Highly Livable & Sustainable';
      statusColor = '#22c55e'; // Green
      statusBg = 'var(--color-healthy)';
    } else if (averageScore >= 60) {
      statusText = 'Moderately Livable (Needs Work)';
      statusColor = '#eab308'; // Yellow
      statusBg = 'var(--color-moderate)';
    } else if (averageScore >= 40) {
      statusText = 'Stressed (Infrastructure at capacity)';
      statusColor = '#f97316'; // Orange
      statusBg = 'var(--color-stressed)';
    } else {
      statusText = 'Critical (Unsustainable)';
      statusColor = '#ef4444'; // Red
      statusBg = 'var(--color-critical)';
    }

    scoreBadge.textContent = statusText;
    scoreBadge.style.backgroundColor = statusColor;
    scoreDisplay.style.color = statusColor;

    // SVG Gauge Dash array rendering: Radius is 45. Circumference = 2 * PI * r ≈ 283
    const circumference = 283;
    const fillOffset = (averageScore / 100) * circumference;
    scoreFill.setAttribute("stroke-dasharray", `${fillOffset} ${circumference}`);
    scoreFill.setAttribute("stroke", statusColor);

    // 4. Render "What Needs Fixing" section
    alertsList.innerHTML = "";
    if (criticalIssues.length === 0) {
      alertsList.innerHTML = `
        <div class="alert-empty">
          <i data-lucide="check-circle"></i>
          <p>All parameters are within healthy global standards!</p>
        </div>
      `;
    } else {
      criticalIssues.forEach(issue => {
        const isCritical = getNormalizedScore(issue) < 20; // Extra warning indicator
        const item = document.createElement("li");
        item.className = `alert-item ${isCritical ? 'critical' : ''}`;
        item.innerHTML = `
          <div class="alert-title">
            <i data-lucide="${issue.icon}"></i>
            <span>${issue.name} Alert</span>
          </div>
          <p class="alert-desc">${fixRecommendations[issue.id]}</p>
        `;
        alertsList.appendChild(item);
      });
    }

    // 5. Render Data Sources Table
    const currentSources = citySourcesData[activePreset] || citySourcesData['custom'];
    
    // Set badge text
    let presetLabelText = "Data";
    if (activePreset === 'custom') {
      presetLabelText = 'User Custom Simulation';
    } else if (cityPresets[activePreset]) {
      presetLabelText = cityPresets[activePreset].name;
    }
    sourcesActivePreset.textContent = `Viewing sources for: ${presetLabelText}`;

    sourcesTableBody.innerHTML = "";
    currentSources.forEach(row => {
      const tr = document.createElement("tr");
      
      let sourceCell = row.source;
      if (row.url) {
        sourceCell = `
          <div style="display: flex; align-items: center; gap: 0.25rem;">
            <span>${row.source}</span>
            <a href="${row.url}" target="_blank" rel="noopener noreferrer" class="link-source" title="Visit Source">
              <i data-lucide="external-link" style="width: 14px; height: 14px;"></i>
            </a>
          </div>
        `;
      }

      tr.innerHTML = `
        <td style="font-weight: 500;">${row.metric}</td>
        <td>${sourceCell}</td>
        <td style="color: var(--text-secondary);">${row.year}</td>
      `;
      sourcesTableBody.appendChild(tr);
    });

    if (activePreset === 'custom') {
      sourcesCustomWarning.textContent = "* Note: Because you are actively tweaking parameters, the metrics are generated by the simulator engine rather than static external data.";
    } else {
      sourcesCustomWarning.textContent = "";
    }

    // 6. Draw Radar Chart SVG
    drawRadarChart();

    // 7. Inject Icons
    lucide.createIcons();
  }

  // Draw custom SVG Radar Chart
  function drawRadarChart() {
    const cx = 220; // Center X
    const cy = 180; // Center Y
    const r = 120;  // Radius
    const totalAxes = metrics.length;

    let svgHtml = "";

    // A. Generate concentric grid polygons (5 rings: 20%, 40%, 60%, 80%, 100%)
    for (let ring = 1; ring <= 5; ring++) {
      const currentR = (ring / 5) * r;
      let points = [];
      for (let i = 0; i < totalAxes; i++) {
        const theta = i * (2 * Math.PI / totalAxes) - Math.PI / 2;
        const x = cx + currentR * Math.cos(theta);
        const y = cy + currentR * Math.sin(theta);
        points.push(`${x},${y}`);
      }
      svgHtml += `<polygon class="radar-grid-polygon" points="${points.join(" ")}"></polygon>`;
      
      // Draw grid tick label along the vertical axis (angle = -PI/2)
      const tickY = cy - currentR;
      svgHtml += `<text class="radar-grid-tick" x="${cx + 6}" y="${tickY + 4}">${ring * 20}</text>`;
    }

    // B. Draw axis lines and labels
    for (let i = 0; i < totalAxes; i++) {
      const theta = i * (2 * Math.PI / totalAxes) - Math.PI / 2;
      const outerX = cx + r * Math.cos(theta);
      const outerY = cy + r * Math.sin(theta);
      
      // Axis lines
      svgHtml += `<line class="radar-grid-line" x1="${cx}" y1="${cy}" x2="${outerX}" y2="${outerY}"></line>`;
      
      // Axis Labels
      const labelDistance = r + 15;
      const labelX = cx + labelDistance * Math.cos(theta);
      const labelY = cy + labelDistance * Math.sin(theta);
      
      // Horizontal text anchoring
      let textAnchor = "middle";
      const cosVal = Math.cos(theta);
      if (cosVal > 0.1) textAnchor = "start";
      else if (cosVal < -0.1) textAnchor = "end";

      // Vertical adjustments
      let dy = "0.35em";
      const sinVal = Math.sin(theta);
      if (sinVal > 0.8) dy = "1em"; // straight down
      else if (sinVal < -0.8) dy = "-0.2em"; // straight up

      svgHtml += `<text class="radar-axis-label" x="${labelX}" y="${labelY}" dy="${dy}" text-anchor="${textAnchor}">${metrics[i].name}</text>`;
    }

    // C. Plot Preset Overlay: Vienna Baseline
    let viennaPoints = [];
    metrics.forEach((m, index) => {
      const val = cityPresets.vienna.data[index];
      const normVal = getNormalizedScore(m, val);
      const theta = index * (2 * Math.PI / totalAxes) - Math.PI / 2;
      const x = cx + (normVal / 100) * r * Math.cos(theta);
      const y = cy + (normVal / 100) * r * Math.sin(theta);
      viennaPoints.push(`${x},${y}`);
    });
    svgHtml += `<polygon class="radar-path-vienna" points="${viennaPoints.join(" ")}"></polygon>`;

    // D. Plot Preset Overlay: Mumbai Baseline
    let mumbaiPoints = [];
    metrics.forEach((m, index) => {
      const val = cityPresets.mumbai.data[index];
      const normVal = getNormalizedScore(m, val);
      const theta = index * (2 * Math.PI / totalAxes) - Math.PI / 2;
      const x = cx + (normVal / 100) * r * Math.cos(theta);
      const y = cy + (normVal / 100) * r * Math.sin(theta);
      mumbaiPoints.push(`${x},${y}`);
    });
    svgHtml += `<polygon class="radar-path-mumbai" points="${mumbaiPoints.join(" ")}"></polygon>`;

    // E. Plot Current Scenario Data
    let currentPoints = [];
    let dotElements = "";
    metrics.forEach((m, index) => {
      const normVal = getNormalizedScore(m);
      const theta = index * (2 * Math.PI / totalAxes) - Math.PI / 2;
      const x = cx + (normVal / 100) * r * Math.cos(theta);
      const y = cy + (normVal / 100) * r * Math.sin(theta);
      currentPoints.push(`${x},${y}`);
      
      // Circles for each vertex dot
      dotElements += `<circle class="radar-dot-current" cx="${x}" cy="${y}" r="4"></circle>`;
    });

    svgHtml += `<polygon class="radar-path-current" points="${currentPoints.join(" ")}"></polygon>`;
    svgHtml += dotElements;

    // Inject SVG string into container
    radarSvg.innerHTML = svgHtml;
  }

  // Apply delta changes recursively (Domino Logic)
  function applyDeltaToMetric(array, id, changeValue) {
    const idx = array.findIndex(m => m.id === id);
    if (idx > -1) {
      const m = array[idx];
      let newVal = m.value + changeValue;
      newVal = Math.max(m.min, Math.min(m.max, newVal));
      
      // Align precision rounding matching the React logic
      newVal = m.max > 10 ? Math.round(newVal) : parseFloat(newVal.toFixed(1));
      array[idx].value = newVal;
    }
  }

  // Handle single slider adjustments & trigger domino changes
  function handleSliderChange(id, valueString) {
    const newValue = parseFloat(valueString);
    const oldMetric = metrics.find(m => m.id === id);
    const oldValue = oldMetric.value;
    const delta = newValue - oldValue;
    
    // Percentage delta relative to slider scale
    const deltaPercent = delta / (oldMetric.max - oldMetric.min);

    let triggeredPassives = [];

    // 1. Update primary value
    metrics = metrics.map(m => {
      if (m.id === id) {
        return { ...m, value: newValue };
      }
      return m;
    });

    // 2. Apply interconnected domino calculations
    if (dominoEnabled) {
      if (id === 'population') {
        applyDeltaToMetric(metrics, 'traffic', deltaPercent * 100 * 0.6);
        applyDeltaToMetric(metrics, 'parks', -deltaPercent * 50 * 0.3);
        applyDeltaToMetric(metrics, 'water', deltaPercent * 50 * 0.5);
        triggeredPassives.push('traffic', 'parks', 'water');
      } else if (id === 'traffic') {
        applyDeltaToMetric(metrics, 'ecology', -deltaPercent * 55 * 0.3);
        triggeredPassives.push('ecology');
      } else if (id === 'infra') {
        applyDeltaToMetric(metrics, 'traffic', -deltaPercent * 100 * 0.4);
        applyDeltaToMetric(metrics, 'water', -deltaPercent * 50 * 0.4);
        triggeredPassives.push('traffic', 'water');
      } else if (id === 'parks') {
        applyDeltaToMetric(metrics, 'ecology', deltaPercent * 55 * 0.2);
        triggeredPassives.push('ecology');
      } else if (id === 'energy') {
        applyDeltaToMetric(metrics, 'ecology', deltaPercent * 55 * 0.15);
        triggeredPassives.push('ecology');
      }
    }

    // Set scenario as custom
    activePreset = 'custom';

    // Temporary passive highlights
    passiveChanges = triggeredPassives;
    if (highlightTimer) {
      clearTimeout(highlightTimer);
    }
    
    highlightTimer = setTimeout(() => {
      passiveChanges = [];
      renderSliders();
    }, 2000);

    // Sync all controls
    renderSliders();
    updatePresetsUI();
    updateSimulator();
  }

  // Load values from presets
  function applyPreset(key) {
    activePreset = key;
    const presetValues = cityPresets[key].data;
    
    metrics = metrics.map((m, index) => {
      return {
        ...m,
        value: presetValues[index]
      };
    });

    passiveChanges = [];
    if (highlightTimer) {
      clearTimeout(highlightTimer);
    }

    renderSliders();
    updatePresetsUI();
    updateSimulator();
  }

  // Render Preset Navigation Buttons
  function renderPresetsBar() {
    presetsButtonsContainer.innerHTML = "";
    Object.keys(cityPresets).forEach(key => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `btn-preset ${activePreset === key ? 'active' : ''}`;
      btn.textContent = cityPresets[key].name;
      btn.addEventListener("click", () => applyPreset(key));
      presetsButtonsContainer.appendChild(btn);
    });
  }

  function updatePresetsUI() {
    // Re-highlight active state
    const buttons = presetsButtonsContainer.querySelectorAll(".btn-preset");
    buttons.forEach((btn, idx) => {
      const key = Object.keys(cityPresets)[idx];
      if (activePreset === key) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    // Custom Badge rendering
    if (activePreset === 'custom') {
      customBadgeContainer.innerHTML = `
        <span class="badge-custom">
          <i data-lucide="sliders"></i> Custom Scenario
        </span>
      `;
    } else {
      customBadgeContainer.innerHTML = "";
    }
  }

  // Render Slider Controllers
  function renderSliders() {
    slidersContainer.innerHTML = "";
    
    metrics.forEach(metric => {
      const isHighlighted = passiveChanges.includes(metric.id);
      
      const item = document.createElement("div");
      item.className = `slider-item ${isHighlighted ? 'passive-highlight' : ''}`;
      
      const step = metric.max > 10 ? (metric.max > 50 ? 5 : 1) : 0.1;
      
      item.innerHTML = `
        <div class="slider-header">
          <label class="slider-label-group">
            <i data-lucide="${metric.icon}"></i>
            <span>${metric.name}</span>
            ${isHighlighted ? '<i data-lucide="sparkles" class="sparkle-icon"></i>' : ''}
          </label>
          <span class="slider-value">
            ${metric.value} ${metric.unit}
          </span>
        </div>
        
        <input 
          type="range" 
          id="range-${metric.id}" 
          class="slider-control" 
          min="${metric.min}" 
          max="${metric.max}" 
          step="${step}" 
          value="${metric.value}"
        >
        
        <div class="slider-footer">
          <span>${metric.min}</span>
          <span class="slider-desc">${metric.desc}</span>
          <span>${metric.max}</span>
        </div>
      `;

      // Slider listener binding
      const rangeInput = item.querySelector(`#range-${metric.id}`);
      
      // Update Range Track progress styling dynamically
      const updateSliderTrackFill = (input) => {
        const percent = ((input.value - input.min) / (input.max - input.min)) * 100;
        const color = isHighlighted ? 'var(--indigo)' : 'var(--primary)';
        input.style.background = `linear-gradient(to right, ${color} ${percent}%, #cbd5e1 ${percent}%)`;
      };

      rangeInput.addEventListener("input", (e) => {
        updateSliderTrackFill(e.target);
        handleSliderChange(metric.id, e.target.value);
      });

      slidersContainer.appendChild(item);
      
      // Initial track rendering
      updateSliderTrackFill(rangeInput);
    });
    
    lucide.createIcons();
  }

  // Domino Switch change bindings
  dominoToggle.addEventListener("change", (e) => {
    dominoEnabled = e.target.checked;
  });

  // Setup Initial State
  renderPresetsBar();
  renderSliders();
  updatePresetsUI();
  updateSimulator();
});
