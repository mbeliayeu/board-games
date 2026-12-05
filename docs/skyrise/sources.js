'use strict';

const rulebookPDF = 'skyrise-rulebook-v1.7.pdf';
const rulebookPages = [
  null,
  ['Cover', ['1']],
  ['Introduction', ['2-left', '2-right']],
  ['Setup', ['3']],
  ['Gameplay concepts', ['4-left', '4-right']],
  ['Playing the game and scoring', ['5-left', '5-right']],
  ['Designer biographies', ['6-left', '6-right']],
  ['Wonder & Panorama F.A.Q.', ['7']]
];

// Bounds are left, top, right, bottom in thousandths of the original PDF page.
function passage(pdf, page, section, ...crops) {
  return {pdf, page, section, crops};
}

const sources = {
  components: passage(2, '3', 'Components', [642, 95, 979, 943]),
  setupLayout: passage(3, '4–5', 'Shared setup illustration', [324, 45, 668, 815]),
  board: passage(3, '4', 'Game setup · 1', [20, 219, 126, 279]),
  outer: passage(3, '4', 'Game setup · 2', [20, 280, 126, 350]),
  central: passage(3, '4', 'Game setup · 3', [20, 352, 126, 408]),
  'remove-discs': passage(3, '4', 'Game setup · 4', [20, 408, 126, 743]),
  bag: passage(3, '4', 'Game setup · 5', [20, 746, 126, 805]),
  'deal-discs': passage(3, '4', 'Game setup · 6', [138, 220, 244, 345]),
  'deal-wonders': passage(3, '4', 'Game setup · 7', [138, 362, 244, 447]),
  'deal-objectives': passage(3, '4', 'Game setup · 8', [138, 448, 244, 515]),
  'island-card': passage(3, '4', 'Game setup · 9', [138, 518, 244, 551]),
  panoramas: passage(3, '4', 'Game setup · 10', [138, 552, 244, 621]),
  tiles: passage(3, '4', 'Game setup · 11', [138, 622, 244, 693]),
  'large-key': passage(3, '4', 'Game setup · 12–13', [138, 695, 244, 785]),
  'small-key': passage(3, '4', 'Game setup · 13', [138, 727, 244, 785]),
  'player-board': passage(3, '5', 'Player setup · 14', [754, 199, 857, 242]),
  'scoring-disc': passage(3, '5', 'Player setup · 15', [754, 244, 857, 288]),
  pieces: passage(3, '5', 'Player setup · 16', [754, 290, 857, 436]),
  reserve: passage(3, '5', 'Player setup · 17', [872, 183, 980, 360]),
  bids: passage(3, '5', 'Player setup · 18', [873, 363, 976, 420]),
  'private-cards': passage(3, '5', 'Player setup · 19', [873, 420, 971, 523]),
  first: passage(3, '5', 'Start player', [754, 818, 974, 876]),
  eras: passage(4, '6', 'Era 1 & Era 2', [20, 195, 125, 395]),
  buildings: passage(4, '6', 'Buildings & bids', [137, 86, 243, 380]),
  areas: passage(4, '6', 'Neighborhoods', [374, 84, 480, 546], [374, 550, 478, 942]),
  adjacency: passage(4, '6', 'Adjacent and unoccupied neighborhoods', [374, 550, 478, 942]),
  wonders: passage(4, '6', 'Wonders', [255, 86, 363, 343]),
  initiative: passage(4, '6', 'Wonder Cards · initiative and effects', [255, 711, 362, 966]),
  disc: passage(4, '7', 'Collecting discs', [637, 86, 740, 186]),
  neighborhood: passage(4, '7', 'Neighborhood Discs & Shoot the Moon', [637, 190, 748, 925]),
  wild: passage(4, '7', 'Wild Discs', [873, 85, 981, 226]),
  patron: passage(4, '7', 'Patron Discs and patron values', [754, 86, 866, 544], [754, 549, 866, 957]),
  commissions: passage(4, '7', 'Commissions Discs', [873, 227, 980, 418]),
  objectives: passage(4, '7', 'Secret Objectives', [519, 86, 632, 499]),
  panorama: passage(4, '7', 'Panorama Cards', [519, 506, 632, 938]),
  starter: passage(5, '8', 'Determine start bidder', [19, 269, 166, 451]),
  opening: passage(5, '8', 'Place starting bid', [176, 92, 323, 260]),
  bidding: passage(5, '8', 'Continue bidding', [176, 265, 323, 434]),
  auction: passage(5, '8', 'Auction · returning to the highest bidder', [19, 85, 166, 245]),
  resolve: passage(5, '8', 'End the auction', [333, 93, 482, 433]),
  island: passage(5, '9', 'Score Island Control', [519, 163, 628, 399]),
  islandExample: passage(5, '9', 'Island Control examples', [519, 402, 629, 929]),
  eraOne: passage(5, '9', 'End of Era 1 · trigger', [519, 85, 622, 161]),
  eraOnePanoramas: passage(5, '9', 'Era 1 · score Panorama Cards', [637, 89, 748, 230]),
  eraTwoWonders: passage(5, '9', 'Choose Wonder Cards and unlock Era 2 structures', [637, 534, 751, 875]),
  keys: passage(5, '9', 'Era 2 · final structure and Keys to the City', [755, 84, 863, 366]),
  eraTwo: passage(5, '9', 'End of Era 2', [755, 369, 865, 733]),
  discsScore: passage(5, '9', 'Score discs, tiles, and keys', [755, 736, 865, 913], [873, 86, 979, 219]),
  structures: passage(5, '9', 'Score structures', [873, 221, 980, 751]),
  end: passage(5, '9', 'Game end', [873, 757, 979, 882]),
  wonderFaq: passage(7, null, 'General Wonder FAQ', [40, 85, 247, 246]),
  panoramaFaq: passage(7, null, 'Panorama Cards FAQ', [512, 88, 974, 311])
};

const wonderFaqBounds = {
  hammer: [40, 267, 248, 424],
  'capital-building': [40, 423, 248, 503],
  palace: [40, 503, 248, 544],
  atlantis: [40, 544, 248, 624],
  zeppelinstone: [40, 624, 248, 703],
  'lynchs-image': [40, 703, 248, 731],
  opportunity: [40, 731, 248, 785],
  'kahns-ambition': [40, 785, 248, 852],
  'jacobs-gardens': [40, 852, 248, 909],
  intelligentsium: [277, 89, 486, 221],
  olmsted: [277, 220, 486, 286],
  'munchs-haven': [277, 286, 486, 340],
  'sullivans-reach': [277, 340, 486, 407],
  atelier: [277, 407, 486, 487],
  shard: [277, 487, 486, 553],
  'la-boca': [277, 553, 486, 620],
  'le-baron': [277, 620, 486, 661],
  vault: [277, 661, 486, 754],
  summit: [277, 754, 486, 820],
  'niemeyers-legacy': [277, 820, 486, 929]
};
