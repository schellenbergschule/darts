// Spitznamen aller Spieler: erfunden, fest an den Namen gebunden und in der Weltrangliste einmalig
const SPITZ_A='Iron Golden Silver Turbo Midnight Lucky Crazy Silent Royal Thunder Frosty Smiling Wild Neon Dancing Grumpy Electric Velvet Laser Rolling Stormy Cosmic Sneaky Copper Magic Captain Doctor Professor Rusty Speedy Humble Flaming Jolly Brave Mystic'.split(' '),
 SPITZ_B='Badger Hammer Otter Rocket Fox Anchor Viking Moose Comet Lantern Raven Tractor Walrus Baker Compass Panther Sailor Lynx Trumpet Beaver Knight Cannon Falcon Barrel Hedgehog Drummer Pirate Bison Cactus Miller'.split(' ');
function spitzVon(name){
  const g=GEGNER.find(g=>g.name===name);if(g)return g.spitz;
  const[a,...b]=name.split(' '),v=[...VOR,...VORM].indexOf(a),n=NACH.indexOf(b.join(' '));
  if(v>=0&&n>=0)return`The ${SPITZ_A[(v*3+n*3)%35]} ${SPITZ_B[(n*5+v*6)%30]}`;
  let h=7;for(const c of name)h=(h*31+c.charCodeAt(0))%2147483647;return`Young ${SPITZ_B[h%30]}`}// junge Talente
