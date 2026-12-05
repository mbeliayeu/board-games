'use strict';

const iconPaths = {
  setup: '<path d="m3 7 9-4 9 4-9 4-9-4Zm0 5 9 4 9-4M3 17l9 4 9-4"/>',
  play: '<path d="m5 17 9-9m-4-4 3-2 7 7-2 3-8-8Zm-8 15 3-3 3 3-3 3-3-3Zm13 1h7"/>',
  scoring: '<path d="M4 20V12h4v8m2 0V8h4v12m2 0V4h4v16M2 20h20"/>',
  reference: '<path d="M12 5c-2-2-6-2-9-1v15c3-1 7-1 9 1 2-2 6-2 9-1V4c-3-1-7-1-9 1v15"/>',
  music: '<path d="M9 18V5l12-2v13M9 8l12-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="18" cy="16" rx="3" ry="2"/>',
  disc: '<ellipse cx="12" cy="10" rx="8" ry="5"/><path d="M4 10v4c0 3 4 5 8 5s8-2 8-5v-4"/><ellipse cx="12" cy="10" rx="3" ry="1.5"/>',
  card: '<rect x="4" y="3" width="13" height="17" rx="2"/><path d="m10 7 3 4-3 4-3-4 3-4Zm9 0 2 12a2 2 0 0 1-2 2l-8 1"/>',
  key: '<circle cx="7" cy="8" r="4"/><path d="m10 11 10 10m-3-3 3-3m-6 0 3-3"/>',
  tower: '<path d="M3 21h18m-15 0V9l4-3 4 3v12m0-7 3-2 3 2v7M8 11h4m-4 4h4m-2-9V2"/>',
  arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
  external: '<path d="M13 4h7v7m0-7-9 9m-1-7H4v14h14v-6"/>'
};

function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;
}

function skyline() {
  return `<svg class="skyline" aria-hidden="true" viewBox="0 0 400 150" fill="none">
    <g stroke="currentColor" stroke-width="1">
      <path d="M19 93h68m-53-5h31m103-62h52m77 36h77m-50 39h52M99 23h35m-84 30h87"/>
      <path fill="#294653" d="m25 111 80-19 64 16-21 25-64 12-36-17Z"/>
      <path fill="#294653" d="m163 106 108-28 107 25-15 24-105 21-62-14Z"/>
      <path d="m169 111 37-6 10 3-38 7m-99 4 15 13 40-7m127 14 55-12 30-12"/>
      <path fill="#294653" d="M54 108V75l12-7 14 7v28m5-2V53l11-8 13 8v44m-13-52V34m19 62V73l12-8 12 8v27"/>
      <path fill="#294653" d="M201 99V76l12-8 15 8v16m5-1V49l14-10 15 10v35m4 0V30l17-12 18 12v54m-18-66V4m24 83V59l12-8 13 8v34m4 2V77l9-6 11 6v25"/>
      <path d="m237 63 21-5m-21 15 21-5m12-22 26-6m-26 16 26-6m-26 16 26-6m-209 0 19-4m-19 14 19-4"/>
      <path fill="#294653" d="M349 22c18 0 30 4 30 11s-12 11-30 11c-8 0-22-5-22-11s14-11 22-11Z"/>
      <path d="m334 35-12 2-5-5 6-5 11 3m17 14 2 5h10l4-7m-23-9h26"/>
    </g></svg>`;
}

function exampleTower(height = 2, color = 'teal') {
  const roof = [21, 12, 3][height];
  return `<svg class="piece tower-${color}" viewBox="0 0 32 40" aria-hidden="true">
    <path d="M5 ${roof + 6} 16 ${roof}l11 6v${33 - roof - 6}l-11 6-11-6Z"/>
    <path d="m5 ${roof + 6} 11 6 11-6M16 ${roof + 12}v${27 - roof}"/>
    <path d="m19 ${roof + 15} 5-3m-5 8 5-3"/>
  </svg>`;
}
