'use strict';

const main = document.querySelector('main');
const sourceDialog = document.querySelector('#source-dialog');
const pdf = 'https://bghub.org/r/skyrise.pdf';
const storageKey = 'skyrise-guide-v1';
const rulings = Object.assign({}, ...Object.values(rules.topics));

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return {
      count: Object.hasOwn(rules.variants, saved?.count) ? Number(saved.count) : 3,
      steps: saved?.steps && typeof saved.steps === 'object' ? saved.steps : {}
    };
  } catch {
    return {count: 3, steps: {}};
  }
}

const progress = readProgress();

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // The guide still keeps progress for the life of this tab.
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function route() {
  const [path, params = ''] = location.hash.slice(1).split(/\?(.*)/s);
  const [tab = '', id, step] = path.split('/');
  return {tab, id, step, query: new URLSearchParams(params).get('q') ?? ''};
}

function sourceButton(refs) {
  const pages = [...new Set(refs.map(id => rules.sources[id].page))];
  const label = pages.length === 1
    ? (pages[0] ? `Rulebook · p. ${pages[0]}` : 'Rulebook · FAQ')
    : 'Rulebook sources';
  return `<button class="source" data-source="${refs.join(' ')}">${label}</button>`;
}

function rulingLink(id, label = rulings[id][0], query = '') {
  const params = query ? `?q=${encodeURIComponent(query)}` : '';
  return `<a href="#rule/${id}${params}">${escapeHTML(label)}</a>`;
}

function links(ids, label = 'Related rules', query = '') {
  if (!ids.length) return '';
  return `<nav class="related" aria-label="${label}"><h3>${label}</h3>
    <ul>${ids.map(id => `<li>${rulingLink(id, undefined, query)}</li>`).join('')}</ul></nav>`;
}

function heading(title, description = '') {
  return `<h1 tabindex="-1">${escapeHTML(title)}</h1>${description ? `<p class="intro">${description}</p>` : ''}`;
}

function playerSetup(count, requestedStep) {
  const variant = rules.variants[count];
  const steps = rules.setup.filter(step => step.id !== 'small-key' || variant.smallKey);
  const selected = Math.max(0, steps.findIndex(step => step.id === (requestedStep || progress.steps[count])));
  const step = steps[selected];
  progress.count = count;
  progress.steps[count] = step.id;
  saveProgress();

  const stepLink = id => `#setup/${count}/${id}`;
  const countOptions = Object.keys(rules.variants).map(number => (
    `<a href="#setup/${number}" ${Number(number) === count ? 'aria-current="true"' : ''}>
      ${number}<span class="sr-only"> players</span></a>`
  )).join('');
  const groups = [...new Set(steps.map(item => item.group))].map(group => `<li>
    <h3>${group}</h3>
    <ol>${steps.map((item, index) => item.group === group
      ? `<li><a href="${stepLink(item.id)}" ${item.id === step.id ? 'aria-current="step"' : ''}>
        <span class="step-number">${index + 1}</span> ${item.title}</a></li>`
      : '').join('')}</ol>
  </li>`).join('');

  main.innerHTML = `<div class="setup-heading">${heading('Set up the city')}
    <nav class="count-picker" aria-label="Player count"><span>Players</span><div>${countOptions}</div></nav>
  </div>
  <div class="setup-layout">
    <section class="task" aria-labelledby="task-title">
      <div class="step-meta"><span>${step.group}</span><span>Step ${selected + 1} of ${steps.length}</span></div>
      <progress value="${selected + 1}" max="${steps.length}" aria-label="Setup step"></progress>
      <div class="task-body">
        <h2 id="task-title" tabindex="-1">${step.title}</h2>
        <p>${typeof step.body === 'function' ? step.body(count, variant) : step.body}</p>
        ${sourceButton(step.refs)}
      </div>
      <div class="task-actions">
        ${selected ? `<a class="control" href="${stepLink(steps[selected - 1].id)}">Back</a>` : '<span></span>'}
        <a class="control strong" href="${selected + 1 < steps.length ? stepLink(steps[selected + 1].id) : '#play'}">
          ${selected + 1 < steps.length ? 'Next step' : 'Start playing'}<span aria-hidden="true" class="arrow"></span>
        </a>
      </div>
    </section>
    <details class="overview" ${window.matchMedia('(min-width: 760px)').matches ? 'open' : ''}>
      <summary>All setup steps</summary>
      <ol class="setup-groups">${groups}</ol>
    </details>
  </div>${selected ? '<button class="text-button restart" data-restart>Restart this setup</button>' : ''}`;
}

const playPages = {
  open: ['Open the auction', 'Choose the bidder, then find a legal starting neighborhood.'],
  bid: ['Bid or pass', 'Go clockwise from the latest bidder. Skip anyone who has passed.'],
  resolve: ['Resolve the auction', 'Build the winning structure and reset the losing bids.'],
  wonders: ['Place a Wonder', 'Use your Wonder in Era 2 and resolve its card after construction.']
};

const scoringPages = {
  'era-1': ['End of Era 1', 'Score now when any player constructs their last Era 1 building.'],
  keys: ['Keys to the City', 'Award keys as players finish their final structures in Era 2.'],
  'era-2': ['End of Era 2', 'Start final scoring after everyone has constructed all their buildings and Wonders.']
};

function subnav(tab, pages, current) {
  return `<nav class="subnav" aria-label="${tab === 'play' ? 'Auction steps' : 'Scoring stages'}">
    ${Object.entries(pages).map(([id, [title]]) =>
      `<a href="#${tab}/${id}" ${id === current ? 'aria-current="page"' : ''}>${title}</a>`
    ).join('')}
  </nav>`;
}

function guideRows(rows) {
  return `<ol class="guide-rows">${rows.map(([title, body, refs, id]) => `<li>
    <div><h2>${title}</h2><p>${body}</p>
      ${id ? rulingLink(id, 'Full ruling') : ''}</div>
    ${sourceButton(refs)}
  </li>`).join('')}</ol>`;
}

function bidExample() {
  return `<section class="example" aria-labelledby="example-title">
    <h2 id="example-title">Try an outbid</h2>
    <p>The latest bid is 26 in A. Pick an available bid and a neighborhood.</p>
    <fieldset class="bid-values">
      <legend>Available bid</legend>
      <button class="control" data-amount="34" aria-pressed="true">34</button>
      <button class="control" data-amount="19" aria-pressed="false">19</button>
    </fieldset>
    <div class="example-map" role="group" aria-label="Example neighborhoods">
      <div class="site latest"><strong>A</strong><span>Bid 26</span></div>
      <button class="site edge" data-target="edge" aria-pressed="false"><strong>B</strong><span>Edge</span></button>
      <button class="site corner" data-target="corner" aria-pressed="false"><strong>C</strong><span>Corner</span></button>
      <div class="bridge-line" aria-hidden="true"></div>
      <button class="site bridge" data-target="bridge" aria-pressed="false"><strong>D</strong><span>Bridge</span></button>
      <button class="site occupied" data-target="occupied" aria-pressed="false"><strong>E</strong><span>Occupied</span></button>
    </div>
    <p class="example-result" role="status">Choose B, C, D or E to check the bid.</p>
    ${sourceButton(['areas', 'bidding'])}
  </section>`;
}

function play(requested) {
  const id = Object.hasOwn(playPages, requested) ? requested : 'open';
  const pages = {
    open: [
      ['Find the starting bidder', 'The previous winner opens. Use the randomly chosen player at the start of Era 1 and the lowest Wonder initiative at the start of Era 2 or after an Era 2 player finishes.', ['starter', 'wonders'], 'start-bidder'],
      ['Place a bid number-side up', 'Use any available building. Place it in an unoccupied Central Island neighborhood or one adjacent to any constructed structure on any island.', ['opening', 'areas'], 'opening-bid']
    ],
    bid: [
      ['Outbid', 'Place a strictly higher number in an unoccupied neighborhood adjacent to the latest bid. Keep all earlier bids on the board.', ['bidding', 'areas'], 'outbid'],
      ['Pass', 'Sit out the rest of this auction. If no one outbids you and play comes back to you as the highest bidder, the auction ends.', ['bidding', 'resolve'], 'pass'],
      ['Or place a Wonder in Era 2', 'Place it in an unoccupied neighborhood next to the latest bid. Usually this ends the auction. The Hammer can outbid a Wonder.', ['bidding', 'resolve', 'wonderFaq'], 'wonder-placement']
    ],
    resolve: [
      ['Identify the winner', 'The latest bid wins when all other players have passed, no adjacent neighborhood is unoccupied, or a Wonder is placed that cannot be outbid.', ['resolve', 'wonderFaq'], 'resolve-auction'],
      ['Construct the winner and clear the board', 'Turn the winning building number-side down. Leave a winning Wonder as placed. Return all unsuccessful bids to their owners.', ['resolve']],
      ['Collect the disc', 'Take the disc from the winning neighborhood if present. If you collect a Wild Disc, choose its color now.', ['disc', 'wild', 'resolve'], 'collect'],
      ['Apply the Wonder effect and check the Era', 'Resolve the winning Wonder card, if any. When someone builds their last Era 1 building, score Era 1. In Era 2, check if that player earns a key or if everyone is finished. Otherwise, start another auction.', ['resolve', 'eraOne', 'keys', 'eraTwo']]
    ],
    wonders: [
      ['Place the Wonder', 'During bidding, use an unoccupied neighborhood next to the latest bid. A Wonder can open only as your last remaining structure. The Capital Building has a special opening location.', ['wonders', 'opening', 'bidding', 'wonderFaq'], 'wonder-placement'],
      ['Check whether The Hammer can respond', 'If an eligible player can outbid your Wonder with The Hammer, play continues.', ['resolve', 'wonderFaq'], 'hammer'],
      ['Resolve the card after construction', 'Return losing bids and collect your disc before applying the effect. The Hammer and Atelier also have ongoing rules.', ['resolve', 'wonderFaq'], 'wonder-effects']
    ]
  };
  const next = {
    open: ['#play/bid', 'Bid or pass'],
    bid: ['#play/resolve', 'Resolve the auction'],
    resolve: ['#scoring', 'Check scoring triggers'],
    wonders: ['#reference?q=wonder', 'Find a Wonder ruling']
  }[id];
  main.innerHTML = `${heading(...playPages[id])}${subnav('play', playPages, id)}
    ${guideRows(pages[id])}${id === 'bid' ? bidExample() : ''}
    ${links(id === 'resolve' ? ['era-transition', 'keys-to-the-city', 'commissions'] : ['adjacency', 'initiative'])}
    <p class="next-section"><a class="control strong" href="${next[0]}">${next[1]}<span class="arrow" aria-hidden="true"></span></a></p>`;
}

function scoring(requested) {
  const id = Object.hasOwn(scoringPages, requested) ? requested : 'era-1';
  const control = ['Score Island Control', 'Check each island, including the Central Island. Compare tall, then medium, then short building counts. All players still tied for control receive 5 Prestige each.', ['island'], 'island-control'];
  const panorama = ['Score both Panoramas', 'Use the two face-up cards and score each qualifying instance. One structure can qualify more than once. Chains scores at most once per player per island.', ['eraOne', 'panoramaFaq'], 'panoramas'];
  const pages = {
    'era-1': [
      control,
      panorama,
      ['Choose and reveal Wonders', 'Choose 1 Wonder Card per player (2 each with 2 players) and reveal them simultaneously. With 2 players, use the spare color’s Scoring Disc to mark which card belongs to that second Wonder. Return the unchosen cards.', ['eraOne'], 'era-transition'],
      ['Unlock Era 2 structures', 'Add the 5 dotted buildings and the chosen Wonder figure(s) to each player’s available pieces. Keep any unbuilt Era 1 bids. Lowest initiative opens the next auction.', ['eraOne', 'wonders'], 'initiative']
    ],
    keys: [
      ['Give the first finisher the Large Key', 'Place it on their visionary illustration. It is worth 10 Prestige at the end of the game.', ['keys']],
      ['Give the second finisher the Small Key in a 3–4-player game', 'Place it on their visionary illustration. It is worth 4 Prestige at the end of the game.', ['keys']],
      ['Pick the next bidder or score the Era', 'After each player finishes, the lowest-initiative player still in play opens the next auction. When nobody has any structures left, score Era 2.', ['keys', 'eraTwo'], 'initiative']
    ],
    'era-2': [
      ['Score Island Control again', 'Use the tall, medium, then short comparison on each island. Atelier counts as a tall building.', ['eraTwo', 'island', 'wonderFaq'], 'island-control'],
      ['Score Panoramas again', 'Wonders now on the board count toward the objectives. Score all qualifying instances under the same rules as in Era 1.', ['eraTwo', 'panoramaFaq'], 'panoramas'],
      ['Reveal Secret Objectives', 'Score the amount on your card if you fulfilled its requirement.', ['eraTwo', 'objectives'], 'secret-objectives'],
      ['Score discs, tiles, and keys', 'Reveal patron values and score each Patron Disc. Add 10 per excess Neighborhood or Wild Disc, 10 for the Large Key and 4 for the Small Key. For each of your Commissions Discs, gain 1 per item on your visionary illustration, including the Commissions Discs.', ['discsScore', 'commissions'], 'token-scoring'],
      ['Score your structures by neighborhood', 'For each color, remove your structures in that color of neighborhood and score each at the value indicated by the last filled slot in the corresponding row. With no discs of the color, each structure still scores 2.', ['structures', 'neighborhood'], 'structure-scoring'],
      ['Find the winner', 'Most total Prestige wins. If tied, the tied player who constructed their last structure earliest wins.', ['end'], 'winner']
    ]
  };
  main.innerHTML = `${heading(...scoringPages[id])}${subnav('scoring', scoringPages, id)}
    ${guideRows(pages[id])}
    ${id === 'era-2' ? `<section class="example"><h2>Scoring artists’ neighborhoods</h2>
      <p>Three collected white discs give each structure on white a value of 6. If you have 4 structures on white, score 24 Prestige for them.</p>
      <table class="score-table"><caption>Prestige per structure</caption><thead><tr>
        <th scope="col">Discs in row</th><th scope="col">0</th><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4</th>
      </tr></thead><tbody><tr><th scope="row">Prestige</th><td>2</td><td>3</td><td>4</td><td>6</td><td>4</td></tr></tbody></table>
      ${sourceButton(['neighborhood', 'structures'])}</section>` : ''}
    <p class="next-section"><a class="control strong" href="${id === 'era-1' ? '#play' : id === 'keys' ? '#scoring/era-2' : '#reference'}">
      ${id === 'era-1' ? 'Start the next auction' : id === 'keys' ? 'Go to final scoring' : 'Look up a rule'}<span class="arrow" aria-hidden="true"></span></a></p>`;
}

function searchText(value) {
  return value.normalize('NFKD').replace(/\p{M}/gu, '').replace(/['’]/g, '').toLowerCase();
}

function searchResults(query) {
  const tokens = searchText(query).trim().split(/\s+/).filter(Boolean);
  return Object.entries(rules.topics).map(([group, entries]) => {
    const matches = Object.entries(entries).filter(([, [title, body, , , keywords = '']]) => {
      const field = searchText([group, title, ...body, keywords].join(' '));
      return tokens.every(token => field.includes(token));
    });
    if (!matches.length) return '';
    return `<section class="reference-group"><h2>${group}</h2>
      <ul>${matches.map(([id, [title]]) => `<li>${rulingLink(id, title, query)}</li>`).join('')}</ul>
    </section>`;
  }).join('') || '<p class="empty">No matching rules. Try a piece, card name, or action such as “bridge”.</p>';
}

function reference(query) {
  main.innerHTML = `${heading('Rules reference')}
    <label class="search-label" for="rule-search">Search the rules</label>
    <div class="search-bar">
      <input id="rule-search" type="search" value="${escapeHTML(query)}" placeholder="Try “bridge” or “patron”" autocomplete="off">
    </div>
    <div class="reference-results" aria-live="polite">${searchResults(query)}</div>`;
}

function showRuling(id, query) {
  if (!Object.hasOwn(rulings, id)) {
    main.innerHTML = `${heading('Rule unavailable', 'This link does not match a ruling.')}<p><a href="#reference">Browse the rules</a></p>`;
    return;
  }
  const [title, body, refs, related] = rulings[id];
  const search = query ? `?q=${encodeURIComponent(query)}` : '';
  main.innerHTML = `<p class="back-link"><a href="#reference${search}">Back to ${query ? 'search results' : 'reference'}</a></p>
    ${heading(title)}
    <div class="ruling-body">${body.map(paragraph => `<p>${paragraph}</p>`).join('')}${sourceButton(refs)}</div>
    ${links(related, 'Related rules', query)}
    ${id === 'adjacency' || id === 'outbid' ? '<p><a href="#play/bid">Try the bidding example</a></p>' : ''}`;
}

function render(focus = false) {
  const {tab, id, step, query} = route();
  const active = ['play', 'scoring', 'reference', 'rule'].includes(tab) ? tab : 'setup';
  document.querySelectorAll('[data-tab]').forEach(link => {
    if (link.dataset.tab === (active === 'rule' ? 'reference' : active)) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (active === 'setup') playerSetup(Object.hasOwn(rules.variants, id) ? Number(id) : progress.count, step);
  if (active === 'play') play(id);
  if (active === 'scoring') scoring(id);
  if (active === 'reference') reference(query);
  if (active === 'rule') showRuling(id, query);
  if (focus) {
    const target = active === 'setup' && step ? main.querySelector('#task-title') : main.querySelector('h1');
    target.focus({preventScroll: true});
    window.scrollTo(0, Math.max(0, main.offsetTop - document.querySelector('.nav-band').offsetHeight));
  }
}

function openSources(button) {
  const entries = button.dataset.source.split(' ').map(key => rules.sources[key]);
  document.querySelector('#source-links').innerHTML = `<ul class="source-list">${entries.map(entry =>
    `<li><a href="${pdf}#page=${entry.pdf}" target="_blank" rel="noopener noreferrer">
      ${escapeHTML(entry.section)}${entry.page ? ` · p. ${entry.page}` : ''}</a></li>`
  ).join('')}</ul>`;
  sourceDialog.showModal();
}

function updateBidExample(button) {
  const example = button.closest('.example');
  const group = button.hasAttribute('data-amount') ? '[data-amount]' : '[data-target]';
  example.querySelectorAll(group).forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
  const amount = Number(example.querySelector('[data-amount][aria-pressed="true"]').dataset.amount);
  const target = example.querySelector('[data-target][aria-pressed="true"]');
  if (!target) return;

  const results = {
    edge: 'B shares an edge with A and is unoccupied.',
    bridge: 'The bridge makes D adjacent to A, and D is unoccupied.',
    corner: 'C only touches A at a corner.',
    occupied: 'E shares an edge with A but already contains a structure.'
  };
  const site = target.dataset.target;
  const reasons = [results[site]];
  const legal = amount > 26 && (site === 'edge' || site === 'bridge');
  if (amount <= 26) reasons.push(`${amount} must be higher than 26 to outbid.`);
  example.querySelector('.example-result').textContent = `${legal ? 'Allowed.' : 'Blocked.'} ${reasons.join(' ')}`;
}

main.addEventListener('click', event => {
  const source = event.target.closest('[data-source]');
  if (source) openSources(source);
  const bid = event.target.closest('[data-amount], [data-target]');
  if (bid) updateBidExample(bid);
  if (event.target.closest('[data-restart]')) {
    progress.steps[progress.count] = rules.setup[0].id;
    const restart = `#setup/${progress.count}/${rules.setup[0].id}`;
    if (location.hash === restart) render(true);
    else location.hash = restart;
  }
});

document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});

main.addEventListener('input', event => {
  if (event.target.id !== 'rule-search') return;
  const query = event.target.value;
  history.replaceState(null, '', query ? `#reference?q=${encodeURIComponent(query)}` : '#reference');
  main.querySelector('.reference-results').innerHTML = searchResults(query);
});

window.addEventListener('hashchange', () => render(true));
render();

if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  navigator.serviceWorker.register('./offline.js').catch(() => {
    // A connected visit remains usable without the offline cache.
  });
}
