'use strict';

const rules = (() => {
  const sources = {
    components: {page: '3', pdf: 2, section: 'Components'},
    setup: {page: '4', pdf: 3, section: 'Game Setup'},
    players: {page: '5', pdf: 3, section: 'Player Setup'},
    first: {page: '5', pdf: 3, section: 'Start Player'},
    eras: {page: '6', pdf: 4, section: 'Era 1 & Era 2'},
    buildings: {page: '6', pdf: 4, section: 'Buildings & Bids'},
    areas: {page: '6', pdf: 4, section: 'Neighborhoods'},
    wonders: {page: '6', pdf: 4, section: 'Wonders & Wonder Cards'},
    disc: {page: '7', pdf: 4, section: 'Collecting Discs'},
    neighborhood: {page: '7', pdf: 4, section: 'Neighborhood Discs & Shoot the Moon'},
    wild: {page: '7', pdf: 4, section: 'Wild Discs'},
    patron: {page: '7', pdf: 4, section: 'Patron Discs & Patron Values'},
    commissions: {page: '7', pdf: 4, section: 'Commissions Discs'},
    objectives: {page: '7', pdf: 4, section: 'Secret Objectives'},
    panorama: {page: '7', pdf: 4, section: 'Panorama Cards'},
    starter: {page: '8', pdf: 5, section: 'Determine Start Bidder'},
    opening: {page: '8', pdf: 5, section: 'Place Starting Bid'},
    bidding: {page: '8', pdf: 5, section: 'Continue Bidding'},
    resolve: {page: '8', pdf: 5, section: 'End the Auction'},
    island: {page: '9', pdf: 5, section: 'Score Island Control'},
    eraOne: {page: '9', pdf: 5, section: 'End of Era 1'},
    keys: {page: '9', pdf: 5, section: 'Era 2: Final Structure'},
    eraTwo: {page: '9', pdf: 5, section: 'End of Era 2'},
    discsScore: {page: '9', pdf: 5, section: 'Score Discs & Tiles'},
    structures: {page: '9', pdf: 5, section: 'Score Structures'},
    end: {page: '9', pdf: 5, section: 'Game End'},
    wonderFaq: {page: null, pdf: 7, section: 'Wonder & Panorama F.A.Q. — Wonder Cards'},
    panoramaFaq: {page: null, pdf: 7, section: 'Wonder & Panorama F.A.Q. — Panorama Cards'}
  };

  const variants = {
    2: {bag: 32, hand: 5, wonders: 2, smallKey: false, removed: 'Return 2 of each Patron letter (8 total) and 5 of each Neighborhood color (20 total) to the box.'},
    3: {bag: 46, hand: 3, wonders: 1, smallKey: true, removed: 'Return 1 Wild Disc, 1 Commissions Disc, and 3 of each Neighborhood color (12 Neighborhood Discs total) to the box.'},
    4: {bag: 60, hand: 3, wonders: 1, smallKey: true, removed: 'Keep all 60 discs for the Draw Bag.'}
  };

  const setup = [
    ['board', 'Place the Game Board', 'Put the Game Board in the middle of the table, with its Prestige track around the outside.'],
    ['outer', 'Lay out the Outer Islands', count => `Select ${count} Outer Islands at random and arrange them around the Game Board. Return any unused Outer Islands to the box.`],
    ['central', 'Add the Central Island', 'Place it in the middle and slot its bridges into the matching spaces on the Outer Islands.'],
    ['remove-discs', 'Set aside discs', (count, variant) => variant.removed, ['setup', 'components']],
    ['bag', 'Fill the Draw Bag', (count, variant) => `Mix the remaining ${variant.bag} Neighborhood, Patron, Commissions, and Wild Discs in the Draw Bag.`],
    ['deal-discs', 'Fill the neighborhoods', 'Draw and place 1 random disc on every colored neighborhood on every island. Work around each island in order so you can see which spaces are still empty.'],
    ['deal-wonders', 'Deal Wonder Cards', (count, variant) => `Shuffle all 20 Wonder Cards. Deal ${variant.hand} face-down to each player and return the remaining ${20 - count * variant.hand} cards to the box unseen.`],
    ['deal-objectives', 'Deal Secret Objectives', 'Shuffle the 4 Secret Objective Cards and deal 1 face-down to each player. Return any undealt cards to the box unseen.'],
    ['island-card', 'Set out the Island Control Card', 'Place it face-up where everyone can see it.'],
    ['panoramas', 'Reveal 2 Panorama Cards', 'Shuffle the 5 Panorama Cards. Put 2 face-up beside the Island Control Card and return the other 3 to the box.'],
    ['tiles', 'Hide the patron values', 'Shuffle the 4 Patron Value Tiles and put one face-down on each matching board slot A, B, C, and D.'],
    ['large-key', 'Set out the Large Key', (count, variant) => variant.smallKey ? 'Place the Large Key to the City near the Game Board.' : 'Place the Large Key to the City near the Game Board. Leave the Small Key in the box.'],
    ['small-key', 'Set out the Small Key', 'Place the Small Key to the City near the Game Board, beside the Large Key.'],
    ['player-board', 'Choose your visionary', 'Take a Player Board and place it in front of you with your chosen visionary face-up.', ['players']],
    ['scoring-disc', 'Start at 0 Prestige', 'Put the Scoring Disc matching your Player Board on the 0 space of the Prestige track.', ['players']],
    ['pieces', 'Take your structures', (count, variant) => variant.wonders === 2 ? 'Take 12 Buildings (4 short, 5 medium, 3 tall) and the Wonder in your color. Also take a Wonder in an unused color and its matching Scoring Disc. Keep that disc for marking the second Wonder Card in Era 2.' : 'Take the 12 Buildings (4 short, 5 medium, 3 tall) and the Wonder in your color.', ['players', 'components']],
    ['reserve', 'Set aside Era 2 structures', (count, variant) => `Check the undersides of your buildings. Lay the 5 buildings with a dot below the number and your ${variant.wonders === 2 ? '2 Wonders' : 'Wonder'} on the left of your Player Board. These unlock in Era 2.`, ['players', 'eraOne']],
    ['bids', 'Line up your Era 1 bids', 'Put the 7 buildings without a dot on the right of your Player Board. Keep their numbers face-up and in ascending order.', ['players', 'eraOne']],
    ['private-cards', 'Look at your private cards', 'You may privately read your Secret Objective and Wonder Cards. On a first game, you can leave your Wonder Cards for later.', ['players']],
    ['start-player', 'Choose the first bidder at random', 'That player opens the first auction of Era 1.', ['first', 'starter']]
  ].map(([id, title, body, refs = ['setup']], index) => ({
    id, title, body, refs, group: index < 6 ? 'City and discs' : index < 13 ? 'Cards and keys' : 'Players'
  }));

  const topics = {
    'During an auction': {
      'start-bidder': ['Who opens the next auction?', [
        'The most recent auction winner normally opens. For the first auction of Era 1, use the player chosen at random during setup.',
        'At the start of Era 2, or after a player builds their final structure in Era 2, the player still in play with the lowest Wonder initiative opens.'
      ], ['starter', 'wonders'], ['initiative', 'opening-bid'], 'first turn lead next'],
      'opening-bid': ['Where can the starting bid go?', [
        'Choose an available building and put it number-side up in an unoccupied neighborhood on the Central Island or adjacent to any already constructed structure. That structure can belong to any player.',
        'To open with a Wonder, it must be your last structure. The Capital Building FAQ gives it a special opening location.'
      ], ['opening', 'areas', 'wonderFaq'], ['adjacency', 'capital-building'], 'first bid place starting edge'],
      'outbid': ['Can I outbid?', [
        'Play clockwise. Place an available higher-numbered bid in an unoccupied neighborhood adjacent to the latest bid. Earlier bids stay on the board until the auction ends.',
        'If your own bid is still highest when play reaches you again, the auction ends. In Era 2, a Wonder may be played in an unoccupied neighborhood next to the latest bid instead of placing a numbered bid.'
      ], ['bidding', 'resolve'], ['adjacency', 'pass', 'wonder-placement'], 'raise higher lower bid'],
      'adjacency': ['What counts as adjacent or unoccupied?', [
        'Neighborhoods are adjacent if they share an edge or a bridge connects them. A shared corner or blimp does not make them adjacent.',
        'A neighborhood is unoccupied when it contains neither a bid nor a constructed structure. It can contain a disc or be empty.'
      ], ['areas', 'wonderFaq'], ['opening-bid', 'outbid', 'vault'], 'diagonal bridge occupied legal placement neighborhood neighbourhood empty'],
      'pass': ['What happens if I pass?', [
        'Say “pass” and sit out the rest of this auction. Your earlier bids stay where they are and can still block placement until the auction resolves. You can bid again in the next auction.'
      ], ['bidding', 'resolve'], ['outbid', 'resolve-auction'], 'skip drop out rejoin'],
      'resolve-auction': ['When does the auction end?', [
        'Resolve the auction when everyone except the latest bidder has passed, when no unoccupied neighborhood is adjacent to the latest bid, or when a Wonder is placed and cannot be outbid. The Hammer can outbid another Wonder.',
        'Flip the winning building so its number faces down. A Wonder stays as placed. Return every losing bid to its owner, take the disc from the winning neighborhood if present, then apply the winning Wonder’s effect. Check whether an Era has ended before starting again.'
      ], ['resolve', 'wonderFaq', 'eras'], ['hammer', 'collect', 'era-transition'], 'win flip collect resolve end settle'],
      'structures': ['Buildings, bids, and structures', [
        'A numbered building is a bid until it wins and flips. Keep available bids visible and sorted by number. A constructed building’s height (short, medium, or tall) matters for Island Control, and its bid value no longer applies.',
        'Buildings and Wonders are both structures after construction. A Wonder usually has no height. Atelier counts as tall.'
      ], ['buildings', 'wonders', 'wonderFaq'], ['island-control', 'atelier'], 'height sizes piece'],
      'wonder-placement': ['When can I place a Wonder?', [
        'Wonders become available in Era 2. On your turn during an auction, you may place a Wonder in an unoccupied neighborhood adjacent to the latest bid. A Wonder generally ends the auction when placed. Check The Hammer for the exception.',
        'A Wonder can open an auction only as your last remaining structure. Check The Capital Building for its opening location exception. Apply the card’s effect after clearing unsuccessful bids and collecting any disc from its neighborhood.'
      ], ['wonders', 'opening', 'bidding', 'resolve', 'wonderFaq'], ['hammer', 'capital-building', 'opportunity'], 'play wonder opening first bid'],
      'initiative': ['How does Wonder initiative work?', [
        'The lowest initiative among eligible players opens Era 2 and opens the auction after someone constructs their last Era 2 structure.',
        'With 2 players, add the two initiative values on each player’s chosen Wonder Cards. On tied totals, the lowest individual card value wins. For example, 3 + 15 opens ahead of 7 + 11.'
      ], ['wonders', 'starter', 'eraOne', 'keys'], ['start-bidder', 'era-transition'], 'two player 2 players sum tie lower']
    },
    'Discs and pieces': {
      collect: ['When do I collect a disc?', [
        'Take the disc, if there is one, from the neighborhood where you just constructed your winning building or Wonder. Leave discs on all other neighborhoods unless a Wonder effect says otherwise.',
        'Collect the disc before applying your Wonder’s effect. A vacant neighborhood left without a disc by The Vault is still a legal place to bid.'
      ], ['disc', 'resolve', 'wonderFaq'], ['neighborhood-discs', 'wild-discs', 'patron-discs', 'commissions', 'vault'], 'take token rewards disc'],
      'neighborhood-discs': ['Where do Neighborhood Discs go?', [
        'Put the disc in the leftmost open slot of its color row. Yellow is philosophers, green is naturalists, white is artists, and brown is inventors.',
        'The row values with 0, 1, 2, 3, or 4 collected discs are 2, 3, 4, 6, and 4 Prestige per structure of that color. Put the fifth and every later disc of the same color on your visionary illustration for 10 Prestige each at game end.'
      ], ['areas', 'neighborhood', 'structures', 'discsScore'], ['wild-discs', 'structure-scoring'], 'shoot the moon overflow excess faction colour neighborhood disc'],
      'wild-discs': ['When do I choose a color for a Wild Disc?', [
        'Choose one of the four Neighborhood colors immediately when you collect it. Put the Wild Disc into that row’s first open slot, or onto your visionary illustration as a 10-Prestige excess disc if that row is full.',
        'Its assigned color stays fixed. It counts as that color for Jacobs’ Gardens.'
      ], ['wild', 'neighborhood', 'wonderFaq'], ['neighborhood-discs', 'jacobs-gardens'], 'wild token colour overflow shoot moon'],
      'patron-discs': ['Can I peek at a Patron Value Tile?', [
        'Put Patron Discs on your visionary illustration. Any time during the game, you may secretly check the underside of a Patron Value Tile for a letter you have collected. Keep the tile face-down until final scoring.',
        'Each disc of that letter is worth the same revealed value. The four tiles show 3, 4, 5 and 8 Prestige.'
      ], ['patron', 'discsScore'], ['token-scoring'], 'hidden peek patron A B C D value tile reveal'],
      commissions: ['What do Commissions Discs count?', [
        'Put them on your visionary illustration. At final scoring, each Commissions Disc scores 1 Prestige per item on that illustration, including itself and any other Commissions Disc.',
        'Count Patron Discs, excess Neighborhood and Wild Discs, Keys to the City, and all Commissions Discs. Multiply the number of these items by the number of Commissions Discs you hold.'
      ], ['commissions', 'discsScore'], ['token-scoring', 'keys-to-the-city'], 'commission gold multiplier token bonus'],
      components: ['What comes in the box?', [
        'The table shares 1 Game Board, 1 Central Island, and 4 Outer Islands. Each of the 4 colors has a Player Board, a Scoring Disc, a Wonder, 4 short Buildings, 5 medium Buildings, and 3 tall Buildings.',
        'The box contains 40 Neighborhood Discs (10 per color), 16 Patron Discs (4 per letter), 2 Wild Discs, 2 Commissions Discs, 4 Patron Value Tiles, a Large Key, a Small Key, and one Draw Bag.',
        'There are 20 Wonder Cards, 4 Secret Objective Cards, 5 Panorama Cards, 1 Island Control Card, and 1 Reference Card.'
      ], ['components'], [], 'inventory pieces components contents minis']
    },
    'Eras and scoring': {
      'era-transition': ['When does Era 1 end?', [
        'As soon as any player constructs their last Era 1 building, score Island Control and the two Panoramas. Everyone keeps their remaining Era 1 bids.',
        'In a 3–4-player game, each player chooses 1 Wonder Card. In a 2-player game, choose 2. Reveal your choices simultaneously, mark the card for the extra Wonder with its matching Scoring Disc, and return unchosen cards to the box.',
        'Add the 5 dotted buildings and the corresponding Wonder figure(s) to each player’s available pieces. Sort numbered bids in ascending order. Lowest initiative opens Era 2.'
      ], ['eras', 'eraOne', 'wonders'], ['initiative', 'island-control', 'panoramas'], 'era 1 era 2 transition unlock reveal choose'],
      'island-control': ['Who controls an island?', [
        'Score each island separately, including the Central Island. Compare players’ counts of tall buildings first. Among tied players, compare medium counts, then short counts. A tie at zero tall buildings still goes to the medium comparison.',
        'Each player tied after all comparisons scores the full 5 Prestige. In Era 2, count Atelier as tall. Other Wonders have no height.'
      ], ['island', 'eraTwo', 'wonderFaq'], ['atelier', 'panoramas', 'summit'], 'island majority heights tie 5 empty'],
      panoramas: ['Can I score a Panorama more than once?', [
        'At each Era end, score the amount on each face-up Panorama Card for every qualifying instance. A structure can qualify for both cards and for several instances of one card. For example, a neighborhood at two different bridges can qualify twice for the Bridges Panorama.',
        'For Chains, the 3 adjacent structures must be on the same island. Each player can score Chains at most once per island. Wonders qualify for Panoramas in Era 2.'
      ], ['panorama', 'eraOne', 'eraTwo', 'panoramaFaq'], ['adjacency', 'intelligentsium'], 'lake blimp windmill bridge chains objectives repeated'],
      'keys-to-the-city': ['Who gets the Keys to the City?', [
        'The first player to finish all their structures in Era 2 takes the Large Key (10 Prestige) and puts it on their visionary illustration.',
        'With 3 or 4 players, the second finisher takes the Small Key (4 Prestige). Each time a player finishes, the lowest-initiative player still in play opens the next auction. When everyone finishes, score Era 2.'
      ], ['keys', 'discsScore'], ['initiative', 'winner', 'commissions'], 'large small key finished end'],
      'secret-objectives': ['When do I score my Secret Objective?', [
        'Reveal Secret Objectives during final scoring. If you met the requirement on your card, gain its printed Prestige. Kahn’s Ambition can reveal your card early. It still scores here.'
      ], ['objectives', 'eraTwo', 'wonderFaq'], ['kahns-ambition', 'winner'], 'hidden objective points'],
      'token-scoring': ['How do I score discs, tiles, and keys?', [
        'Reveal the four Patron Value Tiles and score each Patron Disc at the value for its letter. Score 10 for each excess Neighborhood or Wild Disc on your visionary illustration.',
        'Score 10 for the Large Key and 4 for the Small Key. Then score 1 per visionary item for each Commissions Disc, including the Commissions Discs themselves.'
      ], ['discsScore', 'commissions'], ['commissions', 'patron-discs', 'keys-to-the-city'], 'points total token multiply'],
      'structure-scoring': ['How much Prestige is each structure worth?', [
        'Score Island Control, Panoramas, and Secret Objectives before removing structures from the board. Then group your buildings and Wonders by the colors of the neighborhoods they occupy, across all islands.',
        'For each structure, score the value above the last occupied slot in its matching row. With 0, 1, 2, 3, or 4 discs in that row, score 2, 3, 4, 6, or 4 Prestige per structure, respectively. Score overflow discs separately.'
      ], ['neighborhood', 'structures'], ['neighborhood-discs', 'wild-discs'], 'building scoring color colour track'],
      winner: ['When does the game end, and who wins?', [
        'Era 2 ends after everyone constructs their last building or Wonder. Add the final Prestige to the running total. The highest total wins.',
        'If players tie, the tied player who constructed their final structure earliest wins.'
      ], ['eras', 'keys', 'end'], ['keys-to-the-city', 'structure-scoring'], 'game end tiebreaker tie finish']
    },
    'Wonder card FAQ': {
      'wonder-effects': ['When do Wonder effects apply?', [
        'Follow the physical card after the Wonder is constructed. Its owner usually receives the Prestige. The Hammer and Atelier also have ongoing effects. These entries cover the clarifications in the booklet’s FAQ.'
      ], ['wonders', 'resolve', 'wonderFaq'], ['hammer', 'atelier'], 'wonder effects timing']
    }
  };

  const wonders = [
    ['hammer', 'The Hammer', 'An eligible player with The Hammer can outbid another Wonder, so an earlier Wonder may leave the auction open. After The Hammer is built, opponents cannot bid tall buildings in adjacent neighborhoods. Ignore the restriction if every unoccupied neighborhood is adjacent to it.', ['wonder-placement', 'outbid']],
    ['capital-building', 'The Capital Building', 'When it is used to open, this Wonder can start in any unoccupied neighborhood, including on an outer island away from constructed structures.', ['opening-bid']],
    ['palace', 'The Palace', 'Score 2 Prestige for each bid made in that auction by any player.', ['resolve-auction']],
    ['atlantis', 'Atlantis', 'Look across all islands. Count distinct lakes bordered by at least one of your structures. At 3 or more lakes, score 8 Prestige.', ['panoramas']],
    ['zeppelinstone', 'Zeppelinstone', 'Look across all islands. Count distinct blimps bordered by at least one of your structures. At 4 or more blimps, score 8 Prestige.', ['panoramas'], 'zeppelinestone'],
    ['lynchs-image', 'Lynch’s Image', 'Structures checked by this card can belong to any player.', []],
    ['opportunity', 'Opportunity', 'Check for unoccupied adjacent neighborhoods after the losing bids have been returned.', ['resolve-auction', 'adjacency']],
    ['kahns-ambition', 'Kahn’s Ambition', 'Leave your Secret Objective face-up for the rest of the game. Score it at the end of Era 2 if you fulfill it.', ['secret-objectives']],
    ['jacobs-gardens', 'Jacobs’ Gardens', 'Count each Wild Disc as the color you chose when you collected it.', ['wild-discs']],
    ['intelligentsium', 'Intelligentsium', 'Score the Wonder owner’s Panoramas on the island where it was built. A bridge qualifies for the island check if either end is on that island. Everyone scores Panoramas again at Era 2 end.', ['panoramas']],
    ['olmsted', 'The Olmsted', 'Score for every structure on the Central Island, even if you built this Wonder on another island.', []],
    ['munchs-haven', 'Munch’s Haven', 'The maximum is 12 Prestige, reached by holding at least one of each Patron letter (A, B, C, and D).', ['patron-discs']],
    ['sullivans-reach', 'Sullivan’s Reach', 'Count tall buildings belonging to any player on the island where this Wonder is built. Include Atelier if it is there.', ['atelier']],
    ['atelier', 'Atelier', 'Treat Atelier as a tall building for all rules, including its own immediate effect, Sullivan’s Reach, and final Island Control.', ['island-control', 'sullivans-reach']],
    ['shard', 'The Shard', 'Apply its effect to Patron Discs you have when you construct it. Patron Discs you collect later still score normally at Era 2 end, along with earlier discs.', ['patron-discs', 'token-scoring']],
    ['la-boca', 'La Boca', 'The maximum is 12 Prestige. Reach it by having a structure on each of the four neighborhood colors on the island where you built this Wonder.', ['structure-scoring']],
    ['le-baron', 'Le Baron', 'Score 0 if you still have 3 or more structures to construct.', []],
    ['vault', 'The Vault', 'You can receive 2 discs, which may leave an unoccupied neighborhood without a disc. Anyone can still bid there. A winner constructing there collects no disc.', ['collect', 'adjacency']],
    ['summit', 'The Summit', 'Score Island Control only for the Wonder’s owner, across all islands they control. Everyone scores Island Control normally again at Era 2 end.', ['island-control']],
    ['niemeyers-legacy', 'Niemeyer’s Legacy', 'Follow a chain of structures on adjacent neighborhoods. Use each neighborhood at most once. The Wonder can sit outside that chain.', ['adjacency']]
  ];

  for (const [id, title, body, related, keywords] of wonders) {
    topics['Wonder card FAQ'][id] = [title, [body], ['wonderFaq'], related, keywords];
  }

  return {sources, variants, setup, topics};
})();
