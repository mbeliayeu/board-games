// Excerpts use [page, x, y, width, height] on a 600 × 600 reference grid.
// Display the actual printing, including inline symbols and typographical quirks.
const col=(p,c,a,b)=>[p,[26,212,400][c],a,174,b-a];
const a=(p,y,z)=>col(p,0,y,z), b=(p,y,z)=>col(p,1,y,z), c=(p,y,z)=>col(p,2,y,z);
const pages=['Cover','Objective & player pieces','General components','Setup · village','Setup · supplies','Tiles, roads & materials','Transport & milestones','Turns & buildings','Town Hall, Market & Church','Construction & end of turn','Final scoring','Building glossary'];
const setup=[
 ['person','Gather each colour','8 refined tokens (2 of each), 5 roads, 6 markers, 6 flags, 6 donkeys and 4 villagers per player.',102],
 ['church','Place the Church',n=>n===2?'Use the 1–2 side. Add two Church parts.':'Use the 3–4 side. Add one Church part.',262],
 ['donkey','Bring in the workers','Each player puts one villager and one donkey on the Church.',330],
 ['house','Surround the Church',n=>'Match roads to the Church. Use the '+(n===2?'2':'3–4')+' player Market. See the first-game layout below.',359],
 ['wood','Stock the producers','Put 2 wood on the Woodcutter, 2 stone on the Quarry and 2 wheat on the Farm.',468],
 ['bag','Fill the bag','Find the buildings with a bag above their name on the back.',509],
 ['mill','Set aside four stacks','Sort by unlock symbol. Keep four tiles each for timber, milk, brick and flour in the insert.',28],
 ['flag','Set out the scoreboard','Put one marker per player beside space 1, at zero.',105],
 ['scroll','Display four blueprints','Draw four tiles from the bag. Place one above each price, from 0 to 3 gold.',145],
 ['person','Choose the starting player','Choose at random and give them the starting player token. Play clockwise.',195],
 ['gold','Distribute gold',n=>'Starting with the first player, give out '+({2:'3 and 4',3:'3, 3 and 4',4:'3, 3, 4 and 4'}[n])+' gold in turn order.',225],
 ['cup','Display awards and milestones','Keep them visible to everyone.',290],
 ['market','Sort the sale tiles',n=>'Shuffle each tier face down. Randomly remove '+(n===2?2:1)+' from tier 2 and '+(5-n)+' from tier 3.',319],
 ['market','Stack the remaining tiles','Keep them face down. Tier 1 on top, tier 2 in the middle, tier 3 underneath.',434],
 ['market','Place the sale stack','Keep the stack beside the Market, visible to everyone.',486],
 ['market','Open the Market','Reveal three sale tiles. Fill the three Market slots in any order.',515]
];
function setupCrop(i){
 const end=i===5?550:i===15?565:setup[i+1][3];
 return [i<6?4:5,i<6?28:394,setup[i][3],174,end-setup[i][3]];
}
const layout=[4,219,258,317,234];
const topics={};
// Each rule topic links to the relevant printed passages.
function topic(id,title,icon,steps,related=[]){
 topics[id]={title,icon,steps,related};
}
topic('turn','Turn order','end',[
 ['Rounds and actions',a(8,25,214)],['Move donkeys',a(8,223,279)],['Activate villagers',a(8,290,571)],['End of turn',c(10,315,376)]
],['donkeys','villager','end']);
topic('donkeys','Move donkeys','donkey',[
 ['Once per turn',a(8,224,278)],['Workers and movement',a(7,26,196)]
],['transport','hire']);
topic('villager','Activate a villager','person',[
 ['Move, choose one action, then lay the villager down',a(8,290,571)]
],['activate','build','road']);
topic('activate','Activate a building','house',[
 ['At the destination',b(8,56,129)]
],['produce','refine','hall','market','church']);
topic('produce','Producers','wheat',[
 ['Check space, fill slots and collect the reward',b(8,130,356)]
],['Barn','Farm','Quarry','Woodcutter','finish']);
topic('refine','Refineries','mill',[
 ['Refinery types and unlocks',b(8,362,439)],['Check slots, deliver and refine',b(8,440,575)],['Quality and payment',c(8,55,221)]
],['transport','buy','materials','glossary','finish']);
topic('hall','Town Hall','hall',[['One or both actions, in order',c(8,227,275)]],['blueprint','hire','finish']);
topic('blueprint','Purchase a blueprint','scroll',[
 ['Limit and price',c(8,277,370)],['Take the tile and refill',c(8,370,457)],['Town Hall example',a(9,197,573)]
],['hire','finish']);
topic('hire','Hire workers','person',[
 ['Costs and limits',a(9,26,121)],['Placement and availability',a(9,122,196)],['Town Hall example',a(9,197,573)]
],['finish']);
topic('market','Market','market',[['Sales and purchases',b(9,25,99)]],['sale','buy']);
topic('sale','Make a sale','market',[
 ['Choose, deliver and pay producers',b(9,102,177)],['Claim the sale and replenish',b(9,177,254)],['Purchase restriction and diagram',b(9,254,406)]
],['transport','finish']);
topic('buy','Free Market purchase','gold',[
 ['During another action',b(9,408,537)],['Transport and restrictions',b(9,537,572),c(9,26,127)],['Prices on the tile',b(9,280,407)]
],['transport','sale']);
topic('church','Church','church',[['Delivery slots',c(9,137,230)]],['deliver','beg']);
topic('deliver','Church delivery','church',[
 ['Choose any slot',c(9,137,230)],['Deliver, mark and score',c(9,232,353)],['Mixed costs and diagram',c(9,353,518)],['Last delivery',c(10,385,493)]
],['transport','buy','finish','end']);
topic('beg','Begging','gold',[['When begging is available',c(9,519,573)]],['finish']);
topic('build','Construct a building','hammer',[
 ['Villager, blueprint and fit',a(10,30,140)],['Deliver and place',a(10,140,230)],['Rewards, milestones and unlocks',a(10,230,356)],['Flag a landmark',b(10,30,236)],['Construction example',a(10,357,555)]
],['adjacent','transport','buy','finish']);
topic('road','Build a road','road',[
 ['Check both tiles',b(10,241,355)],['Bridge, path or cliff',b(10,355,483)],['Pay and place a road',b(10,484,571)],['Planner and scoring',c(10,30,105)],['Illegal connections',c(10,107,308)]
],['roads','transport','buy','finish']);
topic('finish','After a villager action','person',[['Lay the villager down',a(8,478,515)],['Continue or end your turn',c(10,315,376)]],['villager','donkeys','end']);
topic('end','End turn','end',[['Pass to the left',c(10,315,376)],['If the Church is complete',c(10,385,493)]],['turn','scoring']);
topic('transport','Transport materials','donkey',[
 ['Where materials must arrive',a(7,202,296)],['Roads and donkey chains',b(7,26,245)],['Consumption and rewards',b(7,245,296),c(7,26,173)],['Worked example',[7,29,298,273,164],[7,302,298,268,164]]
],['buy','materials']);
topic('adjacent','Tile placement','house',[['Tile anatomy',a(6,57,364)],['Matching segments',b(6,57,364)]],['build','roads']);
topic('roads','Road connections','road',[['Access and road limits',b(6,365,567)]],['road','adjacent']);
topic('materials','Materials and ownership','bag',[['Raw, refined and high quality',c(6,58,474)],['Shared and personal supplies',a(6,370,568)],['Consumption rewards',b(7,245,296),c(7,26,173)]],['transport','refine']);
topic('milestones','Milestones and awards','cup',[['When to claim and score',[7,25,475,350,96]],['Tiles',[5,314,51,66,260],[5,314,311,66,257]],['Award ties',a(11,68,139)]],['scoring']);
topic('scoring','Final scoring','cup',[
 ['Finish the round',c(10,385,493)],['Awards and ties',a(11,68,139)],['Milestone points',[7,25,475,350,96]],['Landmarks',a(11,143,220)],['Bridges, paths and Planner',a(11,221,273)],['Longest road',a(11,278,355)],['Remaining gold',a(11,356,396)],['Winner and tiebreakers',a(11,403,547)],['Scoring example',b(11,69,521)]
],['glossary','milestones']);
const glossary=[];
function entries(group,icon,column,rows){
 rows.forEach(([name,y,end])=>{
  glossary.push([name,group]);
  topic(name,name,icon,[[group,col(12,column,y,end)]],[group==='Landmark'?'scoring':group==='Producer'?'produce':'refine','glossary']);
 });
}
entries('Producer','wheat',0,[['Barn',76,120],['Farm',122,148],['Quarry',149,177],['Woodcutter',180,206]]);
entries('Refinery','mill',0,[['Cow Conservatory',221,313],['Dairy Farm',316,379],['Flour Mill',383,446],['Lumbermill',450,552]]);
entries('Refinery','mill',1,[['Master Stonemason',63,167],['Sawmill',170,233],['Stonemason',237,301],['Windmill',305,398]]);
entries('Landmark','flag',1,[['Farrier',412,447],['Monument',449,493],['Outpost',496,551]]);
entries('Landmark','flag',2,[['Pond',64,89],['Shrine',93,119],['Small & Large Mountain Range',122,187],['Small & Large Woodland',189,245],['Square',247,302],['Stables',304,329],['Tavern',332,377],['Tradepost',380,420],['Warehouse',421,462]]);
const music=[
 ['Old Medieval Villages','YouTube','Cheerful village folk','https://www.youtube.com/watch?v=oEsyoZA_APU'],
 ['Medieval Dynasty','Apple Music','Rural life and the changing seasons','https://music.apple.com/us/album/medieval-dynasty/1815759564'],
 ['The Dales','YouTube','Quiet countryside','https://www.youtube.com/watch?v=SF07NKYH3rA'],
 ['Stronghold','Apple Music','Castle life with more dramatic passages','https://music.apple.com/us/album/stronghold-original-game-soundtrack/1188232615'],
 ['Dowland · Musicke for the Lute','Apple Music','Solo Renaissance lute','https://music.apple.com/us/album/dowland-musicke-for-the-lute/1191330160']
];

// Short answers for play at the table. The linked passages supply the full context.
const answers = {
 turn: [
  'Play clockwise from the starting player. On your turn, you may move your donkeys once as a group and activate each available villager once. Choose when to move the donkeys relative to your villager actions.',
  'Each donkey may stay put or cross one road to a neighboring tile.',
  'Move an available villager along connected roads, then use the destination building, construct next to it, or build a road from it. Lay the villager down after the action.',
  'When you are done using workers, pass play to your left.'
 ],
 donkeys: ['Move each of your donkeys up to one road during your single donkey movement action.', 'Villagers can follow a connected route of any length. Donkeys can cross only one road on their move and help deliver materials without moving again.'],
 villager: ['Follow connected roads to the destination. Use the building, construct a building next to it, or connect it to a neighbor by building a road. Lay the villager on its side after taking the action.'],
 activate: ['Your villager must be on the building you want to use. Check that building’s action and whether you can supply its costs before using it.'],
 produce: ['You need at least one empty slot. Fill all open slots with the indicated raw material and collect the printed reward once.'],
 refine: ['Refineries turn raw goods into flour, milk, brick or timber. The first refinery of each output type unlocks its matching stack of blueprints for the bag.', 'Deliver the required raw goods to the refinery. Fill only open slots and use your own refined tokens. You can choose how many slots to fill.', 'Place regular output black side up and eligible high-quality output white side up. The producer receives the printed reward when the token is used, doubled for high quality.'],
 hall: ['A Town Hall activation lets you buy one blueprint, hire workers, or do both in that order.'],
 blueprint: ['You cannot buy if you already hold three blueprints. Pay the indicated price by putting one gold on each tile to the left of your selection.', 'Take the tile and any gold sitting on it. Shift the remaining tiles left, then draw a replacement for the rightmost slot.', 'For the second blueprint, pay one gold onto the first tile. Gold already on the tile you take goes into your supply.'],
 hire: ['Donkeys cost 3 gold each, up to 6 total. The three extra villagers cost 5, 7 and 9 gold in order. You may hire multiple workers if you can pay for them.', 'Place hired villagers lying down at the Church for use next turn. Place hired donkeys anywhere reachable by road from the Church.'],
 market: ['Activate the Market to complete a sale. Buying materials for another action does not require a separate villager at the Market.'],
 sale: ['Choose a sale and deliver its full cost to the Market. Consume the materials and pay any refined-material rewards to their producers.', 'Take the sale tile and immediately collect its reward. Refill the display to three while the stack lasts.', 'You must supply the sale from the village. You cannot pay a Market sale with goods purchased from the Market.'],
 buy: ['Buy materials needed for the action you are already taking. The Market price is on its tile, and any gold you earn from consuming your own refined goods can help pay during that action.', 'You need a valid delivery route from the Market. Consume purchases immediately. Purchased refined goods pay no producer reward. High-quality goods cannot be bought, and purchases cannot fund Market sales.', 'Use the prices printed on the Market tile in play.'],
 church: ['You can fulfill any unclaimed delivery on the Church. Check that slot for its cost and reward.'],
 deliver: ['Pick an unclaimed slot. The Church is complete once all its deliveries are marked.', 'Deliver and consume the goods on the Church, pay producers, mark the slot with your color, take its points, and add a Church part.', 'A slash lets you mix the listed materials. Three milk/brick, for instance, can be two milk and one brick.', 'Finish the round in which the Church is completed so everyone has played the same number of turns.'],
 beg: ['Gain one gold at the Church only when the Farm, Woodcutter and Quarry are all full.'],
 build: ['Have the blueprint in your supply and check that it fits beside your villager. Full segments must align and printed roads must meet printed roads.', 'Deliver the cost to your villager’s tile and spend it. Place the blueprint as a new building beside that tile.', 'Collect the construction reward and check for a matching available milestone. Building the first refinery of its type also unlocks that blueprint stack.', 'Flag a landmark you construct to claim its scoring. It normally needs a road connection to the village by game end.', 'Check the fit and deliver the cost to the villager before adding the new tile. A new building may be disconnected from the village’s road network.'],
 road: ['Your villager must be on one of the two neighboring tiles. The tiles cannot already share a direct road.', 'A path joins two forest segments and costs 2 stone. A bridge joins two mountain segments and costs 2 wood. A forest and mountain meeting forms an impassable cliff.','Deliver the required raw goods to the villager and spend them. Lay one of your road markers across the shared edge.', 'Everyone can use the road. Its builder scores one point at game end, plus one with Planner.', 'You cannot add a second direct road between the same tiles or build through a cliff.'],
 finish: ['Lay the villager down after its action to mark it as spent.', 'Use any other workers you want to use, then pass to your left.'],
 end: ['Once you have used the workers you want, the player on your left takes their turn.', 'If the Church is complete, finish out the current round before scoring.'],
 transport: ['Consume materials on the tile where your villager is acting. A delivery must arrive there during the action.', 'Goods can cross the first road on their own. Each intermediate tile needs one of your donkeys to relay the goods along the next road. The donkeys stay in place.', 'Return raw goods to the common supply and refined tokens to their producers. Pay the producer when a refined good is consumed, with double rewards for high quality.', 'Follow the roads from each supplier. A supplier next door needs no donkey, while a longer route needs one of your donkeys at every stop between the supplier and villager.'],
 adjacent: ['Tiles meet along full segments. Each segment is road, forest or mountain.', 'Forest and mountain may meet each other. A printed road segment may touch only another road segment.'],
 roads: ['Workers need a connected route. Both printed and player-built roads count. Your road markers are limited, but anyone may travel over a road you build.'],
 materials: ['Raw goods are shared. Refined tokens are limited by each player’s supply. High-quality tokens use the white side and pay double when consumed.', 'Your gold and unbuilt blueprints are personal. Placed buildings and their supplies are shared, even when the goods are marked in someone else’s color.', 'Return a used refined token to its producer and pay that player the reward, even if they used the token themselves.'],
 milestones: ['Claim available milestones as soon as you meet their conditions. Abilities apply immediately and milestone points are counted at the end. Awards are given during final scoring.', 'Use the individual milestone tile to check its condition and reward.', 'Split tied award points and round each share down. A tie for most Church deliveries pools Chaplain and Sacristan before dividing the points.'],
 scoring: ['Complete the round after the final Church delivery. Everyone should have had the same number of turns.', 'Split tied award points and round down. If players tie for most Church deliveries, divide the combined Chaplain and Sacristan points among them.', 'Check each claimed milestone and add any points it awards at game end.', 'Flagged landmarks score for their owners as printed. They need a road connection to the village unless the tile states an exception.', 'Add 1 point per road you built, plus another point per road if you hold Planner.', 'Find your longest continuous route using your own roads and printed roads. Include at least one road you built and exclude the Church. Score 2 per building tile on the route, or 3 with Farrier.', 'Add 1 point for each complete set of 3 gold left over.', 'Highest points wins. Break ties by Church deliveries, then by completed Market sales. If still tied, the rulebook calls for a race to finish a pint of milk or a milk alternative.', 'Score built roads separately from the longest route. The same road may count toward both. Then apply landmark bonuses such as Farrier.']
};
answers.hire.push('For example, a player who already has two villagers pays 7 gold for the next villager and 3 gold for a donkey.');
const buildingAnswers = {
 Barn:'If there is space, fill the open slots with any mix of raw goods and gain 2 points.',
 Farm:'Fill any open slots with wheat and gain 2 gold if you had room to produce.',
 Quarry:'Fill any open slots with stone and gain 2 gold if you had room to produce.',
 Woodcutter:'Fill any open slots with wood and gain 2 gold if you had room to produce.',
 Farrier:'Score 3 points per tile on your longest road instead of 2.',
 Monument:'Score 2 points for each matching segment touching the Monument.',
 Outpost:'Score 1 point per tile along the shortest road route to the Church, including both endpoints. Roads of any color count.',
 Pond:'Score 3 points if the Pond connects to the village by road.',
 Shrine:'Score 2 points for each Church delivery you completed.',
 'Small & Large Mountain Range':'Score 1 point per matching mountain segment for the small range, or 2 for the large range. Neither needs a road connection.',
 'Small & Large Woodland':'Score 1 point per matching forest segment for the small woodland, or 2 for the large woodland. Neither needs a road connection.',
 Square:'Score 3 points per printed road connected to the Square. Player-built roads do not count.',
 Stables:'Score 2 points per donkey you own.',
 Tavern:'Score 1 point per remaining gold, up to 8. Also score the normal gold bonus.',
 Tradepost:'Score 1 point per Market sale you completed, in addition to normal sale scoring.',
 Warehouse:'Score 1 extra point for each path or bridge you built.'
};
for (const [name,text] of Object.entries(buildingAnswers)) answers[name] = [text];
for (const [name,input,output,award,slots] of [
 ['Cow Conservatory','wheat','milk','Herder',2],['Dairy Farm','wheat','milk','Herder',1],
 ['Flour Mill','wheat','flour','Miller',1],['Windmill','wheat','flour','Miller',2],
 ['Lumbermill','wood','timber','Carpenter',2],['Sawmill','wood','timber','Carpenter',1],
 ['Master Stonemason','stone','brick','Mason',2],['Stonemason','stone','brick','Mason',1]
]) {
 const capacity = slots===2 ? 'You may fill both open slots in one action if you can supply both inputs. ' : '';
 answers[name] = [`Convert one ${input} into one ${output} per open slot. ${capacity}When the output is used, gain 1 gold and 1 point, or 2 of each for high-quality output made by the ${award}.`];
}
