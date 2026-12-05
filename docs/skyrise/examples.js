'use strict';

function exampleSection(name, title, prompt, content, refs) {
  return `<section class="example" data-example="${name}" aria-labelledby="example-${name}">
    <h2 id="example-${name}">${title}</h2><p>${prompt}</p>${content}${cite(refs)}
  </section>`;
}

function choices(group, entries, selected) {
  return `<div class="example-choices" role="group" aria-label="${group}">
    ${entries.map(([value, label]) => `<button class="control" data-choice="${value}"
      aria-pressed="${value === selected}">${label}</button>`).join('')}
  </div>`;
}

const setupStages = [
  ['board', 'Board'],
  ['outer', 'Outer Islands'],
  ['central', 'Central Island']
];

function setupDiagram(step, count) {
  return exampleSection('setup', 'Fit the islands together', 'Choose a layer to see how the city comes together.',
    choices('Board layer', setupStages, step) + `<div data-setup-count="${count}" data-picture>${setupPicture(step, count)}</div>
    <p class="example-result" role="status">${setupCaption(step, count)}</p>`,
    ['board', 'outer', 'central', 'setupLayout']);
}

function setupCaption(stage, count) {
  if (stage === 'board') return 'The Prestige track runs around the Game Board.';
  if (stage === 'outer') return `This ${count}-player example has ${count} Outer Islands.`;
  return 'The bridges on the Central Island slot into the Outer Islands.';
}

function setupPicture(stage, count) {
  const islands = [
    [180, 59, 'Outer', '#d2bd85', 'M180 80v62'],
    [305, 121, 'Outer', '#bdc69b', 'M218 141 263 125'],
    [180, 217, 'Outer', '#a8c0b9', 'M180 173v26'],
    [55, 121, 'Outer', '#c4ae98', 'M97 125 142 141']
  ].slice(0, count);
  const island = ([x, y, label, fill]) => `<g transform="translate(${x} ${y})">
    <path class="island-shadow" d="m-42 2 20 24 39 5 25-24-6-9Z"/>
    <path fill="${fill}" class="island-outline" d="m-42 3 8-16 31-9 34 8 11 17-24 18-34-1Z"/>
    <text class="map-label" y="5">${label}</text>
  </g>`;

  return `<svg class="setup-map" viewBox="0 0 360 260" role="img" aria-label="${setupCaption(stage, count)}">
    <rect x="10" y="10" width="340" height="240" rx="17" fill="#cadae0" stroke="#698a99"/>
    <rect x="17" y="17" width="326" height="226" rx="12" fill="none" stroke="#497080" stroke-width="5" stroke-dasharray="2 7"/>
    <path fill="none" stroke="#b0c7ca" d="M35 86h76m-43 92h49m114 9h86m-36-139h35M105 133h25"/>
    ${stage !== 'board' ? islands.map(island).join('') : ''}
    ${stage === 'central' ? islands.map(([, , , , d]) => `<path class="map-bridge" d="${d}"/><path class="bridge-top" d="${d}"/>`).join('') +
      island([180, 149, 'Central', '#efce83']) : ''}
    ${stage === 'board' ? '<text class="map-label" x="180" y="128">Game Board</text><text class="map-note" x="180" y="147">Prestige track along the edge</text>' : ''}
  </svg>`;
}

const citySites = [
  ['edge', 'B', 'Shared edge', 144, 172],
  ['corner', 'C', 'Corner only', 63, 172],
  ['bridge', 'D', 'Bridge', 278, 111],
  ['occupied', 'E', 'Occupied', 144, 50]
];

const openingSites = [
  ['central', 'A', 'Central Island', 172, 58],
  ['neighbor', 'B', 'Next to a building', 121, 142],
  ['far', 'D', 'Outer Island', 277, 132],
  ['occupied', 'E', 'Occupied', 54, 142]
];

function openingMap() {
  const bridges = 'M150 76 129 111 M198 77l62 32';
  return `<path class="island-shadow" d="m19 147 27-44 97 4 24 55-55 39-66-11Z"/>
    <path class="island-shadow" d="m128 59 20-30 47-3 24 39-31 34-48-7Z"/>
    <path class="island-shadow" d="m226 136 27-44 61 4 16 48-40 41-47-11Z"/>
    <path class="island-outline" fill="#c6d6be" d="m15 134 31-37 97 4 24 48-55 39-66-11Z"/>
    <path class="island-outline" fill="#e7ce8c" d="m128 47 20-29 47-3 24 40-31 34-48-7Z"/>
    <path class="island-outline" fill="#e1ceb0" d="m226 125 27-44 61 4 16 47-40 40-47-11Z"/>
    <path class="map-bridge" d="${bridges}"/><path class="bridge-top" d="${bridges}"/>
    <path fill="none" stroke="#6b8176" d="m84 99 4 84"/>
    <text class="map-note" x="172" y="12">Central Island</text>`;
}

function outbidMap() {
  const bridge = 'M185 111h62';
  return `<path class="island-shadow" d="m18 154 86-135h83l22 94-30 89-62 17-82-9Z"/>
    <path class="island-shadow" d="m225 107 23-38 68-1 18 48-36 57-46-11Z"/>
    <path class="island-outline" fill="#c6d6be" d="m22 146 81-129 66 3 25 15 15 62-29 92-20 13-118-6-21-19Z"/>
    <path class="island-outline" fill="#e1ceb0" d="m230 96 24-33 62 2 15 45-36 44-48-5Z"/>
    <path fill="#d0beaa" stroke="#6b8176" d="M103 81V20h66l18 11-2 50Z"/>
    <path fill="#e7ce8c" stroke="#6b8176" d="M103 81h82v61h-82Z"/>
    <path fill="#e9e9d8" stroke="#6b8176" d="M103 142h82l-5 47-20 13-57-2Z"/>
    <path fill="#b9cbb2" stroke="#6b8176" d="M103 142v58l-61-4-21-19 1-31 81-4Z"/>
    <path fill="none" stroke="#6b8176" d="M250 70l-3 79m71-75-23 80"/>
    <path class="map-bridge" d="${bridge}"/><path class="bridge-top" d="${bridge}"/>
    <text class="map-label bid-label" x="144" y="116">A · 26</text>`;
}

function placementExample(mode) {
  const bidding = mode === 'bid';
  const sites = bidding ? citySites : openingSites;
  return exampleSection(mode, bidding ? 'Try an outbid' : 'Find a starting neighborhood',
    bidding ? 'The latest bid is 26 in A. Pick an available bid and a neighborhood.' :
      'You have a numbered building. Choose where to open.', `
    ${bidding ? choices('Available bid', [['34', 'Bid 34'], ['19', 'Bid 19']], '34') : ''}
    <div class="city-map" role="group" aria-label="Example neighborhoods">
      <svg viewBox="0 0 340 226" aria-hidden="true">${bidding ? outbidMap() : openingMap()}</svg>
      ${sites.map(([value, letter, label, x, y]) => `<button class="map-site" data-target="${value}" style="--x:${x / 3.4}%;--y:${y / 2.26}%"
        aria-label="${letter} · ${label}" aria-pressed="false">${value === 'occupied' ? exampleTower(2, 'red') : ''}<span>${letter}</span></button>`).join('')}
    </div>
    <p class="example-result" role="status">Choose a neighborhood to check the bid.</p>`,
    bidding ? ['bidding', 'adjacency'] : ['opening', 'adjacency']);
}

function updatePlacement(example, button) {
  if (button.dataset.target) selectChoice(example, '[data-target]', button);
  const target = example.querySelector('[data-target][aria-pressed="true"]');
  if (!target) return;
  const bidding = example.dataset.example === 'bid';
  const amount = Number(example.querySelector('[data-choice][aria-pressed="true"]')?.dataset.choice);
  const site = target.dataset.target;
  const notes = {
    central: 'A is unoccupied and on the Central Island.',
    neighbor: 'B is unoccupied and shares an edge with a constructed building.',
    far: 'D is off the Central Island and has no adjacent constructed structure.',
    edge: 'B shares an edge with A and is unoccupied.',
    corner: 'C only touches A at a corner.',
    bridge: 'The bridge makes D adjacent to A, and D is unoccupied.',
    occupied: 'E already contains a constructed building.'
  };
  const high = !bidding || amount > 26;
  const legal = high && ['central', 'neighbor', 'edge', 'bridge'].includes(site);
  const result = example.querySelector('.example-result');
  result.textContent = `${legal ? 'Allowed.' : 'Blocked.'} ${notes[site]}${high ? '' : ` ${amount} must be higher than 26 to outbid.`}`;
  target.dataset.result = legal ? 'allowed' : 'blocked';
}

const resolutionSteps = [
  ['bids', '1 · Bids'],
  ['build', '2 · Build'],
  ['collect', '3 · Collect']
];
const resolutionNotes = {
  bids: 'B has the winning bid, 34. A’s bid, 26, is still on the board.',
  build: 'Turn the winner number-side down in B. Return the losing bid in A to its owner.',
  collect: 'Take the disc in B. Leave the disc in A on the board.'
};

function resolutionPicture(step) {
  return `<div class="resolution-board" aria-hidden="true">
    <div class="resolution-site"><small>A</small>
      <span class="resolution-piece">${step === 'bids' ? '<b class="bid-chip">26</b>' : ''}</span>${icon('disc')}</div>
    <div class="resolution-site"><small>B</small>
      <span class="resolution-piece">${step === 'bids' ? '<b class="bid-chip">34</b>' : exampleTower(2)}</span>
      ${step === 'collect' ? '<span class="empty-space"></span>' : icon('disc')}</div>
    ${step === 'collect' ? `<div class="collected">${icon('arrow')}${icon('disc')}<small>Collected</small></div>` : ''}
  </div>`;
}

function resolutionExample() {
  return exampleSection('resolve', 'Build the winning bid', 'Walk through a two-bid auction that has just ended.',
    choices('Resolution stage', resolutionSteps, 'bids') + `<div data-picture>${resolutionPicture('bids')}</div>
    <p class="example-result" role="status">${resolutionNotes.bids}</p>`, ['resolve', 'disc']);
}

const controlCases = {
  tall: [[1, 0, 0], [0, 1, 2], 'Teal earns 5 Prestige. Their tall building decides control before medium or short counts matter.'],
  medium: [[0, 1, 0], [0, 0, 2], 'Teal earns 5 Prestige. Both have zero tall buildings, so the medium count decides.'],
  short: [[1, 1, 0], [1, 1, 1], 'Rust earns 5 Prestige. Tall and medium counts tie, so compare short buildings.'],
  tie: [[1, 1, 0], [1, 1, 0], 'Both earn 5 Prestige. They are still tied after comparing all three heights.']
};

function controlPicture(name) {
  return `<div class="control-diagram" role="group" aria-label="Buildings by height">
    ${controlCases[name].slice(0, 2).map((counts, index) => {
      const color = index ? 'red' : 'teal';
      return `<div class="control-line"><strong>${index ? 'Rust' : 'Teal'}</strong>
        ${counts.map((count, i) => `<span aria-label="${count} ${['tall', 'medium', 'short'][i]}">
          ${exampleTower(2 - i, color)}<span>× ${count}</span></span>`).join('')}</div>`;
    }).join('')}
  </div>`;
}

function controlExample() {
  return exampleSection('control', 'Compare island control', 'Try four islands with different building heights.',
    choices('Buildings that decide control', [['tall', 'Tall'], ['medium', 'Medium'], ['short', 'Short'], ['tie', 'Tie']], 'tall') +
    `<div data-picture>${controlPicture('tall')}</div><p class="example-result" role="status">${controlCases.tall[2]}</p>`,
    ['island', 'islandExample']);
}

const rowValues = [2, 3, 4, 6, 4];

function scorePicture(discs, structures) {
  return `<div class="score-diagram" aria-hidden="true">
    <div class="disc-row">${rowValues.map((value, i) => `<div class="disc-slot" data-current="${i === Math.min(discs, 4)}">
      ${i > 0 && discs >= i ? icon('disc') : '<span class="empty-space"></span>'}<b>${value}</b></div>`).join('')}
      ${discs > 4 ? `<div class="excess-disc">${icon('disc')}<b>+10</b></div>` : ''}
    </div>
    <div class="pieces-row">${Array.from({length: structures}, (_, i) => exampleTower(i % 3)).join('')}</div>
  </div>`;
}

function scoreCaption(discs, structures) {
  const value = rowValues[Math.min(discs, 4)];
  const excess = Math.max(0, discs - 4) * 10;
  return `${structures} ${structures === 1 ? 'structure' : 'structures'} × ${value} Prestige${excess ? ` + ${excess} for the excess disc` : ''} = ${structures * value + excess} Prestige.`;
}

function scoreExample() {
  return exampleSection('score', 'Score the artists’ neighborhoods', 'Change the number of white discs and structures.',
    `<div class="score-inputs">
      <div><label for="score-discs">White discs</label> <output for="score-discs" aria-hidden="true">3</output>
        <input id="score-discs" type="range" min="0" max="5" value="3"></div>
      <div><label for="score-structures">Structures on white</label> <output for="score-structures" aria-hidden="true">4</output>
        <input id="score-structures" type="range" min="0" max="6" value="4"></div>
    </div><div data-picture>${scorePicture(3, 4)}</div>
    <p class="example-result" role="status">${scoreCaption(3, 4)}</p>`, ['neighborhood', 'structures', 'discsScore']);
}

function selectChoice(example, selector, button) {
  example.querySelectorAll(selector).forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
}

function selectExample(button) {
  const example = button.closest('[data-example]');
  const kind = example.dataset.example;
  const selected = button.dataset.choice;
  if (selected) selectChoice(example, '[data-choice]', button);
  if (kind === 'open' || kind === 'bid') {
    updatePlacement(example, button);
    return;
  }
  const picture = example.querySelector('[data-picture]');
  const result = example.querySelector('.example-result');
  if (kind === 'setup') {
    const count = Number(picture.dataset.setupCount);
    picture.innerHTML = setupPicture(selected, count);
    result.textContent = setupCaption(selected, count);
  }
  if (kind === 'resolve') {
    picture.innerHTML = resolutionPicture(selected);
    result.textContent = resolutionNotes[selected];
  }
  if (kind === 'control') {
    picture.innerHTML = controlPicture(selected);
    result.textContent = controlCases[selected][2];
  }
}

function updateScoreExample(example) {
  const discs = Number(example.querySelector('#score-discs').value);
  const structures = Number(example.querySelector('#score-structures').value);
  example.querySelector('output[for="score-discs"]').value = discs;
  example.querySelector('output[for="score-structures"]').value = structures;
  example.querySelector('[data-picture]').innerHTML = scorePicture(discs, structures);
  example.querySelector('.example-result').textContent = scoreCaption(discs, structures);
}
