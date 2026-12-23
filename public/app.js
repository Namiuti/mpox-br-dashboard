// =========================================================================
    // 1. VERIFIED OFFICIAL DATASETS (100% GROUNDED — ZERO SYNTHETIC DATA)
    // =========================================================================
    const ANATOMY_DATA = {
      all: {
        label: '2022–2025 (n=3.988)',
        n: 3988,
        regions: {
          genital:     { name: 'Região Genital',      pct: 54.8, count: 2186, desc: 'Sítio mais frequente na série histórica (2022–2025), associado ao contato físico íntimo direto com lesões.' },
          tronco:      { name: 'Tronco (Tórax/Dorso)', pct: 41.9, count: 1669, desc: 'Segundo sítio mais acometido; lesões evoluem de máculas e pápulas para vesículas, pústulas e crostas.' },
          membros_sup: { name: 'Membros Superiores',  pct: 39.2, count: 1564, desc: 'Acometimento frequente em braços e antebraços durante a fase eruptiva.' },
          face:        { name: 'Face',                pct: 31.1, count: 1239, desc: 'Lesões faciais aumentam risco de transmissão por contato próximo e exigem avaliação oftalmológica se perioculares.' },
          membros_inf: { name: 'Membros Inferiores',  pct: 28.8, count: 1150, desc: 'Presença em coxas e pernas em quase um terço dos casos confirmados.' },
          anal:        { name: 'Região Anal/Perianal', pct: 25.2, count: 1005, desc: 'Associada a dor local intensa e risco de proctite; selecione a vista Posterior para destaque anatômico.' },
          palmas:      { name: 'Palmas das Mãos',     pct: 13.7, count: 545,  desc: 'Acometimento palmoplantar é um sinal clínico clássico de ortopoxvírus.' },
          oral:        { name: 'Cavidade Oral',       pct: 12.1, count: 484,  desc: 'Lesões em mucosa oral e lábios podem causar odinofagia e facilitar transmissão por beijo.' },
          pes:         { name: 'Planta dos Pés',      pct: 6.3,  count: 253,  desc: 'Menor prevalência relativa entre os sítios monitorados, porém clinicamente relevante no diagnóstico diferencial.' }
        },
        symptoms: [
          { label: 'Febre', pct: 54.7 },
          { label: 'Gânglios aumentados', pct: 42.4 },
          { label: 'Dor no corpo', pct: 39.6 },
          { label: 'Dor de cabeça', pct: 34.0 },
          { label: 'Fraqueza', pct: 31.8 },
          { label: 'Dor nas costas', pct: 19.3 }
        ]
      },
      '2024': {
        label: 'Coorte 2024 (n=746)',
        n: 746,
        regions: {
          genital:     { name: 'Região Genital',      pct: 58.2, count: 434, desc: 'Prevalência de 58,2% entre os 746 casos confirmados em 2024 (CeVeSP/SP).' },
          tronco:      { name: 'Tronco (Tórax/Dorso)', pct: 49.2, count: 367, desc: 'Quase metade dos casos confirmados em 2024 apresentou lesões em tronco.' },
          membros_sup: { name: 'Membros Superiores',  pct: 47.2, count: 352, desc: 'Aumento proporcional frente à média histórica acumulada.' },
          face:        { name: 'Face',                pct: 37.1, count: 277, desc: 'Presente em 37,1% dos casos confirmados em 2024.' },
          membros_inf: { name: 'Membros Inferiores',  pct: 35.9, count: 268, desc: 'Registrado em 35,9% dos casos confirmados em 2024.' },
          anal:        { name: 'Região Anal/Perianal', pct: 26.5, count: 198, desc: 'Registrado em 26,5% dos casos confirmados em 2024.' },
          palmas:      { name: 'Palmas das Mãos',     pct: 17.8, count: 133, desc: 'Registrado em 17,8% dos casos confirmados em 2024.' },
          oral:        { name: 'Cavidade Oral',       pct: 12.5, count: 93,  desc: 'Registrado em 12,5% dos casos confirmados em 2024.' },
          pes:         { name: 'Planta dos Pés',      pct: 8.8,  count: 66,  desc: 'Registrado em 8,8% dos casos confirmados em 2024.' }
        },
        symptoms: [
          { label: 'Febre', pct: 56.6 },
          { label: 'Gânglios aumentados', pct: 43.3 },
          { label: 'Dor no corpo', pct: 41.6 },
          { label: 'Dor de cabeça', pct: 38.2 },
          { label: 'Fraqueza', pct: 34.5 },
          { label: 'Dor nas costas', pct: 19.2 }
        ]
      },
      '2025': {
        label: 'Coorte 2025 (n=207)',
        n: 207,
        regions: {
          genital:     { name: 'Região Genital',      pct: 58.5, count: 121, desc: 'Maior prevalência registrada na série recente (58,5% dos 207 casos confirmados até 30/10/2025).' },
          tronco:      { name: 'Tronco (Tórax/Dorso)', pct: 50.2, count: 104, desc: 'Atingiu 50,2% dos casos confirmados em 2025 (CeVeSP/SP).' },
          membros_sup: { name: 'Membros Superiores',  pct: 44.0, count: 91,  desc: 'Terceiro sítio mais afetado em 2025 (44,0%).' },
          membros_inf: { name: 'Membros Inferiores',  pct: 37.7, count: 78,  desc: 'Superou lesões faciais em 2025, alcançando 37,7%.' },
          face:        { name: 'Face',                pct: 34.3, count: 71,  desc: 'Presente em 34,3% dos casos confirmados em 2025.' },
          anal:        { name: 'Região Anal/Perianal', pct: 29.5, count: 61,  desc: 'Atingiu 29,5% em 2025 — maior proporção entre os 3 recortes.' },
          palmas:      { name: 'Palmas das Mãos',     pct: 17.9, count: 37,  desc: 'Presente em 17,9% dos casos em 2025.' },
          oral:        { name: 'Cavidade Oral',       pct: 16.4, count: 34,  desc: 'Subiu para 16,4% dos casos confirmados em 2025.' },
          pes:         { name: 'Planta dos Pés',      pct: 10.1, count: 21,  desc: 'Presente em 10,1% dos casos confirmados em 2025.' }
        },
        symptoms: [
          { label: 'Febre', pct: 51.7 },
          { label: 'Dor no corpo', pct: 42.0 },
          { label: 'Gânglios aumentados', pct: 35.7 },
          { label: 'Fraqueza', pct: 35.3 },
          { label: 'Dor de cabeça', pct: 32.9 },
          { label: 'Dor nas costas', pct: 16.9 }
        ]
      }
    };

    // IBGE 2026 DOU (01/07/2026) + MS 22/12/2026 Official Confirmed Counts
    const BASE_UF_DATA = [
      { uf: 'AC', id: '12', name: 'Acre',               pop: 887794,   cases: null, deaths: null, note: 'Sem detalhamento individual na nota MS 22/12/2026. Conecte Supabase ou importe CSV OpenDataSUS.' },
      { uf: 'AL', id: '27', name: 'Alagoas',            pop: 3221128,  cases: null, deaths: null, note: 'Sem detalhamento individual na nota MS 22/12/2026. Conecte Supabase ou importe CSV OpenDataSUS.' },
      { uf: 'AP', id: '16', name: 'Amapá',              pop: 809953,   cases: null, deaths: null, note: 'Sem detalhamento individual na nota MS 22/12/2026. Conecte Supabase ou importe CSV OpenDataSUS.' },
      { uf: 'AM', id: '13', name: 'Amazonas',           pop: 4360926,  cases: null, deaths: null, note: 'Sem detalhamento individual na nota MS 22/12/2026. Conecte Supabase ou importe CSV OpenDataSUS.' },
      { uf: 'BA', id: '29', name: 'Bahia',              pop: 14889472, cases: null, deaths: null, note: 'Sem detalhamento individual na nota MS 22/12/2026. Conecte Supabase ou importe CSV OpenDataSUS.' },
      { uf: 'CE', id: '23', name: 'Ceará',              pop: 9302211,  cases: 486,  deaths: 0,    note: '3º em volume absoluto (486) e 2ª maior incidência proporcional entre as UFs divulgadas (5,22/100k, atrás do DF com 5,68/100k no total de 171 casos). Fortaleza: 375 casos. 53 kits PCR.' },
      { uf: 'DF', id: '53', name: 'Distrito Federal',   pop: 3009996,  cases: 171,  deaths: 0,    note: 'Boletim SES-DF 22/12/2026: 171 confirmados (144 residentes; Brasília 149 no balanço MS). 30 kits PCR.' },
      { uf: 'ES', id: '32', name: 'Espírito Santo',     pop: 4150692,  cases: null, deaths: null, note: 'Sem detalhamento individual na nota MS 22/12/2026. Conecte Supabase ou importe CSV OpenDataSUS.' },
      { uf: 'GO', id: '52', name: 'Goiás',              pop: 7495033,  cases: null, deaths: null, note: 'Sem detalhamento individual na nota MS 22/12/2026. Conecte Supabase ou importe CSV OpenDataSUS.' },
      { uf: 'MA', id: '21', name: 'Maranhão',           pop: 7024557,  cases: null, deaths: null, note: 'Recebeu 32 kits PCR em 2026. Contagem exata via carga completa OpenDataSUS/Supabase.' },
      { uf: 'MT', id: '51', name: 'Mato Grosso',        pop: 3950330,  cases: null, deaths: null, note: 'Sem detalhamento individual na nota MS 22/12/2026. Conecte Supabase ou importe CSV OpenDataSUS.' },
      { uf: 'MS', id: '50', name: 'Mato Grosso do Sul', pop: 2946317,  cases: null, deaths: null, note: 'Sem detalhamento individual na nota MS 22/12/2026. Conecte Supabase ou importe CSV OpenDataSUS.' },
      { uf: 'MG', id: '31', name: 'Minas Gerais',       pop: 21460311, cases: null, deaths: null, note: 'Citado entre os 5 estados com mais casos em queda recente (Nov→Dez), sem total acumulado divulgado na nota textual MS.' },
      { uf: 'PA', id: '15', name: 'Pará',               pop: 8756324,  cases: null, deaths: null, note: 'Sem detalhamento individual na nota MS 22/12/2026. Conecte Supabase ou importe CSV OpenDataSUS.' },
      { uf: 'PB', id: '25', name: 'Paraíba',            pop: 4182828,  cases: 97,   deaths: 0,    note: '97 casos confirmados em 2026 (incidência de 2,32/100k hab., 4ª maior entre as 5 UFs divulgadas: DF, CE, RJ, PB, SP).' },
      { uf: 'PR', id: '41', name: 'Paraná',             pop: 11952456, cases: null, deaths: null, note: 'Sem detalhamento individual na nota MS 22/12/2026. Conecte Supabase ou importe CSV OpenDataSUS.' },
      { uf: 'PE', id: '26', name: 'Pernambuco',         pop: 9583176,  cases: null, deaths: null, note: 'Sem detalhamento individual na nota MS 22/12/2026. Conecte Supabase ou importe CSV OpenDataSUS.' },
      { uf: 'PI', id: '22', name: 'Piauí',              pop: 3392617,  cases: null, deaths: null, note: 'Sem detalhamento individual na nota MS 22/12/2026. Conecte Supabase ou importe CSV OpenDataSUS.' },
      { uf: 'RJ', id: '33', name: 'Rio de Janeiro',     pop: 17225410, cases: 894,  deaths: 3,    note: '2º em volume (894) e incidência de 5,19/100k. Capital: 620 casos. 3 óbitos. 108 kits PCR (maior volume do país).' },
      { uf: 'RN', id: '24', name: 'Rio Grande do Norte',pop: 3463737,  cases: null, deaths: null, note: 'Sem detalhamento individual na nota MS 22/12/2026. Conecte Supabase ou importe CSV OpenDataSUS.' },
      { uf: 'RS', id: '43', name: 'Rio Grande do Sul',  pop: 11233317, cases: null, deaths: null, note: 'SES-RS emitiu Informe de intensificação em 21/12/2026. Contagem exata via carga OpenDataSUS/Supabase.' },
      { uf: 'RO', id: '11', name: 'Rondônia',           pop: 1757338,  cases: null, deaths: null, note: 'Recebeu 37 kits PCR em 2026. Contagem exata via carga completa OpenDataSUS/Supabase.' },
      { uf: 'RR', id: '14', name: 'Roraima',            pop: 761012,   cases: null, deaths: null, note: 'Sem detalhamento individual na nota MS 22/12/2026. Conecte Supabase ou importe CSV OpenDataSUS.' },
      { uf: 'SC', id: '42', name: 'Santa Catarina',     pop: 8312759,  cases: null, deaths: null, note: 'Sem detalhamento individual na nota MS 22/12/2026. Conecte Supabase ou importe CSV OpenDataSUS.' },
      { uf: 'SP', id: '35', name: 'São Paulo',          pop: 46179008, cases: 1024, deaths: 2,    note: 'Líder em números absolutos (1.024 casos; 2 óbitos). Capital São Paulo: 628 casos. Incidência: 2,22/100k.' },
      { uf: 'SE', id: '28', name: 'Sergipe',            pop: 2307255,  cases: null, deaths: null, note: 'Sem detalhamento individual na nota MS 22/12/2026. Conecte Supabase ou importe CSV OpenDataSUS.' },
      { uf: 'TO', id: '17', name: 'Tocantins',          pop: 1595994,  cases: null, deaths: null, note: 'Sem detalhamento individual na nota MS 22/12/2026. Conecte Supabase ou importe CSV OpenDataSUS.' }
    ];

    // =========================================================================
    // 2. APPLICATION STATE
    // =========================================================================
    const state = {
      activeTab: 'overview',
      bodyView: 'front', // 'front' | 'back'
      cohort: '2025',
      selectedRegion: 'genital',
      mapMetric: 'incidence', // 'incidence' | 'cases' | 'population'
      selectedUf: 'RJ',
      ufSearch: '',
      ufData: BASE_UF_DATA.map(d => ({ ...d, suppressed: false })),
      geoJson: null,
      charts: {}
    };

    // =========================================================================
    // 3. HELPERS (COLOR SCALE, FORMATTERS, TOAST)
    // =========================================================================
    function getCrimsonColor(pct) {
      if (pct == null || Number.isNaN(pct)) return '#1e293b';
      if (pct >= 50) return '#450a0a'; // blood-dark crimson (mapa anatômico)
      if (pct >= 40) return '#7f1d1d';
      if (pct >= 30) return '#991b1b';
      if (pct >= 20) return '#dc2626';
      if (pct >= 12) return '#ef4444';
      return '#fca5a5';
    }

    // Escala luminosa para gráficos de barras em fundo escuro (maior valor = mais brilhante)
    function getSymptomBarColor(pct) {
      if (pct == null || Number.isNaN(pct)) return '#334155';
      if (pct >= 45) return '#ef4444';
      if (pct >= 35) return '#dc2626';
      if (pct >= 25) return '#b91c1c';
      return '#7f1d1d';
    }

    function getMapColor(d, metric) {
      if (metric === 'population') {
        const scale = d3.scaleSequential(d3.interpolateYlGnBu).domain([700000, 47000000]);
        return scale(d.pop);
      }
      if (d.cases === null || d.suppressed) return '#162032';
      if (metric === 'cases') {
        const maxCases = Math.max(1024, ...state.ufData.map(x => x.cases || 0));
        const scale = d3.scaleSequential(d3.interpolateReds).domain([0, maxCases]);
        return scale(d.cases);
      }
      // incidence per 100k
      const inc = calcIncidence(d);
      const maxInc = Math.max(5.5, ...state.ufData.map(x => calcIncidence(x) || 0));
      const scale = d3.scaleSequential(d3.interpolateReds).domain([0, maxInc]);
      return scale(inc);
    }

    function calcIncidence(d) {
      if (d.cases === null || d.suppressed || !d.pop) return null;
      return (d.cases / d.pop) * 100000;
    }

    function fmtNum(n) {
      if (n === null || n === undefined) return '—';
      return Number(n).toLocaleString('pt-BR');
    }

    function fmtPct(n) {
      if (n === null || n === undefined) return '—';
      return Number(n).toFixed(1).replace('.', ',') + '%';
    }

    function fmtDec(n) {
      if (n === null || n === undefined) return '—';
      return Number(n).toFixed(2).replace('.', ',');
    }

    function showToast(msg, type = 'info') {
      const container = document.getElementById('toast-container');
      const colors = {
        info: 'bg-slate-900 border-cyan-500/50 text-cyan-100',
        success: 'bg-emerald-950 border-emerald-500/50 text-emerald-100',
        error: 'bg-red-950 border-red-500/50 text-red-100'
      };
      const el = document.createElement('div');
      el.className = `px-3.5 py-2.5 rounded-xl border text-xs shadow-xl backdrop-blur-md transition-opacity duration-300 ${colors[type] || colors.info}`;
      el.textContent = msg;
      container.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        setTimeout(() => el.remove(), 320);
      }, 3800);
    }

    // =========================================================================
    // 4. RENDER: ANTHROPOMORPHIC BODY & SYMPTOMS
    // =========================================================================
    function renderBodyView() {
      const cohortObj = ANATOMY_DATA[state.cohort];
      document.getElementById('hud-view-tag').textContent = state.bodyView === 'front' ? 'FRONTAL' : 'POSTERIOR';
      document.getElementById('hud-cohort-tag').textContent = cohortObj.label.toUpperCase();

      // Toggle front/back elements
      document.querySelectorAll('.front-only').forEach(el => {
        el.classList.toggle('hidden', state.bodyView !== 'front');
      });
      document.querySelectorAll('.back-only').forEach(el => {
        el.classList.toggle('hidden', state.bodyView !== 'back');
      });

      // Toggle active button styling via aria-pressed (zero layout shift)
      const btnFront = document.getElementById('btn-view-front');
      const btnBack = document.getElementById('btn-view-back');
      btnFront.setAttribute('aria-pressed', state.bodyView === 'front' ? 'true' : 'false');
      btnBack.setAttribute('aria-pressed', state.bodyView === 'back' ? 'true' : 'false');

      // Color each anatomical zone
      Object.entries(cohortObj.regions).forEach(([key, info]) => {
        const el = document.getElementById(`zone-${key}`);
        if (!el) return;
        const color = getCrimsonColor(info.pct);
        if (el.tagName.toLowerCase() === 'g') {
          el.querySelectorAll('path').forEach(p => p.setAttribute('fill', color));
        } else {
          el.setAttribute('fill', color);
        }
        el.classList.toggle('active-zone', state.selectedRegion === key);
      });

      // Detail Card
      const sel = cohortObj.regions[state.selectedRegion] || cohortObj.regions.genital;
      document.getElementById('detail-name').textContent = sel.name;
      document.getElementById('detail-pct').textContent = fmtPct(sel.pct);
      document.getElementById('detail-count').textContent = `(${fmtNum(sel.count)} de ${fmtNum(cohortObj.n)} casos)`;
      document.getElementById('detail-desc').textContent = sel.desc;
      const badge = document.getElementById('detail-badge');
      if (sel.pct >= 45) {
        badge.textContent = 'MUITO ALTA';
        badge.className = 'text-[11px] font-mono-cyber px-2 py-0.5 rounded-full bg-red-950 text-red-200 border border-red-500/50';
      } else if (sel.pct >= 25) {
        badge.textContent = 'ALTA';
        badge.className = 'text-[11px] font-mono-cyber px-2 py-0.5 rounded-full bg-red-900/50 text-red-200 border border-red-500/40';
      } else {
        badge.textContent = 'MODERADA';
        badge.className = 'text-[11px] font-mono-cyber px-2 py-0.5 rounded-full bg-amber-950 text-amber-200 border border-amber-500/40';
      }

      // Ranked clickable list
      const listEl = document.getElementById('region-bars-list');
      const sorted = Object.entries(cohortObj.regions).sort((a, b) => b[1].pct - a[1].pct);
      listEl.innerHTML = sorted.map(([key, item]) => {
        const isSel = key === state.selectedRegion;
        const barColor = getCrimsonColor(item.pct);
        return `
          <button type="button" data-region-btn="${key}" class="w-full text-left p-2 rounded-lg border transition ${isSel ? 'bg-cyan-500/10 border-cyan-400/60' : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-600'}">
            <div class="flex items-center justify-between text-xs">
              <span class="font-medium ${isSel ? 'text-white' : 'text-slate-300'}">${item.name}</span>
              <span class="font-mono-cyber font-bold text-red-300">${fmtPct(item.pct)}</span>
            </div>
            <div class="mt-1 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
              <div class="h-full rounded-full" style="width:${Math.min(100, item.pct)}%; background-color:${barColor};"></div>
            </div>
          </button>
        `;
      }).join('');

      listEl.querySelectorAll('[data-region-btn]').forEach(btn => {
        btn.addEventListener('click', () => {
          const r = btn.getAttribute('data-region-btn');
          state.selectedRegion = r;
          if (r === 'anal') state.bodyView = 'back';
          else if (r === 'genital' || r === 'oral') state.bodyView = 'front';
          renderBodyView();
        });
      });

      renderSymptomsChart();
    }

    function renderSymptomsChart() {
      const ctx = document.getElementById('symptoms-chart');
      if (!ctx) return;
      const syms = ANATOMY_DATA[state.cohort].symptoms;
      if (state.charts.symptoms) state.charts.symptoms.destroy();
      const valueLabelPlugin = {
        id: 'valueLabels',
        afterDatasetsDraw(chart) {
          const { ctx: c } = chart;
          c.save();
          c.font = '600 11px "JetBrains Mono", monospace';
          c.fillStyle = '#f8fafc';
          c.textBaseline = 'middle';
          const meta = chart.getDatasetMeta(0);
          meta.data.forEach((bar, i) => {
            const val = chart.data.datasets[0].data[i];
            c.fillText(`${Number(val).toFixed(1).replace('.', ',')}%`, bar.x + 6, bar.y);
          });
          c.restore();
        }
      };
      state.charts.symptoms = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: syms.map(s => s.label),
          datasets: [{
            label: 'Prevalência (%)',
            data: syms.map(s => s.pct),
            backgroundColor: syms.map(s => getSymptomBarColor(s.pct)),
            borderColor: 'rgba(248, 113, 113, 0.35)',
            borderWidth: 1,
            borderRadius: 6
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { right: 44 } },
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: { label: c => `${c.raw.toFixed(1).replace('.', ',')}% dos casos confirmados` }
            }
          },
          scales: {
            x: {
              max: 70,
              grid: { color: 'rgba(148,163,184,0.1)' },
              ticks: { color: '#94a3b8', callback: v => v + '%' }
            },
            y: {
              grid: { display: false },
              ticks: { color: '#e2e8f0', font: { size: 11 } }
            }
          }
        },
        plugins: [valueLabelPlugin]
      });
    }

    // =========================================================================
    // 5. RENDER: BRAZIL CHOROPLETH MAP (D3 + REAL GEOJSON)
    // =========================================================================
    async function loadBrazilGeoJson() {
      const loadingEl = document.getElementById('map-loading');
      try {
        const res = await fetch('https://raw.githubusercontent.com/codeforamerica/click_that_hood/master/public/data/brazil-states.geojson');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        state.geoJson = await res.json();
        loadingEl.classList.add('hidden');
        renderBrazilMap();
      } catch (err) {
        loadingEl.innerHTML = `<span class="text-amber-300">Não foi possível carregar o GeoJSON externo (${err.message}). Use a tabela das 27 UFs ao lado.</span>`;
      }
    }

    function renderBrazilMap() {
      const container = document.getElementById('brazil-map-container');
      if (!state.geoJson || !container) return;
      container.innerHTML = '';

      const width = 520;
      const height = 460;
      const svg = d3.select(container)
        .append('svg')
        .attr('viewBox', `0 0 ${width} ${height}`)
        .attr('class', 'w-full max-w-[500px] h-auto');

      const projection = d3.geoMercator().fitSize([width - 20, height - 20], state.geoJson);
      const path = d3.geoPath().projection(projection);
      const tooltip = document.getElementById('map-tooltip');

      const legendBar = document.getElementById('map-legend-bar');
      if (legendBar) {
        legendBar.style.background = state.mapMetric === 'population'
          ? 'linear-gradient(90deg, #ffffd9, #41b6c4, #225ea8, #081d58)'
          : 'linear-gradient(90deg, #fca5a5, #dc2626, #7f1d1d, #450a0a)';
      }

      const ufMap = new Map(state.ufData.map(d => [d.uf, d]));

      svg.selectAll('path')
        .data(state.geoJson.features)
        .enter()
        .append('path')
        .attr('d', path)
        .attr('class', d => {
          const sigla = (d.properties.sigla || '').toUpperCase();
          return `map-state ${sigla === state.selectedUf ? 'selected-state' : ''}`;
        })
        .attr('fill', d => {
          const sigla = (d.properties.sigla || '').toUpperCase();
          const rec = ufMap.get(sigla);
          return rec ? getMapColor(rec, state.mapMetric) : '#162032';
        })
        .attr('fill-opacity', 0.9)
        .attr('stroke', '#334155')
        .attr('stroke-width', 0.9)
        .on('mousemove', (event, d) => {
          const sigla = (d.properties.sigla || '').toUpperCase();
          const rec = ufMap.get(sigla);
          if (!rec) return;
          const inc = calcIncidence(rec);
          const casesTxt = rec.suppressed ? '< 5 (suprimido)' : (rec.cases === null ? 'Aguardando carga completa' : fmtNum(rec.cases));
          tooltip.innerHTML = `
            <div class="font-bold text-white">${rec.name} (${rec.uf})</div>
            <div class="font-mono-cyber text-red-300 mt-1">Casos 2026: ${casesTxt}</div>
            <div class="font-mono-cyber text-cyan-300">Incidência: ${inc !== null ? fmtDec(inc) + ' / 100k' : '—'}</div>
            <div class="font-mono-cyber text-slate-400">Pop. IBGE 2026: ${fmtNum(rec.pop)}</div>
          `;
          tooltip.classList.remove('hidden');
          tooltip.style.left = Math.min(window.innerWidth - 240, event.clientX + 14) + 'px';
          tooltip.style.top = Math.max(12, event.clientY - 12) + 'px';
        })
        .on('mouseleave', () => {
          tooltip.classList.add('hidden');
        })
        .on('click', (event, d) => {
          const sigla = (d.properties.sigla || '').toUpperCase();
          if (ufMap.has(sigla)) {
            state.selectedUf = sigla;
            renderBrazilMap();
            renderUfDetail();
            renderUfTable();
          }
        });
    }

    function renderUfDetail() {
      const rec = state.ufData.find(d => d.uf === state.selectedUf) || state.ufData[0];
      const inc = calcIncidence(rec);
      document.getElementById('uf-code-badge').textContent = rec.uf;
      document.getElementById('uf-name').textContent = rec.name;
      document.getElementById('uf-cases').textContent = rec.suppressed ? '< 5' : (rec.cases === null ? 'N/D' : fmtNum(rec.cases));
      document.getElementById('uf-incidence').textContent = inc !== null ? fmtDec(inc) : '—';
      document.getElementById('uf-pop').textContent = fmtNum(rec.pop);
      document.getElementById('uf-deaths').textContent = rec.deaths === null ? '—' : fmtNum(rec.deaths);
      document.getElementById('uf-note').textContent = rec.suppressed
        ? 'Contagem entre 1 e 4 casos suprimida automaticamente pela política de privacidade (LGPD / k-anonimato).'
        : rec.note;
    }

    function renderUfTable() {
      const tbody = document.getElementById('uf-table-body');
      const q = state.ufSearch.trim().toLowerCase();
      const rows = state.ufData
        .filter(d => !q || d.uf.toLowerCase().includes(q) || d.name.toLowerCase().includes(q))
        .sort((a, b) => (b.cases ?? -1) - (a.cases ?? -1) || b.pop - a.pop);

      tbody.innerHTML = rows.map(d => {
        const inc = calcIncidence(d);
        const isSel = d.uf === state.selectedUf;
        const casesCell = d.suppressed ? '<span class="text-amber-300">&lt; 5</span>' : (d.cases === null ? '<span class="text-slate-500">N/D</span>' : `<span class="text-red-300 font-bold">${fmtNum(d.cases)}</span>`);
        return `
          <tr data-uf-row="${d.uf}" class="cursor-pointer transition ${isSel ? 'bg-cyan-500/15' : 'hover:bg-slate-800/60'}">
            <td class="py-1.5 pr-2 font-sans text-slate-200 font-medium">${d.uf} — ${d.name}</td>
            <td class="py-1.5 px-2 text-right">${casesCell}</td>
            <td class="py-1.5 px-2 text-right text-cyan-300">${inc !== null ? fmtDec(inc) : '—'}</td>
            <td class="py-1.5 pl-2 text-right text-slate-400">${fmtNum(d.pop)}</td>
          </tr>
        `;
      }).join('');

      tbody.querySelectorAll('[data-uf-row]').forEach(tr => {
        tr.addEventListener('click', () => {
          state.selectedUf = tr.getAttribute('data-uf-row');
          renderUfDetail();
          renderUfTable();
          renderBrazilMap();
        });
      });
    }

    // =========================================================================
    // 6. RENDER: INSIGHTS CHARTS
    // =========================================================================
    function renderInsightsCharts() {
      const histCtx = document.getElementById('history-chart');
      if (histCtx) {
        if (state.charts.history) state.charts.history.destroy();
        state.charts.history = new Chart(histCtx, {
          type: 'bar',
          data: {
            labels: ['2022 (Pico)', '2025', '2026 (até 22/12)'],
            datasets: [{
              label: 'Casos Confirmados',
              data: [10633, 1119, 3379],
              backgroundColor: ['#7f1d1d', '#0e7490', '#dc2626'],
              borderColor: '#22d3ee',
              borderWidth: 1,
              borderRadius: 8
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              y: { grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { color: '#94a3b8' } },
              x: { grid: { display: false }, ticks: { color: '#e2e8f0' } }
            }
          }
        });
      }

      const decCtx = document.getElementById('deceleration-chart');
      if (decCtx) {
        if (state.charts.decel) state.charts.decel.destroy();
        state.charts.decel = new Chart(decCtx, {
          type: 'line',
          data: {
            labels: ['22–28 Nov/2026', '06–12 Dez/2026 (sujeito a revisão)'],
            datasets: [{
              label: 'Casos somados (CE, DF, MG, RJ, SP)',
              data: [441, 226],
              borderColor: '#22d3ee',
              backgroundColor: 'rgba(34, 211, 238, 0.16)',
              fill: true,
              tension: 0.25,
              pointRadius: 6,
              pointBackgroundColor: ['#ef4444', '#10b981']
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: '#cbd5e1' } } },
            scales: {
              y: { beginAtZero: true, max: 500, grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { color: '#94a3b8' } },
              x: { grid: { display: false }, ticks: { color: '#e2e8f0' } }
            }
          }
        });
      }

      const kitsCtx = document.getElementById('kits-chart');
      if (kitsCtx) {
        if (state.charts.kits) state.charts.kits.destroy();
        state.charts.kits = new Chart(kitsCtx, {
          type: 'bar',
          data: {
            labels: ['Rio de Janeiro', 'Ceará', 'Rondônia', 'Maranhão', 'Distrito Federal'],
            datasets: [{
              label: 'Kits PCR (96 exames/kit)',
              data: [108, 53, 37, 32, 30],
              backgroundColor: '#0891b2',
              borderColor: '#22d3ee',
              borderWidth: 1,
              borderRadius: 6
            }]
          },
          options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { color: '#94a3b8' } },
              y: { grid: { display: false }, ticks: { color: '#e2e8f0' } }
            }
          }
        });
      }
    }

    // =========================================================================
    // 7. LIVE API SYNC (IBGE v3) & SUPABASE CONNECTOR & CSV/JSON IMPORT
    // =========================================================================
    async function syncIbgeLive() {
      const btn = document.getElementById('btn-sync-ibge');
      btn.disabled = true;
      const targetYear = Math.max(2026, new Date().getFullYear());
      const candidates = targetYear === 2026 ? [2026] : [targetYear, targetYear - 1, 2026];
      const uniqueYears = [...new Set(candidates)];
      showToast(`Consultando API oficial do IBGE (Agregado 6579 / ${targetYear})...`, 'info');
      try {
        let usedYear = null;
        let series = [];
        for (const yr of uniqueYears) {
          const url = `https://servicodados.ibge.gov.br/api/v3/agregados/6579/periodos/${yr}/variaveis/9324?localidades=N3[all]`;
          const res = await fetch(url);
          if (!res.ok) continue;
          const json = await res.json();
          const candidateSeries = json?.[0]?.resultados?.[0]?.series || [];
          if (candidateSeries.length > 0 && candidateSeries[0]?.serie?.[String(yr)]) {
            usedYear = yr;
            series = candidateSeries;
            break;
          }
        }
        let updated = 0;
        let totalPop = 0;
        if (usedYear) {
          series.forEach(item => {
            const id = String(item.localidade.id);
            const val = Number(item.serie[String(usedYear)]);
            if (val > 0) {
              const uf = state.ufData.find(u => u.id === id);
              if (uf) {
                uf.pop = val;
                updated++;
              }
              totalPop += val;
            }
          });
        }
        if (updated > 0) {
          if (totalPop > 0) {
            document.getElementById('kpi-pop').textContent = fmtNum(totalPop);
            document.getElementById('kpi-incidence').textContent = fmtDec((3379 / totalPop) * 100000);
          }
          const now = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
          const fallbackNote = usedYear !== targetYear ? ` (fallback ${usedYear})` : '';
          document.getElementById('sync-status-label').textContent = `Atualização oficial: MS 22/12/2026 • IBGE ${usedYear} verificado às ${now}`;
          renderBrazilMap();
          renderUfDetail();
          renderUfTable();
          showToast(`IBGE API sincronizada (${updated} UFs, ref. ${usedYear}${fallbackNote}).`, 'success');
        } else {
          showToast(`API IBGE sem série disponível para ${uniqueYears.join('/')}; mantendo base oficial.`, 'info');
        }
      } catch (err) {
        showToast(`Falha na consulta live ao IBGE (${err.message}). Base oficial DOU 01/07/2026 mantida.`, 'error');
      } finally {
        btn.disabled = false;
      }
    }

    function applyImportedRecords(records, sourceLabel) {
      let countUpdated = 0;
      let suppressedCount = 0;
      records.forEach(r => {
        const sigla = String(r.uf || r.UF || '').trim().toUpperCase();
        const target = state.ufData.find(u => u.uf === sigla);
        if (!target) return;

        const isSuppressedFlag = r.suprimido === true || String(r.suprimido).toLowerCase() === 'true';
        const rawDeathsVal = r.obitos;
        const parsedDeaths = (rawDeathsVal === '' || rawDeathsVal === null || rawDeathsVal === undefined)
          ? null
          : Number(rawDeathsVal);

        if (isSuppressedFlag) {
          target.cases = null;
          target.suppressed = true;
          target.deaths = Number.isNaN(parsedDeaths) ? null : parsedDeaths;
          target.note = `Registro suprimido (0 < n < 5) recebido de ${sourceLabel}.`;
          suppressedCount++;
          countUpdated++;
          return;
        }

        const rawVal = r.casos ?? r.casos_confirmados ?? r.cases;
        if (rawVal === '' || rawVal === null || rawVal === undefined) {
          target.cases = null;
          target.suppressed = false;
          target.deaths = Number.isNaN(parsedDeaths) ? null : parsedDeaths;
          target.note = `Dado ausente em ${sourceLabel}.`;
          countUpdated++;
          return;
        }

        const rawCases = Number(rawVal);
        if (!Number.isNaN(rawCases)) {
          if (rawCases > 0 && rawCases < 5) {
            target.cases = null;
            target.suppressed = true;
            suppressedCount++;
          } else {
            target.cases = rawCases;
            target.suppressed = false;
          }
          target.deaths = Number.isNaN(parsedDeaths) ? null : parsedDeaths;
          target.note = `Atualizado via ${sourceLabel}.`;
          countUpdated++;
        }
      });
      if (countUpdated > 0) {
        renderBrazilMap();
        renderUfDetail();
        renderUfTable();
        showToast(`${countUpdated} UFs carregadas de ${sourceLabel} (${suppressedCount} suprimidas por n < 5).`, 'success');
      } else {
        showToast('Nenhum registro válido encontrado. Use colunas: uf,casos,obitos.', 'error');
      }
    }

    // =========================================================================
    // 8. EVENT LISTENERS & INIT
    // =========================================================================
    function switchTab(tabId) {
      state.activeTab = tabId;
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
      const active = document.getElementById(`tab-${tabId}`);
      if (active) active.classList.remove('hidden');

      document.querySelectorAll('[role="tab"]').forEach(btn => {
        btn.setAttribute('aria-selected', btn.getAttribute('data-tab') === tabId ? 'true' : 'false');
      });

      if (tabId === 'map') {
        if (!state.geoJson) loadBrazilGeoJson();
        else renderBrazilMap();
      }
      if (tabId === 'insights') {
        renderInsightsCharts();
      }
    }

    document.addEventListener('DOMContentLoaded', () => {
      if (window.lucide) lucide.createIcons();

      // Mobile nav toggle
      const mobBtn = document.getElementById('mobile-menu-btn');
      mobBtn.setAttribute('aria-expanded', 'false');
      mobBtn.addEventListener('click', () => {
        const nav = document.getElementById('main-nav');
        const nowHidden = nav.classList.toggle('hidden');
        mobBtn.setAttribute('aria-expanded', String(!nowHidden));
      });

      // Tabs
      document.querySelectorAll('[role="tab"]').forEach(btn => {
        btn.addEventListener('click', () => {
          switchTab(btn.getAttribute('data-tab'));
          if (window.innerWidth < 1024) {
            document.getElementById('main-nav').classList.add('hidden');
            mobBtn.setAttribute('aria-expanded', 'false');
          }
        });
      });

      // Body view & cohort
      document.getElementById('btn-view-front').addEventListener('click', () => {
        state.bodyView = 'front';
        if (state.selectedRegion === 'anal') state.selectedRegion = 'genital';
        renderBodyView();
      });
      document.getElementById('btn-view-back').addEventListener('click', () => {
        state.bodyView = 'back';
        if (state.selectedRegion === 'genital' || state.selectedRegion === 'oral') state.selectedRegion = 'anal';
        renderBodyView();
      });
      document.getElementById('cohort-select').addEventListener('change', e => {
        state.cohort = e.target.value;
        renderBodyView();
      });

      // SVG Body Zone click & keyboard handlers (a11y)
      document.querySelectorAll('.body-zone').forEach(zone => {
        const region = zone.getAttribute('data-region');
        zone.setAttribute('tabindex', '0');
        zone.setAttribute('role', 'button');
        if (region && ANATOMY_DATA.all.regions[region]) {
          zone.setAttribute('aria-label', ANATOMY_DATA.all.regions[region].name);
        }
        const activate = () => {
          if (region) {
            state.selectedRegion = region;
            renderBodyView();
          }
        };
        zone.addEventListener('click', activate);
        zone.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            activate();
          }
        });
      });

      // Map controls
      document.getElementById('map-metric-select').addEventListener('change', e => {
        state.mapMetric = e.target.value;
        renderBrazilMap();
      });
      document.getElementById('btn-sync-ibge').addEventListener('click', syncIbgeLive);
      document.getElementById('uf-search-input').addEventListener('input', e => {
        state.ufSearch = e.target.value;
        renderUfTable();
      });
      document.getElementById('btn-reset-uf').addEventListener('click', () => {
        state.ufData = BASE_UF_DATA.map(d => ({ ...d, suppressed: false }));
        renderBrazilMap();
        renderUfDetail();
        renderUfTable();
        showToast('Base oficial MS 22/12/2026 restaurada.', 'info');
      });

      // File upload CSV/JSON
      document.getElementById('file-upload-uf').addEventListener('change', async e => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const text = await file.text();
          if (file.name.endsWith('.json')) {
            const parsed = JSON.parse(text);
            applyImportedRecords(Array.isArray(parsed) ? parsed : [parsed], file.name);
          } else {
            const lines = text.trim().split(/\r?\n/);
            const headers = lines[0].split(/[,;]/).map(h => h.trim().toLowerCase());
            const recs = lines.slice(1).map(line => {
              const vals = line.split(/[,;]/).map(v => v.trim());
              const obj = {};
              headers.forEach((h, i) => { obj[h] = vals[i]; });
              return obj;
            });
            applyImportedRecords(recs, file.name);
          }
        } catch (err) {
          showToast(`Erro ao ler arquivo: ${err.message}`, 'error');
        }
        e.target.value = '';
      });

      // Live Supabase connector form
      document.getElementById('supabase-form').addEventListener('submit', async e => {
        e.preventDefault();
        const url = document.getElementById('sb-url').value.trim().replace(/\/$/, '');
        const key = document.getElementById('sb-key').value.trim();
        const yearEl = document.getElementById('sb-year');
        const year = yearEl ? yearEl.value : String(Math.max(2026, new Date().getFullYear()));
        const statusEl = document.getElementById('sb-status');
        statusEl.textContent = `Conectando ao Supabase (agg_uf_anual, ano=${year})...`;
        try {
          const res = await fetch(`${url}/rest/v1/agg_uf_anual?ano=eq.${encodeURIComponent(year)}&select=*`, {
            headers: { apikey: key, Authorization: `Bearer ${key}` }
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const rows = await res.json();
          if (!rows.length) {
            statusEl.textContent = `Conexão OK, mas ainda não há registros para ${year} em agg_uf_anual.`;
            showToast(`Sem dados publicados para ${year} ainda.`, 'info');
            return;
          }
          statusEl.textContent = `Conexão OK: ${rows.length} registros retornados (ano ${year}).`;
          applyImportedRecords(rows, `Supabase Live (${year})`);
        } catch (err) {
          statusEl.textContent = `Falha na conexão: ${err.message}. Verifique URL, Anon Key e política RLS.`;
          showToast('Não foi possível conectar ao Supabase informado.', 'error');
        }
      });

      // Copy SQL button
      document.getElementById('btn-copy-sql').addEventListener('click', () => {
        const sql = document.getElementById('sql-snippet').textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(sql).then(() => showToast('SQL copiado!', 'success')).catch(() => {
            const ta = document.createElement('textarea');
            ta.value = sql;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
            showToast('SQL copiado!', 'success');
          });
        } else {
          const ta = document.createElement('textarea');
          ta.value = sql;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
          showToast('SQL copiado!', 'success');
        }
      });

      // Initial render
      renderBodyView();
      renderUfDetail();
      renderUfTable();
    });
