import { useEffect, useRef, useState, type FC } from 'react';

/* ===== Handgepixelte Icons: Zeichen-Raster (12x12) + feste Palette =====
   K=Outline(dunkelbraun) R/r=Rot G/g=Grün Y/y=Gold/Hellgelb W=Creme
   B/b=Holz/Hellholz S=Haut P=Pink U/u=Blau O=Orange X/x=Grau T=Türkis V=Lila */
const PIX_PALETTE: Record<string, string> = {
  K: '#2b1708', R: '#c93a2e', r: '#8e2a20', G: '#4c9440', g: '#2e5a2a',
  Y: '#e8a81c', y: '#ffd968', W: '#f7ead0', B: '#6b4226', b: '#c49a5e',
  S: '#f2c094', P: '#e84a6f', U: '#2e6f8e', u: '#9ad1ff', O: '#e86a1e',
  X: '#a8a29a', x: '#55504a', T: '#2a8a7a', V: '#7a4a9e',
};
const PIX_ICONS: Record<string, string[]> = {
  coin: ['...KKKKKK...','..KYYYYYYK..','.KYyYYYYyYK.','.KYyKKKKyYK.','.KYyKYYyYYK.','KYyKKKKYYyYK','KYyKYYYYyYYK','.KYyKKKKyYK.','.KYyYYYYyYK.','.KYYyYYyYYK.','..KYYYYYYK..','...KKKKKK...'],
  star: ['.....KK.....','....KYYK....','....KYYK....','...KYYYYK...','KKKYYYYYYKKK','.KYYYYYYYYK.','..KYYYYYYK..','..KYYKKYYK..','.KYYK..KYYK.','.KYK....KYK.','KK........KK','............'],
  users: ['..KKK...KKK.','.KSSSK.KSSSK','.KSKSK.KSKSK','..KKK...KKK.','.KRRRK.KUUUK','KRRRRRKUUUUK','KRRKRRKUKUUK','KRRRRRKUUUUK','KRRRRRKUUUUK','.KKKKK.KKKK.','............','............'],
  pause: ['.KKK....KKK.','.KYK....KYK.','.KyK....KyK.','.KYK....KYK.','.KyK....KyK.','.KYK....KYK.','.KyK....KyK.','.KYK....KYK.','.KyK....KyK.','.KKK....KKK.','............','............'],
  play: ['.KK.........','.KGGK.......','.KGGGGK.....','.KGGGGGGK...','.KGGGGGGGGK.','.KGGGGGGGGGK','.KGGGGGGGGK.','.KGGGGGGK...','.KGGGGK.....','.KGGK.......','.KK.........','............'],
  fast: ['KK....KK....','KGK...KGK...','KGGK..KGGK..','KGGGK.KGGGK.','KGGGGKKGGGGK','KGGGGGKGKKGK','KGGGGKKGGGGK','KGGGK.KGGGK.','KGGK..KGGK..','KGK...KGK...','KK....KK....','............'],
  volume: ['....KK......','...KXXK..K..','..KXXXK.K.K.','.KXXXXK..K..','KXXXXXXK.K.K','KXXXXXXK..K.','KXXXXXXK.K.K','.KXXXXK..K..','..KXXXK.K.K.','...KXXK..K..','....KK......','............'],
  mute: ['....KK......','...KXXK.K.K.','..KXXXK..K..','.KXXXXK.KK..','KXXXXXXKK...','KXXXXXXK....','KXXXXXXKK...','.KXXXXK.KK..','..KXXXK..K..','...KXXK.K.K.','....KK......','............'],
  help: ['...KKKKKK...','..KUUUUUUK..','.KUWWWWWWUK.','.KUWKKKKWUK.','KUWKWWKWKUK.','KUWKKKKWUK..','KUWWKKWWUK..','.KUWWWWUUK..','.KUWWKKWUK..','..KUWWKUK...','...KKKKKK...','............'],
  hammer: ['..KKKKKK....','.KXXXXXXK...','KXxXXXXxXK..','KXXXXXXXXK..','.KKKKKKKK...','....KBBK....','...KBBK.....','..KBBK......','.KBBK.......','.KBK........','KKK.........','............'],
  utensils: ['.KK..K...KK.','.KWK.K..KWK.','.KWK.K.KWWK.','.KWK.KKWWK..','..KK.KWWK...','...K.KWK....','...K.KWK....','...K.KWK....','...K.KWK....','...K.KWK....','..KKK.KKK...','............'],
  trend: ['..........KK','.........KYK','........KYKK','.......KY.K.','.KK...KY....','KGGK.KY.....','KGGKKY......','KGGGGK......','KKKKKKKKKKKK','K..........K','KKKKKKKKKKKK','............'],
  target: ['..KKKKKKKK..','.KRRRRRRRRK.','KRWWWWWWWWRK','KRWKKKKKKWRK','KRWKRRRRKWRK','KRWKRyyRKWRK','KRWKRRRRKWRK','KRWKKKKKKWRK','KRWWWWWWWWRK','.KRRRRRRRRK.','..KKKKKKKK..','............'],
  trash: ['....KKKK....','...KXXXXK...','.KKKKKKKKKK.','..KXXXXXXK..','..KXKXXKXK..','..KXKXXKXK..','..KXKXXKXK..','..KXKXXKXK..','...KXXXXK...','...KKKKKK...','............','............'],
  save: ['.KKKKKKKKK..','.KUUUUUUXK..','.KUKKKKUXK..','.KUKWWKUXK..','.KUKKKKUXK..','.KUUUUUUUK..','.KUKKKKKUK..','.KUKWWWWUK..','.KUKWKKWUK..','.KUKWWWWUK..','.KKKKKKKKK..','............'],
  rotate: ['...KKKKK....','..KGGGGGK.K.','.KGGK.KGGKKK','KGGK...KGGK.','KGK.....KK..','KGK.........','KGGK........','.KGGK...KK..','..KGGGGGGK..','...KKKKKK...','............','............'],
  x: ['KK........KK','KRK......KRK','.KRK....KRK.','..KRK..KRK..','...KRKKRK...','....KRRK....','...KRKKRK...','..KRK..KRK..','.KRK....KRK.','KRK......KRK','KK........KK','............'],
  plus: ['....KKKK....','....KGGK....','....KGGK....','....KGGK....','KKKKGGGGKKKK','KGGGGGGGGGGK','KGGGGGGGGGGK','KKKKGGGGKKKK','....KGGK....','....KGGK....','....KGGK....','....KKKK....'],
  minus: ['............','............','............','............','KKKKKKKKKKKK','KRRRRRRRRRRK','KRRRRRRRRRRK','KKKKKKKKKKKK','............','............','............','............'],
  chef: ['...KKKKKK...','..KWWWWWWK..','.KWWWWWWWWK.','KWWKWWWWKWWK','KWWWWWWWWWWK','.KWWWWWWWWK.','..KKKKKKKK..','..KWWWWWWK..','..KWKWWKWK..','..KWWWWWWK..','..KKKKKKKK..','............'],
  flame: ['.....KK.....','....KYYK....','....KYYK....','...KYOOYK...','...KOOOOK...','..KOORRROK..','..KORRRROK..','.KORRY YROK.','.KORYyyYROK.','..KORRRROK..','...KKKKKK...','............'],
  sparkles: ['.....KK.....','....KYYK....','....KYYK....','.K.KYYYYK.K.','..KYYYYYYK..','KKYYYYYYYYKK','..KYYYYYYK..','.K.KYYYYK.K.','....KYYK....','....KYYK....','.....KK.....','............'],
  leaf: ['.......KKKK.','.....KKGGGGK','....KGGgGGGK','...KGGgGGGK.','..KGGgGGK...','.KGGgGGK....','KGGgGK......','KGgGK.......','KKK.........','............','............','............'],
  lamp: ['....KKKK....','...KRRRRK...','..KRRyyRRK..','.KRRyyyyRRK.','KKKKKKKKKKKK','....KBBK....','....KBBK....','....KBBK....','....KBBK....','...KKBBKK...','..KBBBBBBK..','..KKKKKKKK..'],
  image: ['KKKKKKKKKKKK','KuuuuuuuuuuK','KuYYuuuuuuuK','KuYYuuKKuuuK','KuuuuKGGKuuK','KuuuKGGGGKUK','KuuKGGgGGGGK','KuKGGgGGgGGK','KKKKKKKKKKKK','KBBBBBBBBBBK','KKKKKKKKKKKK','............'],
  cup: ['...KKKKKK...','..KPPPPPPK.K','..KPWWWWPKK.','..KPWPPWPK..','..KPWPPWPK..','...KPPPPK...','...KPWPPK...','....KPPK....','...KKKKKK...','..KuuuuuuK..','..KKKKKKKK..','............'],
  store: ['.KKKKKKKKKK.','KRRKWWKRRKWK','KRRKWWKRRKWK','.KKKKKKKKKK.','..KWWWWWWK..','..KWKKKKWK..','..KWKuuKWK..','..KWKuuKWK..','..KWKKKKWK..','..KWWWWWWK..','..KKKKKKKK..','............'],
  pizza: ['KKKKKKKKKKKK','KbbbbbbbbbbK','.KYYYYYYYYK.','..KYRRYYRK..','...KYYYYK...','...KYGGYK...','....KYYK....','....KYRK....','.....KK.....','.....KK.....','............','............'],
  calendar: ['.KK......KK.','.KXK....KXK.','KKKKKKKKKKKK','KRRRRRRRRRRK','KRRWRRWRRWRK','KKKKKKKKKKKK','KWKWKWKWKWK.','KKKKKKKKKKKK','KWKWKRRKWK..','KKKKKKKKKKKK','............','............'],
  check: ['..........KK','.........KGK','........KGK.','.......KGK..','KK....KGK...','KGK..KGK....','.KGKKGK.....','..KGGK......','...KK.......','............','............','............'],
  coffee: ['...K..K.....','..K....K....','.KKKKKKKKK..','.KBBBBBBBK.K','.KBbbbbbBKK.','.KBbbbbbBK..','.KBBBBBBBK..','..KKKKKKK...','.KXXXXXXXXK.','..KKKKKKKK..','............','............'],
  icecream: ['....KKKK....','...KPPPPK...','..KPWPPPPK..','..KPPPPPWK..','...KPPPPK...','..KKKKKKKK..','...KbbbbK...','....KbbK....','....KbK.....','.....KK.....','............','............'],
  burger: ['...KKKKKK...','..KbbbbbbK..','.KbYbbYbbbK.','KKKKKKKKKKKK','KGGgGGgGGgGK','KRRRRRRRRRRK','KBBBBBBBBBBK','KKKKKKKKKKKK','.KbbbbbbbbK.','..KKKKKKKK..','............','............'],
  fish: ['....KK......','..KKUUUK....','.KUUUUUUK.K.','KUWKUUUUUKK.','KUUUUUUUUUK.','KUuUUuUUUKK.','.KUUUUUUK.K.','..KKUUUK....','....KK......','............','............','............'],
  building: ['..KKKKKKKK..','..KXXXXXXK..','..KXYYXXYK..','..KXXXXXXK..','..KXYXXYYK..','..KXXXXXXK..','KKKXYYXXYKKK','KXXKXXXXKXXK','KXYKXKKXKYXK','KXXKXKKXKXXK','KKKKKKKKKKKK','............'],
  home: ['.....KK.....','....KRRK....','...KRRRRK...','..KRRRRRRK..','.KRRRRRRRRK.','KKKKKKKKKKKK','.KWWWWWWWWK.','.KWKWWWWKWK.','.KWKWKKWKWK.','.KWWWK.KWWK.','.KKKKKKKKKK.','............'],
  wrench: ['..KKK.......','.KXXXK......','KXXKXK......','KXKKK.......','.KXXK.......','..KXXK......','...KXXK.....','....KXXK....','.....KXXK...','......KXXK..','.......KKK..','............'],
  alert: ['.....KK.....','....KYYK....','....KYYK....','...KYKKYK...','...KYKKYK...','..KYYKKYYK..','..KYYKKYYK..','.KYYYKKYYYK.','.KYYYYYYYYK.','KKYYYK KYYKK','KYYYYYYYYYYK','KKKKKKKKKKKK'],
  briefcase: ['....KKKK....','...KBBBBK...','KKKKKKKKKKKK','KBBBBBBBBBBK','KbbbbbbbbbbK','KKKKKYYKKKKK','KBBBBKYYKBBK','KBBBBBBBBBBK','KBBBBBBBBBBK','KKKKKKKKKKKK','............','............'],
  wallet: ['.KKKKKKKK...','.KBBBBBBKK..','KKKKKKKKKKKK','KBBBBBBBBBBK','KbbbbbbbbbbK','KbbbbKKKKKKK','KbbbbKYYKYK.','KbbbbKKKKKKK','KBBBBBBBBBBK','KKKKKKKKKKKK','............','............'],
  zoomIn: ['...KKKKK....','..KuuuuuK...','.KuuKuuuK...','.KuuKuuuK...','KuuKKKKKuuK.','KuuuuKuuuuK.','.KuuKuuuK...','.KuuuKuuK...','..KuuuuuKK..','...KKKKKXXK.','........KXXK','.........KKK'],
  zoomOut: ['...KKKKK....','..KuuuuuK...','.KuuuuuuuK..','.KuuuuuuuK..','KuuKKKKKuuK.','KuuuuuuuuuK.','.KuuuuuuuK..','.KuuuuuuuK..','..KuuuuuKK..','...KKKKKXXK.','........KXXK','.........KKK'],
  doorOpen: ['.KKKKKKKK...','.KBBBBBBK...','.KBKKKKBK...','.KBKuuKBK...','.KBKuuKBYK..','.KBKuuKBK...','.KBKuuKBK...','.KBKKKKBK...','.KBBBBBBK...','.KKKKKKKK...','............','............'],
  doorClosed: ['.KKKKKKKK...','.KBBBBBBK...','.KBKKKKBK...','.KBKBBKBK...','.KBKBBKBYK..','.KBKBBKBK...','.KBKBBKBK...','.KBKKKKBK...','.KBBBBBBK...','.KKKKKKKK...','............','............'],
  grad: ['.....KK.....','..KKKKKKKK..','KXXXXXXXXXXK','.KKKKKKKKKK.','...KXXXXK.K.','...KXXXXK.K.','...KXXXXKKY.','....KKKK..Y.','..........Y.','.........KK.','............','............'],
  settings: ['....KKKK....','....KXXK....','.KKKXXXXKKK.','.KXXXXXXXXK.','..KXXKKXXK..','KKKXK..KXKKK','KKKXK..KXKKK','..KXXKKXXK..','.KXXXXXXXXK.','.KKKXXXXKKK.','....KXXK....','....KKKK....'],
  crown: ['KK..KK..KK..','KYK.KYK.KYK.','KYYKKYYKKYYK','KYYYYYYYYYYK','KYRYYGGYYRYK','KYYYYYYYYYYK','KKKKKKKKKKKK','............','............','............','............','............'],
  music: ['......KKKKK.','......KPPPPK','......KP.KPK','......KP....','......KP....','......KP....','...KKKKP....','..KPPPPK....','.KPWPPPK....','.KPPPPK.....','..KKKK......','............'],
  gamepad: ['............','.KKKKKKKKKK.','KXXXXXXXXXXK','KXKXXKXXYXXK','KXKKKXXRXPXK','KXKXXKXXGXXK','KXXXXXXXXXXK','.KKK....KKK.','............','............','............','............'],
  book: ['.KKKK.KKKK..','KWWWWKWWWWK.','KWKKWK WKKWK','KWWWWKWWWWK.','KWKKWKWKKWK.','KWWWWKWWWWK.','KWWWWKWWWWK.','.KKKK.KKKK..','............','............','............','............'],
  clock: ['...KKKKKK...','..KWWWWWWK..','.KWWWKWWWWK.','.KWWWKWWWWK.','KWWWWKWWWWWK','KWWWWKKKKWWK','KWWWWWWWWWWK','.KWWWWWWWWK.','.KWWWWWWWWK.','..KWWWWWWK..','...KKKKKK...','............'],
  bulb: ['....KKKK....','...KYYYYK...','..KYyYYyYK..','..KYyKKyYK..','..KYYKKYYK..','...KYYYYK...','....KXXK....','....KXXK....','....KKKK....','............','............','............'],
  waves: ['............','..KK...KK...','.KuuK.KuuK..','KuuuuKuuuuK.','............','..KK...KK...','.KUU K.KUU K','KUUUUKUUUUK.','............','..KK...KK...','.KuuK.KuuK..','KuuuuKuuuuK.'],
  trophy: ['KKKKKKKKKKKK','KYYYYYYYYYYK','KYKYYYYYYKYK','.KYKYYYYKYK.','..KYYYYYYK..','...KYYYYK...','....KYYK....','....KYYK....','...KKKKKK...','..KBBBBBBK..','..KKKKKKKK..','............'],
  umbrella: ['.....KK.....','...KKRRKK...','..KRRWWRRK..','.KRRWWWWRRK.','KRRWWRRWWRRK','KKKKKKKKKKKK','.....KBK....','.....KBK....','.....KBK....','.....KBK....','....KBK.....','.....KK.....'],
  flower: ['....KKKK....','...KPPPPK...','..KPPYYPPK..','KPPKYYYYKPPK','KPPKYYYYKPPK','..KPPYYPPK..','...KPPPPK...','....KKKK....','.....KGK....','.K...KGK.K..','.KGKKGK.KGK.','..KKKKKKKK..'],
  landmark: ['.....KK.....','....KYYK....','...KXXXXK...','..KXXXXXXK..','.KKKKKKKKKK.','.KXKXKXKXK..','.KXKXKXKXK..','.KXKXKXKXK..','.KXKXKXKXK..','KKKKKKKKKKKK','KXXXXXXXXXXK','KKKKKKKKKKKK'],
  pin: ['...KKKKKK...','..KRRRRRRK..','.KRRWWRRRRK.','.KRWWRRRRRK.','KRRRRRRRRRRK','KRRRRRRRRRRK','.KRRRRRRRRK.','..KRRRRRRK..','...KRRRRK...','....KRRK....','.....KK.....','............'],
  chevUp: ['............','.....KK.....','....KYYK....','...KYYKYK...','..KYYK.KYK..','.KYYK...KYK.','KYYK.....KYK','KKK.......KK','............','............','............','............'],
  chevDown: ['............','KKK.......KK','KYYK.....KYK','.KYYK...KYK.','..KYYK.KYK..','...KYYKYK...','....KYYK....','.....KK.....','............','............','............','............'],
  folder: ['.KKKK.......','KyyyyK......','KyyyyKKKKKKK','KyYYYYYYYYYK','KyYYYYYYYYYK','KyYYYYYYYYYK','KYYYYYYYYYYK','KKKKKKKKKKKK','............','............','............','............'],
  shield: ['.KKKKKKKKKK.','KUUUUUUUUUUK','KUUUKYYKUUUK','KUUUKYYKUUUK','KUUUKYYKUUUK','.KUUUUUUUUK.','.KUUUUUUUUK.','..KUUUUUUK..','...KUUUUK...','....KUUK....','.....KK.....','............'],
  package: ['..KKKKKKKK..','.KbbbbbbbbK.','KbKKKKKKKKbK','KbbKbbbbKbbK','KbbKbbbbKbbK','KKKKKKKKKKKK','KbbbbKbbbbK.','KbbbbKbbbbK.','KbbbbKbbbbK.','.KKKKKKKKKK.','............','............'],
  signpost: ['....KKKK....','....KBBK....','.KKKKKKKKKK.','KWWWWWWWWWBK','KWKKWKKWWWBK','KWWWWWWWWWBK','.KKKKKKKKKK.','....KBBK....','....KBBK....','...KKBBKK...','..KBBBBBBK..','..KKKKKKKK..'],
  heart: ['.KKK....KKK.','KPPPK..KPPPK','KPWPPKKPPPPK','KPPPPPPPPPPK','KPPPPPPPPPPK','.KPPPPPPPPK.','..KPPPPPPK..','...KPPPPK...','....KPPK....','.....KK.....','............','............'],
  thumb: ['.....KKK....','....KSSSK...','....KSSSK...','...KSSSSK...','..KKSSSSKKKK','KSSKSSSSSSSK','KSSKSSSSSSSK','KSSKSSSSSSSK','.KKSSSSSSSK.','..KKKKKKKKK.','............','............'],
  wave: ['.K.K..K.K...','.KSK.KSK.K..','.KSKKSKKSK..','.KSSSSSSSK..','..KSSSSSK...','..KSSSSK....','...KSSK.....','..KTTTTK....','.KTTTTTTK...','.KTTTTTTK...','..KKKKKK....','............'],
  chat: ['.KKKKKKKKKK.','KWWWWWWWWWWK','KWKKKWKKKWWK','KWWWWWWWWWWK','KWKKKKKWWWWK','KWWWWWWWWWWK','.KKKKKKKKKK.','..KWK.......','..KK........','............','............','............'],
};
type LucideIcon = FC<{ className?: string }>;
function makePixIcon(name: string): LucideIcon {
  return function PixIcon({ className }: { className?: string }) {
    const ref = useRef<HTMLCanvasElement>(null);
    const grey = !!className && className.includes('text-stone-500');
    useEffect(() => {
      const canvas = ref.current;
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx) return;
      const map = PIX_ICONS[name] ?? PIX_ICONS.sparkles;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      map.forEach((row, y) => {
        for (let x = 0; x < row.length; x++) {
          const ch = row[x];
          const col = PIX_PALETTE[ch];
          if (!col) continue;
          ctx.fillStyle = grey && (ch === 'Y' || ch === 'y') ? '#6b6259' : col;
          ctx.fillRect(x, y, 1, 1);
        }
      });
    }, [grey]);
    return <canvas ref={ref} width={12} height={12} aria-hidden className={`pix-icon ${className ?? 'h-5 w-5'}`} />;
  };
}
const Coins = makePixIcon('coin');
const Star = makePixIcon('star');
const Users = makePixIcon('users');
const Pause = makePixIcon('pause');
const Play = makePixIcon('play');
const FastForward = makePixIcon('fast');
const Volume2 = makePixIcon('volume');
const VolumeX = makePixIcon('mute');
const HelpCircle = makePixIcon('help');
const Hammer = makePixIcon('hammer');
const UtensilsCrossed = makePixIcon('utensils');
const TrendingUp = makePixIcon('trend');
const Target = makePixIcon('target');
const Trash2 = makePixIcon('trash');
const Save = makePixIcon('save');
const RotateCcw = makePixIcon('rotate');
const X = makePixIcon('x');
const Plus = makePixIcon('plus');
const Minus = makePixIcon('minus');
const ChefHat = makePixIcon('chef');
const Flame = makePixIcon('flame');
const Sparkles = makePixIcon('sparkles');
const Leaf = makePixIcon('leaf');
const Lamp = makePixIcon('lamp');
const ImageIcon = makePixIcon('image');
const CupSoda = makePixIcon('cup');
const Store = makePixIcon('store');
const Pizza = makePixIcon('pizza');
const CalendarDays = makePixIcon('calendar');
const Check = makePixIcon('check');
const Coffee = makePixIcon('coffee');
const IceCreamCone = makePixIcon('icecream');
const Beef = makePixIcon('burger');
const Fish = makePixIcon('fish');
const Building2 = makePixIcon('building');
const Home = makePixIcon('home');
const Wrench = makePixIcon('wrench');
const TriangleAlert = makePixIcon('alert');
const Briefcase = makePixIcon('briefcase');
const Wallet = makePixIcon('wallet');
const ZoomIn = makePixIcon('zoomIn');
const ZoomOut = makePixIcon('zoomOut');
const DoorOpen = makePixIcon('doorOpen');
const DoorClosed = makePixIcon('doorClosed');
const GraduationCap = makePixIcon('grad');
const Settings = makePixIcon('settings');
const Crown = makePixIcon('crown');
const Music = makePixIcon('music');
const Gamepad2 = makePixIcon('gamepad');
const BookOpen = makePixIcon('book');
const Clock = makePixIcon('clock');
const Lightbulb = makePixIcon('bulb');
const Waves = makePixIcon('waves');
const Trophy = makePixIcon('trophy');
const Umbrella = makePixIcon('umbrella');
const Flower2 = makePixIcon('flower');
const Landmark = makePixIcon('landmark');
const MapPin = makePixIcon('pin');
const ChevronUp = makePixIcon('chevUp');
const ChevronDown = makePixIcon('chevDown');
const Shield = makePixIcon('shield');
const Package = makePixIcon('package');
const Signpost = makePixIcon('signpost');
const Heart = makePixIcon('heart');
const ThumbsUp = makePixIcon('thumb');
const Hand = makePixIcon('wave');
const MessageCircle = makePixIcon('chat');

/* ============================== Grunddaten ============================== */

const DAY_LEN = 90;
type BranchType = 'pizza' | 'cafe' | 'eis' | 'burger' | 'sushi';
type ObjType =
  | 'table' | 'device' | 'counter' | 'drinks'
  | 'plant' | 'palm' | 'lamp' | 'neon' | 'poster' | 'aquarium' | 'jukebox'
  | 'arcade' | 'fountain' | 'statue' | 'rug' | 'bookshelf' | 'piano'
  | 'umbrella' | 'lights' | 'clock' | 'workbench' | 'bike' | 'boxes' | 'sign';
type Tool = { kind: 'none' } | { kind: 'build'; item: ObjType; sign?: string } | { kind: 'sell' };
type Mode = 'campaign' | 'sandbox';

interface Placed { x: number; y: number; floor: number; type: ObjType; sign?: string }
interface SignDesign { id: string; name: string; pixels: string[] }
const SIGN_VARIANTS = [
  { id: 'kueche', label: 'Küche', lines: ['KÜCHE'], bg: '#f7ead0', fg: '#9c2a20', cost: 35 },
  { id: 'personal', label: 'Nur Personal', lines: ['NUR', 'PERSONAL'], bg: '#2b1708', fg: '#ffd968', cost: 35 },
  { id: 'vip', label: 'VIP-Bereich', lines: ['VIP'], bg: '#3a1e4a', fg: '#ffd968', cost: 45 },
  { id: 'wc', label: 'WC', lines: ['WC'], bg: '#2e6f8e', fg: '#ffffff', cost: 30 },
  { id: 'ausgang', label: 'Ausgang', lines: ['AUSGANG', '>>>'], bg: '#2e5a2a', fg: '#ffffff', cost: 35 },
  { id: 'offen', label: 'Offen/Geschlossen', lines: ['OFFEN'], bg: '#f7ead0', fg: '#2e5a2a', cost: 30 },
];
const signLabel = (id: string | undefined, designs: SignDesign[]) =>
  SIGN_VARIANTS.find((v) => v.id === id)?.label ??
  designs.find((d) => d.id === id)?.name ?? 'Schild';
interface Pt { x: number; y: number; floor: number }
interface Dish { name: string; desc: string; price: number; bake: number; color: string }

const SIZES = [
  { name: 'Garage', cols: 12, rows: 9, floors: 1, cost: 0, unlock: 0 },
  { name: 'Kleine Filiale', cols: 16, rows: 11, floors: 1, cost: 500, unlock: 300 },
  { name: 'Restaurant', cols: 20, rows: 14, floors: 1, cost: 1500, unlock: 1500 },
  { name: 'Großes Restaurant', cols: 26, rows: 18, floors: 2, cost: 4000, unlock: 4000 },
  { name: 'Einkaufszentrum', cols: 34, rows: 22, floors: 3, cost: 9000, unlock: 9000 },
];

const TYPES: Record<BranchType, {
  name: string; deviceName: string; deviceEffect: string; unlock: number; premium: number;
  icon: LucideIcon; floorA: string; floorB: string; wall: string; accent: string; dishes: Dish[];
}> = {
  pizza: {
    name: 'Pizzeria', deviceName: 'Pizzaofen', deviceEffect: 'Backt 1 Pizza gleichzeitig', unlock: 0, premium: 0,
    icon: Pizza, floorA: '#ecd9ae', floorB: '#e0c894', wall: '#8e4430', accent: '#c93a2e',
    dishes: [
      { name: 'Margherita', desc: 'Tomate, Mozzarella, Basilikum', price: 8, bake: 0.85, color: '#3f7d3a' },
      { name: 'Salami', desc: 'Würzige Salami, viel Käse', price: 11, bake: 1, color: '#a52a21' },
      { name: 'Funghi', desc: 'Champignons, Kräuter', price: 10, bake: 1, color: '#8a6b4a' },
      { name: 'Diavolo', desc: 'Scharfe Salami, Chili, Honig', price: 12, bake: 1.15, color: '#d43a1e' },
      { name: 'Hawaii', desc: 'Ananas. Ja, wirklich.', price: 10, bake: 1, color: '#f2c531' },
    ],
  },
  cafe: {
    name: 'Café', deviceName: 'Kaffeemaschine', deviceEffect: 'Brüht Kaffee & Co.', unlock: 800, premium: 150,
    icon: Coffee, floorA: '#e8dcc8', floorB: '#d8c4a4', wall: '#6e4c34', accent: '#8a5a2e',
    dishes: [
      { name: 'Espresso', desc: 'Klein, stark, ehrlich', price: 3, bake: 0.5, color: '#3a2113' },
      { name: 'Cappuccino', desc: 'Mit Milchschaum-Herz', price: 5, bake: 0.7, color: '#c98a5e' },
      { name: 'Croissant', desc: 'Buttrig und blättrig', price: 4, bake: 0.6, color: '#e8a81c' },
      { name: 'Käsekuchen', desc: 'Omas Geheimrezept', price: 6, bake: 0.8, color: '#f2d98a' },
      { name: 'Frühstück', desc: 'Ei, Brot, Marmelade, Saft', price: 11, bake: 1.2, color: '#e86a1e' },
    ],
  },
  eis: {
    name: 'Eisdiele', deviceName: 'Eistheke', deviceEffect: 'Portioniert Eisbecher', unlock: 2000, premium: 250,
    icon: IceCreamCone, floorA: '#d8ecf2', floorB: '#bcdce8', wall: '#4a7a94', accent: '#e84a6f',
    dishes: [
      { name: 'Vanillebecher', desc: 'Mit warmer Schokosoße', price: 6, bake: 0.6, color: '#f7ead0' },
      { name: 'Erdbeerbecher', desc: 'Frische Erdbeeren', price: 7, bake: 0.7, color: '#e84a6f' },
      { name: 'Spaghetti-Eis', desc: 'Der Klassiker', price: 8, bake: 0.9, color: '#f2e3c2' },
      { name: 'Waffel Spezial', desc: 'Waffel, Eis, Sahne', price: 9, bake: 1, color: '#d99a4e' },
      { name: 'Milchshake', desc: 'Dick, kalt, lecker', price: 6, bake: 0.7, color: '#9ad1ff' },
    ],
  },
  burger: {
    name: 'Burger-Laden', deviceName: 'Grill', deviceEffect: 'Grillt Pattys auf den Punkt', unlock: 4000, premium: 400,
    icon: Beef, floorA: '#e0d0b0', floorB: '#cbb488', wall: '#54301f', accent: '#e86a1e',
    dishes: [
      { name: 'Classic Burger', desc: 'Rind, Salat, Haussoße', price: 10, bake: 1, color: '#8a5a2e' },
      { name: 'Cheeseburger', desc: 'Doppelt Käse', price: 12, bake: 1.1, color: '#f2a81c' },
      { name: 'Pommes', desc: 'Knusprig, mit Mayo', price: 5, bake: 0.7, color: '#f2c531' },
      { name: 'Veggie Burger', desc: 'Gemüse-Patty, Avocado', price: 11, bake: 1, color: '#4c9440' },
      { name: 'BBQ Tower', desc: 'Drei Pattys. Mutig.', price: 16, bake: 1.4, color: '#a52a21' },
    ],
  },
  sushi: {
    name: 'Sushi-Bar', deviceName: 'Sushi-Theke', deviceEffect: 'Rollt Maki & Nigiri', unlock: 7000, premium: 600,
    icon: Fish, floorA: '#d8e2d4', floorB: '#bcccb4', wall: '#2e4a3a', accent: '#2a8a7a',
    dishes: [
      { name: 'Maki Lachs', desc: '8 Stück, frisch gerollt', price: 12, bake: 0.9, color: '#f28a6a' },
      { name: 'Nigiri Set', desc: 'Lachs, Thunfisch, Garnele', price: 15, bake: 1, color: '#e86a5a' },
      { name: 'California Roll', desc: 'Avocado, Gurke, Sesam', price: 13, bake: 1, color: '#4c9440' },
      { name: 'Miso-Suppe', desc: 'Warm und wohltuend', price: 6, bake: 0.6, color: '#c98a5e' },
      { name: 'Sashimi Platte', desc: 'Für Kenner', price: 19, bake: 1.2, color: '#d64533' },
    ],
  },
};
const TYPE_KEYS = Object.keys(TYPES) as BranchType[];

interface ShopItem { type: ObjType; name: string; cost: number; effect: string; attract: number; icon: LucideIcon; wall?: boolean }
const DECO: ShopItem[] = [
  { type: 'plant', name: 'Pflanze', cost: 25, effect: '+2 Attraktivität', attract: 2, icon: Leaf },
  { type: 'palm', name: 'Große Palme', cost: 90, effect: '+5 Attraktivität', attract: 5, icon: Flower2 },
  { type: 'lamp', name: 'Lampe', cost: 35, effect: '+2 Attraktivität, Abendlicht', attract: 2, icon: Lamp },
  { type: 'neon', name: 'Neon-Schild', cost: 120, effect: '+6 Attraktivität, nur neben die Tür', attract: 6, icon: Lightbulb, wall: true },
  { type: 'poster', name: 'Wandposter', cost: 40, effect: '+3 Attraktivität, nur an Wände', attract: 3, icon: ImageIcon, wall: true },
  { type: 'clock', name: 'Wanduhr', cost: 55, effect: '+3 Attraktivität (Wand)', attract: 3, icon: Clock, wall: true },
  { type: 'lights', name: 'Lichterkette', cost: 70, effect: '+4 Attraktivität (Wand)', attract: 4, icon: Sparkles, wall: true },
  { type: 'rug', name: 'Teppich', cost: 60, effect: '+3 Attraktivität, begehbar', attract: 3, icon: Sparkles },
  { type: 'bookshelf', name: 'Bücherregal', cost: 110, effect: '+5 Attraktivität', attract: 5, icon: BookOpen },
  { type: 'aquarium', name: 'Aquarium', cost: 220, effect: '+8 Attraktivität', attract: 8, icon: Waves },
  { type: 'jukebox', name: 'Jukebox', cost: 180, effect: '+7 Attraktivität', attract: 7, icon: Music },
  { type: 'arcade', name: 'Arcade-Automat', cost: 200, effect: '+7 Attraktivität', attract: 7, icon: Gamepad2 },
  { type: 'umbrella', name: 'Terrassen-Schirm', cost: 80, effect: '+4 Attraktivität', attract: 4, icon: Umbrella },
  { type: 'fountain', name: 'Brunnen', cost: 300, effect: '+10 Attraktivität', attract: 10, icon: Waves },
  { type: 'statue', name: 'Statue', cost: 250, effect: '+9 Attraktivität', attract: 9, icon: Landmark },
  { type: 'piano', name: 'Klavier', cost: 350, effect: '+12 Attraktivität', attract: 12, icon: Music },
];
const BASE_SHOP: ShopItem[] = [
  { type: 'table', name: 'Tisch + Stühle', cost: 60, effect: 'Platz für 1 Gast', attract: 0, icon: UtensilsCrossed },
  { type: 'counter', name: 'Theke', cost: 90, effect: '+2 Attraktivität', attract: 2, icon: Store },
  { type: 'drinks', name: 'Getränkeautomat', cost: 150, effect: 'Gäste kaufen oft +5 €', attract: 1, icon: CupSoda },
];
const ALL_ITEMS: ShopItem[] = [...BASE_SHOP, ...DECO,
  { type: 'device', name: 'Gerät', cost: 180, effect: '', attract: 0, icon: Flame },
  { type: 'workbench', name: 'Werkbank', cost: 0, effect: 'Aus Garage-Zeiten', attract: 0, icon: Hammer },
  { type: 'bike', name: 'Fahrrad', cost: 0, effect: 'Dein altes Rad', attract: 1, icon: Sparkles },
  { type: 'boxes', name: 'Kartons', cost: 0, effect: 'Noch nicht ausgepackt', attract: 0, icon: Store },
  { type: 'sign', name: 'Schild', cost: 35, effect: 'Trennt Bereiche ab', attract: 1, icon: Signpost },
];
const itemOf = (t: ObjType) => ALL_ITEMS.find((i) => i.type === t)!;
const attractOf = (t: ObjType) => itemOf(t).attract;

const WAGES = { cook: 45, waiter: 35, manager: 90, security: 55 };
const HIRE_FEE = { cook: 30, waiter: 20, manager: 80, security: 40 };
type Role = keyof typeof WAGES;

/* Handgepixelte Menschen: EINE Grundfigur (20x19 Pixel, großer Kopf, kleiner
   Körper, dunkelbraune Outline) mit festen Frisuren + Farbvarianten.
   K=Outline S=Haut s=Hautschatten H=Haar h=Haarschatten E=Auge M=Mund C=Wange
   T=Oberteil t=Oberteil-Schatten P=Hose O=Schuh W=Weiß A=Schürze R=Rot
   B=Mütze N=Anzug. Lauf-Frames ändern NUR Arme/Beine, Kopf/Kleidung bleiben. */
type HairStyle = 'short' | 'long' | 'bald' | 'cap' | 'ponytail' | 'beard';
type PersonRole = 'guest' | 'cook' | 'waiter' | 'manager' | 'security';
const LOOKS: {
  skin: string; skinShade: string; hair: string; hairDark: string;
  shirt: string; shirtDark: string; pants: string; style: HairStyle;
}[] = [
  { skin: '#f2c094', skinShade: '#d99a68', hair: '#3a2415', hairDark: '#241207', shirt: '#c93a2e', shirtDark: '#9c2a20', pants: '#2e4057', style: 'short' },
  { skin: '#8a5a3b', skinShade: '#6e452a', hair: '#14100c', hairDark: '#000000', shirt: '#3f7d3a', shirtDark: '#2e5a2a', pants: '#4a3220', style: 'long' },
  { skin: '#f7d7b0', skinShade: '#e0b184', hair: '#c98a2d', hairDark: '#9c6620', shirt: '#e8a81c', shirtDark: '#b87e12', pants: '#6b2d4a', style: 'ponytail' },
  { skin: '#c98a5e', skinShade: '#a86e42', hair: '#5a3a1e', hairDark: '#3a2415', shirt: '#2e6f8e', shirtDark: '#1e4a66', pants: '#333333', style: 'beard' },
  { skin: '#f2c094', skinShade: '#d99a68', hair: '#7a7a7a', hairDark: '#55504a', shirt: '#7a4a9e', shirtDark: '#5a3478', pants: '#2e4057', style: 'bald' },
  { skin: '#6e452a', skinShade: '#54301f', hair: '#0d0d0d', hairDark: '#000000', shirt: '#e6e0d0', shirtDark: '#c9bfa4', pants: '#8a3a2a', style: 'cap' },
  { skin: '#f7d7b0', skinShade: '#e0b184', hair: '#a52a21', hairDark: '#7e1e14', shirt: '#2a8a7a', shirtDark: '#1e665a', pants: '#3a3a5a', style: 'long' },
  { skin: '#d9a066', skinShade: '#b87e42', hair: '#241812', hairDark: '#120a06', shirt: '#d46a9e', shirtDark: '#a84a78', pants: '#2e5a3a', style: 'short' },
];

function personRows(style: HairStyle, role: PersonRole, frame: number, seated: boolean): string[] {
  const hair = role === 'cook' ? 'hat' : role === 'security' ? 'cap'
    : role === 'waiter' && style === 'cap' ? 'short' : style;
  const tail = hair === 'ponytail';
  const rows: string[] = [];
  // Kopf (immer gleich groß, gleiche Outline)
  if (hair === 'hat') rows.push(
    '......KKKKKKKK......',
    '.....KWWWWWWWWK.....',
    '....KWWWWWWWWWWK....',
    '.....KWWWWWWWWK.....',
    '.....KSSSSSSSSK.....',
  );
  else if (hair === 'bald') rows.push(
    '......KKKKKKKK......',
    '.....KSSSSSSSSK.....',
    '.....KSWSSSSSSK.....',
    '.....KSSSSSSSSK.....',
    '.....KSSSSSSSSK.....',
  );
  else if (hair === 'cap') rows.push(
    '......KKKKKKKK......',
    '.....KBBBBBBBBK.....',
    '....KBBBBBBBBBBK....',
    '.....KSSSSSSSSK.....',
    '.....KSSSSSSSSK.....',
  );
  else rows.push(
    '......KKKKKKKK......',
    tail ? '.....KHHHHHHHHK..K..' : '.....KHHHHHHHHK.....',
    tail ? '.....KHHhHHHHhK.KK..' : '.....KHHhHHHHhK.....',
    tail ? '.....KHSSSSSSHK.KK..' : '.....KHSSSSSSHK.....',
    hair === 'long' ? '.....KHSSSSSSHK.....'
      : tail ? '.....KSSSSSSSSK.KK..' : '.....KSSSSSSSSK.....',
  );
  // Gesicht: zwei Augen, kleiner Mund, Wangen-Pixel (immer an gleicher Stelle)
  rows.push(
    hair === 'long' ? '.....KHSESSESHK.....'
      : tail ? '.....KSSESSESSK.KK..' : '.....KSSESSESSK.....',
    hair === 'beard' ? '.....KShhMMhhSK.....'
      : hair === 'long' ? '.....KHCSSMSCHK.....'
      : tail ? '.....KCSSMMSSCK.KK..' : '.....KCSSMMSSCK.....',
    hair === 'beard' ? '......KhhhhhhK......'
      : hair === 'long' ? '.....KHKSSSSKHK.....'
      : tail ? '......KSSSSSSK..KK..' : '......KSSSSSSK......',
    hair === 'long' ? '.....KH.KSSK.HK.....'
      : tail ? '........KSSK...KK...' : '........KSSK........',
  );
  // Körper: Kleidung klar erkennbar (Kochjacke, Kellner-Schürze, Anzug+Krawatte)
  const detail: Record<PersonRole, string[]> = {
    guest: ['TTTTTTTTTT', 'tttttttttt', 'TtTTTTTTtT', 'TTTTTTTTTT'],
    cook: ['WWWRRRRWWW', 'WWWWKKWWWW', 'WWWWKKWWWW', 'WWWWWWWWWW'],
    waiter: ['WWWRRRRWWW', 'WWWWWWWWWW', 'AAAAAAAAAA', 'AAAAAAAAAA'],
    manager: ['NNNWRRWNNN', 'NNNNRRNNNN', 'NNNNRRNNNN', 'NNNNNNNNNN'],
    security: ['NNNNYYNNNN', 'NNNNAANNNN', 'NNNNNNNNNN', 'NNNYYYYNNN'],
  };
  const top = role === 'guest' ? 'TTTTTTTTTT' : role === 'manager' || role === 'security' ? 'NNNNNNNNNN' : 'WWWWWWWWWW';
  const bottom = role === 'guest' ? 'TTTTTTTT' : role === 'manager' || role === 'security' ? 'NNNNNNNN'
    : role === 'waiter' ? 'AAAAAAAA' : 'WWWWWWWW';
  rows.push(`..KTK${top}KTK..`);
  const armL = seated || frame === 0 ? ['T', 'T', 'S', 'S'] : frame === 1 ? ['T', 'S', 'S', '.'] : ['T', 'T', 'T', 'S'];
  const armR = seated || frame === 0 ? ['T', 'T', 'S', 'S'] : frame === 1 ? ['T', 'T', 'T', 'S'] : ['T', 'S', 'S', '.'];
  detail[role].forEach((d, i) => rows.push(`..K${armL[i]}K${d}K${armR[i]}K..`));
  const handL = !seated && frame === 1 ? '.' : 'S';
  const handR = !seated && frame === 2 ? '.' : 'S';
  rows.push(`..K${handL}KK${bottom}KK${handR}K..`);
  // Beine: nur hier unterscheiden sich die Lauf-Frames
  if (seated) rows.push(
    '....KPPPPPPPPPPK....',
    '....KPPPK..KPPPK....',
    '....KPPPK..KPPPK....',
    '...KOOOOK..KOOOOK...',
  );
  else if (frame === 1) rows.push(
    '....KPPPPKKPPPPK....',
    '....KPPPPK.KPPK.....',
    '....KPPPPK.KOOK.....',
    '...KOOOOOK..........',
  );
  else if (frame === 2) rows.push(
    '....KPPPPKKPPPPK....',
    '.....KPPK.KPPPPK....',
    '.....KOOK.KPPPPK....',
    '..........KOOOOOK...',
  );
  else rows.push(
    '....KPPPPKKPPPPK....',
    '....KPPPPKKPPPPK....',
    '.....KPPPKKPPPK.....',
    '....KOOOOKKOOOOK....',
  );
  return rows;
}

const key = (x: number, y: number, f: number) => `${x},${y},${f}`;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const fmt = (n: number) => `${Math.round(n).toLocaleString('de-DE')} €`;

/* ============================== Spielstand ============================== */

interface Branch {
  id: number; name: string; type: BranchType; size: number;
  objects: Placed[]; staff: Record<Role, number>;
  prices: Record<string, number>; earned: number;
  ratingSum: number; ratingCount: number; open: boolean; passiveAcc: number;
  office: boolean; storage: number; supplies: number;
}
const storageCap = (b: Branch) => [0, 10, 20, 35][clamp(b.storage || 0, 0, 3)];
interface GameEvent {
  kind: string; title: string; desc: string; firm: string; cost: number; dur: number;
  state: 'open' | 'repairing' | 'ignored'; t: number; deviceKey: string | null;
}
interface Game {
  mode: Mode; money: number; day: number; dayTime: number; totalTime: number;
  branches: Branch[]; activeId: number; claimed: string[];
  totalEarned: number; served: number; customersServed: number; lost: number;
  dayIncome: number; lastFinance: string; spawnT: number; eventT: number; nextId: number;
  tutorialStep: number; tutorialDone: boolean; lastEventKind: string | null;
  tut: { table: boolean; device: boolean; deco: boolean; hired: boolean };
  signDesigns: SignDesign[];
}

const sizeOf = (b: Branch) => SIZES[b.size];
const doorX = (b: Branch) => Math.floor(sizeOf(b).cols / 2);
const stairPos = (b: Branch) => ({ x: sizeOf(b).cols - 2, y: 2 });
const countObj = (b: Branch, t: ObjType) => b.objects.filter((o) => o.type === t).length;
const attractiveness = (b: Branch) => b.objects.reduce((s, o) => s + attractOf(o.type), 0);
const branchRating = (b: Branch) => (b.ratingCount ? b.ratingSum / b.ratingCount : 0);
const avgPrice = (b: Branch) => {
  const d = TYPES[b.type].dishes;
  return d.reduce((s, x) => s + (b.prices[x.name] ?? x.price), 0) / d.length;
};
const wagesOf = (b: Branch) => b.staff.cook * WAGES.cook + b.staff.waiter * WAGES.waiter + b.staff.manager * WAGES.manager + (b.staff.security || 0) * WAGES.security;
const rentOf = (b: Branch) => [10, 40, 90, 200, 450][b.size];
const activeBranch = (g: Game) => g.branches.find((b) => b.id === g.activeId) ?? g.branches[0];
const empireLevel = (g: Game) => [0, 800, 2000, 4000, 7000, 12000].filter((t) => g.totalEarned >= t).length;
const typeUnlocked = (g: Game, t: BranchType) => g.mode === 'sandbox' || g.totalEarned >= TYPES[t].unlock;
const sizeUnlocked = (g: Game, s: number) => g.mode === 'sandbox' || g.totalEarned >= SIZES[s].unlock;
const passiveRate = (b: Branch) => // € pro Sekunde mit Manager
  (countObj(b, 'table') * 0.055 + countObj(b, 'device') * 0.05) * (avgPrice(b) / 10) * 0.6;

function starterObjects(type: BranchType, size: number, rich: boolean): Placed[] {
  const s = SIZES[size];
  const objs: Placed[] = [];
  const add = (x: number, y: number, floor: number, t: ObjType) => {
    if (x >= 1 && x < s.cols - 1 && y >= 1 && y < s.rows - 1 && floor < s.floors &&
        !objs.some((o) => o.x === x && o.y === y && o.floor === floor) &&
        !(x === s.cols - 2 && y === 2)) objs.push({ x, y, floor, type: t });
  };
  if (size === 0) {
    add(2, 2, 0, 'device'); add(4, 2, 0, 'counter'); add(5, 5, 0, 'table');
    add(9, 2, 0, 'boxes'); add(9, 6, 0, 'bike'); add(1, 6, 0, 'plant'); add(1, 2, 0, 'workbench');
    return objs;
  }
  const devices = rich ? 3 : size >= 3 ? 2 : 1;
  for (let i = 0; i < devices; i++) add(2 + i * 2, 2, 0, 'device');
  add(2 + devices * 2, 2, 0, 'counter'); add(3 + devices * 2, 2, 0, 'counter');
  add(s.cols - 3, 2, 0, 'drinks');
  for (let f = 0; f < s.floors; f++) {
    const tablesX = rich ? Math.floor((s.cols - 6) / 3) : Math.min(4, Math.floor((s.cols - 6) / 3));
    const rowsT = rich ? Math.floor((s.rows - 7) / 3) : 2;
    for (let i = 0; i < tablesX; i++) for (let j = 0; j < rowsT; j++)
      add(3 + i * 3, 5 + j * 3, f, 'table');
    add(1, s.rows - 2, f, rich ? 'palm' : 'plant');
    add(s.cols - 2, s.rows - 2, f, 'lamp');
    if (rich) { add(1, 4, f, 'aquarium'); add(s.cols - 2, 5, f, 'jukebox'); add(2, s.rows - 2, f, 'rug'); }
    if (f > 0) { add(2, 2, f, 'counter'); add(4, 2, f, 'device'); }
  }
  void type;
  return objs;
}

function makeBranch(id: number, name: string, type: BranchType, size: number, rich = false, empty = false): Branch {
  const prices: Record<string, number> = {};
  TYPES[type].dishes.forEach((d) => { prices[d.name] = d.price; });
  return {
    id, name, type, size, objects: empty ? [] : starterObjects(type, size, rich),
    staff: !empty && rich ? { cook: 2, waiter: 2, manager: 0, security: 0 } : { cook: 0, waiter: 0, manager: 0, security: 0 },
    prices, earned: 0, ratingSum: 0, ratingCount: 0, open: size !== 0 || rich, passiveAcc: 0,
    office: false, storage: 0, supplies: 0,
  };
}

function newCampaign(): Game {
  const garage = makeBranch(1, 'Garage bei Mama & Papa', 'pizza', 0);
  garage.open = false;
  return {
    mode: 'campaign', money: 5000, day: 1, dayTime: 0, totalTime: 0,
    branches: [garage], activeId: 1, claimed: [],
    totalEarned: 0, served: 0, customersServed: 0, lost: 0,
    dayIncome: 0, lastFinance: 'Noch kein Tag abgeschlossen.',
    spawnT: 2, eventT: 300, nextId: 100, lastEventKind: null,
    tutorialStep: 0, tutorialDone: false,
    tut: { table: false, device: false, deco: false, hired: false },
    signDesigns: [],
  };
}
function newSandbox(): Game {
  const mall = makeBranch(1, 'Sandbox-Einkaufszentrum', 'pizza', 4, false, true);
  return {
    mode: 'sandbox', money: 999999, day: 1, dayTime: 0, totalTime: 0,
    branches: [mall], activeId: 1, claimed: [],
    totalEarned: 0, served: 0, customersServed: 0, lost: 0,
    dayIncome: 0, lastFinance: 'Sandbox: keine Kosten, kein Bankrott.',
    spawnT: 1, eventT: 1200, nextId: 100, lastEventKind: null,
    tutorialStep: 99, tutorialDone: true,
    tut: { table: true, device: true, deco: true, hired: true },
    signDesigns: [],
  };
}

/* ============================== Laufzeit (aktive Filiale) ============================== */

type CustState = 'waitingSeat' | 'toTable' | 'ordering' | 'waitingFood' | 'eating' | 'waitingPay' | 'leaving';
type GuestKind = 'normal' | 'vielfrass' | 'rich';
interface Customer {
  id: number; x: number; y: number; floor: number; path: Pt[]; dest: Pt; kind: GuestKind;
  state: CustState; look: number; phase: number; moving: boolean;
  tableKey: string | null; seatKey: string | null; dish: string | null; orderId: number | null;
  waiterId: number | null; timer: number; patience: number; maxPatience: number; waitTime: number; bill: number;
}
interface Order {
  id: number; customerId: number; dish: string;
  status: 'queue' | 'cooking' | 'ready' | 'delivering' | 'done' | 'cancelled';
  deviceKey: string | null; cookId: number | null; waiterId: number | null;
  t: number; dur: number; readyAt: number;
}
interface StaffEnt {
  id: number; role: 'cook' | 'waiter' | 'security'; x: number; y: number; floor: number;
  path: Pt[]; dest: Pt; state: string; phase: number; moving: boolean; home: Pt;
  customerId: number | null; orderId: number | null; timer: number; look: number;
}
interface Runtime {
  customers: Customer[]; orders: Order[]; staff: StaffEnt[];
  deviceBusy: Record<string, number>;
  floats: { x: number; y: number; floor: number; text: string; color: string; t: number }[];
  hearts: { x: number; y: number; floor: number; t: number; vx: number }[];
  event: GameEvent | null;
  ingredientsOut: number;
}
const emptyRuntime = (): Runtime => ({ customers: [], orders: [], staff: [], deviceBusy: {}, floats: [], hearts: [], event: null, ingredientsOut: 0 });

const objAt = (b: Branch, x: number, y: number, f: number) => b.objects.find((o) => o.x === x && o.y === y && o.floor === f);
function walkable(b: Branch, x: number, y: number, f: number): boolean {
  const s = sizeOf(b);
  if (f < 0 || f >= s.floors) return false;
  if (f === 0 && x === doorX(b) && (y === s.rows - 1 || y === s.rows)) return true;
  if (x < 1 || x > s.cols - 2 || y < 1 || y > s.rows - 2) return false;
  const o = objAt(b, x, y, f);
  return !o || o.type === 'rug';
}
function findPath(b: Branch, sx: number, sy: number, sf: number, tx: number, ty: number, tf: number): Pt[] {
  const s = sizeOf(b);
  const start: Pt = { x: clamp(Math.round(sx), 0, s.cols - 1), y: clamp(Math.round(sy), 0, s.rows), floor: sf };
  if (start.x === tx && start.y === ty && sf === tf) return [];
  if (!walkable(b, tx, ty, tf)) return [];
  const stair = stairPos(b);
  const prev = new Map<string, string>();
  const nodes = new Map<string, Pt>([[key(start.x, start.y, sf), start]]);
  const queue: Pt[] = [start];
  while (queue.length) {
    const cur = queue.shift()!;
    if (cur.x === tx && cur.y === ty && cur.floor === tf) break;
    const nexts: Pt[] = [
      { x: cur.x + 1, y: cur.y, floor: cur.floor }, { x: cur.x - 1, y: cur.y, floor: cur.floor },
      { x: cur.x, y: cur.y + 1, floor: cur.floor }, { x: cur.x, y: cur.y - 1, floor: cur.floor },
    ];
    if (cur.x === stair.x && cur.y === stair.y) {
      nexts.push({ x: cur.x, y: cur.y, floor: cur.floor + 1 }, { x: cur.x, y: cur.y, floor: cur.floor - 1 });
    }
    for (const n of nexts) {
      const k = key(n.x, n.y, n.floor);
      if (nodes.has(k) || !walkable(b, n.x, n.y, n.floor)) continue;
      nodes.set(k, n); prev.set(k, key(cur.x, cur.y, cur.floor)); queue.push(n);
    }
  }
  if (!nodes.has(key(tx, ty, tf))) return [];
  const path: Pt[] = [];
  let k = key(tx, ty, tf);
  while (k !== key(start.x, start.y, sf)) {
    path.unshift(nodes.get(k)!);
    k = prev.get(k)!;
    if (!k) break;
  }
  return path;
}
function freeTileNear(b: Branch, cx: number, cy: number, f: number, taken: Set<string>): Pt {
  for (let r = 0; r < 8; r++) {
    for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) {
      const x = cx + dx, y = cy + dy;
      if (walkable(b, x, y, f) && !taken.has(key(x, y, f))) return { x, y, floor: f };
    }
  }
  return { x: doorX(b), y: sizeOf(b).rows - 2, floor: 0 };
}
function makeStaffEntities(g: Game, b: Branch): StaffEnt[] {
  const taken = new Set<string>();
  const ents: StaffEnt[] = [];
  const device = b.objects.find((o) => o.type === 'device');
  for (let i = 0; i < b.staff.cook; i++) {
    const home = freeTileNear(b, device ? device.x : 3, device ? device.y + 1 : 3, device?.floor ?? 0, taken);
    taken.add(key(home.x, home.y, home.floor));
    ents.push({ id: g.nextId++, role: 'cook', x: home.x, y: home.y, floor: home.floor, path: [], dest: home, state: 'idle', phase: i * 2, moving: false, home, customerId: null, orderId: null, timer: 0, look: i % LOOKS.length });
  }
  for (let i = 0; i < b.staff.waiter; i++) {
    const home = freeTileNear(b, doorX(b) - 2 + i, sizeOf(b).rows - 3, 0, taken);
    taken.add(key(home.x, home.y, home.floor));
    ents.push({ id: g.nextId++, role: 'waiter', x: home.x, y: home.y, floor: home.floor, path: [], dest: home, state: 'idle', phase: i * 3, moving: false, home, customerId: null, orderId: null, timer: 0, look: (i + 3) % LOOKS.length });
  }
  for (let i = 0; i < (b.staff.security || 0); i++) {
    const home = freeTileNear(b, doorX(b) + 2 + i, sizeOf(b).rows - 3, 0, taken);
    taken.add(key(home.x, home.y, home.floor));
    ents.push({ id: g.nextId++, role: 'security', x: home.x, y: home.y, floor: home.floor, path: [], dest: home, state: 'idle', phase: i * 2, moving: false, home, customerId: null, orderId: null, timer: 2, look: (i + 1) % LOOKS.length });
  }
  return ents;
}

interface Fx { coin: () => void; ding: () => void; pop: () => void; alarm: () => void; message: (s: string) => void }

function moveEnt(b: Branch, e: { x: number; y: number; floor: number; path: Pt[]; dest: Pt; moving: boolean; phase: number }, dt: number, speed: number): boolean {
  if (!e.path.length) { e.moving = false; return true; }
  let t = e.path[0];
  if (t.floor !== e.floor) { e.floor = t.floor; e.path.shift(); if (!e.path.length) { e.moving = false; return true; } t = e.path[0]; }
  const blocker = objAt(b, t.x, t.y, t.floor);
  if (blocker && blocker.type !== 'rug' && !(t.x === Math.round(e.x) && t.y === Math.round(e.y))) {
    const re = findPath(b, e.x, e.y, e.floor, e.dest.x, e.dest.y, e.dest.floor);
    if (re.length) e.path = re; else { e.moving = false; return false; }
    t = e.path[0];
    if (!t) { e.moving = false; return true; }
    if (t.floor !== e.floor) { e.floor = t.floor; e.path.shift(); return e.path.length === 0; }
  }
  const dx = t.x - e.x, dy = t.y - e.y;
  const dist = Math.hypot(dx, dy);
  const step = speed * dt;
  e.moving = true; e.phase += dt * 11;
  if (dist <= step) { e.x = t.x; e.y = t.y; e.path.shift(); }
  else { e.x += (dx / dist) * step; e.y += (dy / dist) * step; }
  return e.path.length === 0;
}
function goTo(b: Branch, e: { x: number; y: number; floor: number; path: Pt[]; dest: Pt }, tx: number, ty: number, tf: number): boolean {
  const path = findPath(b, e.x, e.y, e.floor, tx, ty, tf);
  if (!path.length && !(Math.round(e.x) === tx && Math.round(e.y) === ty && e.floor === tf)) return false;
  e.dest = { x: tx, y: ty, floor: tf }; e.path = path;
  return true;
}
function adjacentSpots(b: Branch, x: number, y: number, f: number): Pt[] {
  return [[0, 1], [1, 0], [-1, 0], [0, -1]]
    .map(([dx, dy]) => ({ x: x + dx, y: y + dy, floor: f }))
    .filter((p) => walkable(b, p.x, p.y, p.floor));
}
function assignTable(b: Branch, rt: Runtime, c: Customer): boolean {
  const taken = new Set(rt.customers.map((o) => o.tableKey).filter(Boolean));
  const claimedSeats = new Set(rt.customers.filter((o) => o.id !== c.id).map((o) => o.seatKey).filter(Boolean));
  const tables = b.objects.filter((o) => o.type === 'table' && !taken.has(key(o.x, o.y, o.floor)))
    .sort((a, z) => (Math.abs(a.x - c.x) + Math.abs(a.y - c.y) + Math.abs(a.floor - c.floor) * 8) -
                    (Math.abs(z.x - c.x) + Math.abs(z.y - c.y) + Math.abs(z.floor - c.floor) * 8));
  for (const t of tables) {
    for (const s of adjacentSpots(b, t.x, t.y, t.floor)) {
      if (claimedSeats.has(key(s.x, s.y, s.floor))) continue;
      const path = findPath(b, c.x, c.y, c.floor, s.x, s.y, s.floor);
      if (path.length || (Math.round(c.x) === s.x && Math.round(c.y) === s.y && c.floor === s.floor)) {
        c.tableKey = key(t.x, t.y, t.floor); c.seatKey = key(s.x, s.y, s.floor);
        c.dest = s; c.path = path;
        return true;
      }
    }
  }
  return false;
}
function startLeaving(b: Branch, c: Customer) {
  c.state = 'leaving'; c.tableKey = null; c.seatKey = null; c.waiterId = null;
  const s = sizeOf(b);
  goTo(b, c, doorX(b), s.rows, 0);
}
function cancelOrder(rt: Runtime, c: Customer) {
  if (c.orderId == null) return;
  const o = rt.orders.find((x) => x.id === c.orderId);
  if (o) {
    o.status = 'cancelled';
    if (o.deviceKey) delete rt.deviceBusy[o.deviceKey];
    for (const st of rt.staff) if (st.orderId === o.id) { st.orderId = null; st.state = 'idle'; st.path = []; }
  }
  c.orderId = null;
}
function chooseDish(b: Branch): Dish {
  const dishes = TYPES[b.type].dishes;
  let total = 0;
  const weights = dishes.map((d) => {
    const w = 10 / (1 + Math.max(0, (b.prices[d.name] ?? d.price) - d.price) * 0.15);
    total += w; return w;
  });
  let r = Math.random() * total;
  for (let i = 0; i < dishes.length; i++) { r -= weights[i]; if (r <= 0) return dishes[i]; }
  return dishes[0];
}
function triggerIngredients(g: Game, rt: Runtime, fx: Fx) {
  const b = activeBranch(g);
  if (b.supplies > 0) {
    b.supplies -= 1;
    rt.ingredientsOut = 0;
    fx.message('Keine Zutaten mehr! Vorrats-Paket benutzt, Zutaten wieder da!');
    rt.floats.push({ x: doorX(b), y: sizeOf(b).rows - 4, floor: 0, text: 'Vorrats-Paket benutzt!', color: '#9ad1ff', t: 0 });
    fx.ding();
  } else if (rt.ingredientsOut <= 0) {
    rt.ingredientsOut = 60;
    fx.alarm();
    fx.message('Keine Zutaten mehr! Die Küche steht still – 1 Minute warten oder nächstes Mal Vorrats-Pakete in der Abstellkammer lagern!');
  }
}
function createOrder(g: Game, rt: Runtime, c: Customer, fx: Fx) {
  const branch = activeBranch(g);
  const dish = c.kind === 'rich' || c.kind === 'vielfrass'
    ? [...TYPES[branch.type].dishes].sort((a, z) => (branch.prices[z.name] ?? z.price) - (branch.prices[a.name] ?? a.price))[0]
    : chooseDish(branch);
  c.dish = dish.name;
  const order: Order = { id: g.nextId++, customerId: c.id, dish: dish.name, status: 'queue', deviceKey: null, cookId: null, waiterId: null, t: 0, dur: 0, readyAt: 0 };
  rt.orders.push(order); c.orderId = order.id;
  c.state = 'waitingFood';
  const b = activeBranch(g);
  c.patience = 55 + attractiveness(b) * 1.5; c.maxPatience = c.patience;
  fx.pop();
}
function payCustomer(g: Game, rt: Runtime, c: Customer, fx: Fx) {
  const b = activeBranch(g);
  g.money += c.bill; g.dayIncome += c.bill; g.totalEarned += c.bill; b.earned += c.bill;
  g.customersServed += 1;
  const score = clamp(5 - c.waitTime / 18 - Math.max(0, avgPrice(b) - 12) * 0.1 + attractiveness(b) * 0.03, 1, 5);
  b.ratingSum += Math.round(score * 2) / 2; b.ratingCount += 1;
  rt.floats.push({ x: c.x, y: c.y - 1.2, floor: c.floor, text: `+${c.bill} €`, color: '#ffd968', t: 0 });
  if (c.kind === 'rich') {
    rt.floats.push({ x: c.x, y: c.y - 1.9, floor: c.floor, text: '+300 € Trinkgeld!', color: '#ffe08a', t: 0 });
    fx.message('Ein reicher Gast! +300 € Trinkgeld obendrauf!');
  }
  for (let i = 0; i < Math.round(score); i++)
    rt.hearts.push({ x: c.x + rand(-0.35, 0.35), y: c.y - 0.9, floor: c.floor, t: i * -0.15, vx: rand(-0.15, 0.15) });
  fx.coin();
  c.orderId = null;
  startLeaving(b, c);
}

const EVENT_DEFS = [
  { kind: 'water', title: 'Wasserrohrbruch!', desc: 'Wasser läuft über den Boden, Gäste werden ungeduldig.', firm: 'Klempner', cost: 120, dur: 12 },
  { kind: 'power', title: 'Stromausfall!', desc: 'Das Licht flackert, die Küche arbeitet nur noch langsam.', firm: 'Elektriker', cost: 100, dur: 10 },
  { kind: 'device', title: 'Gerät kaputt!', desc: 'Ein Küchengerät ist ausgefallen und blockiert.', firm: 'Reparaturdienst', cost: 150, dur: 14 },
  { kind: 'fridge', title: 'Kühlschrank warm!', desc: 'Die Kühlung streikt, Zutaten verderben.', firm: 'Kältetechniker', cost: 130, dur: 12 },
  { kind: 'pests', title: 'Schädlinge gesichtet!', desc: 'Gäste ekeln sich und bleiben weg.', firm: 'Kammerjäger', cost: 90, dur: 10 },
  { kind: 'fire', title: 'Rauch in der Küche!', desc: 'Es qualmt gewaltig. Keine neuen Gäste!', firm: 'Feuerwehr / Brandschutz', cost: 180, dur: 12 },
  { kind: 'toilet', title: 'Klo verstopft!', desc: 'Übler Geruch, Gäste werden ungeduldig.', firm: 'Klempner / Sanitär', cost: 80, dur: 9 },
];

function tick(g: Game, rt: Runtime, dt: number, fx: Fx) {
  const b = activeBranch(g);
  const s = sizeOf(b);
  g.totalTime += dt; g.dayTime += dt;
  if (g.dayTime >= DAY_LEN) {
    g.dayTime -= DAY_LEN;
    let wages = 0, rent = 0;
    if (g.mode === 'campaign') {
      wages = g.branches.reduce((sum, x) => sum + wagesOf(x), 0);
      rent = g.branches.reduce((sum, x) => sum + rentOf(x), 0);
      g.money -= wages + rent;
    }
    g.lastFinance = `Tag ${g.day}: Einnahmen ${fmt(g.dayIncome)}, Lohn ${fmt(wages)}, Miete ${fmt(rent)}, Gewinn ${fmt(g.dayIncome - wages - rent)}.`;
    fx.message(`Tag ${g.day} vorbei! ${g.lastFinance} Willkommen an Tag ${g.day + 1}.`);
    g.day += 1; g.dayIncome = 0;
  }
  rt.floats = rt.floats.filter((f) => (f.t += dt) < 1.6);
  rt.hearts = rt.hearts.filter((h) => (h.t += dt) < 1.4);

  // Passive Manager-Filialen
  for (const br of g.branches) {
    if (br.id === g.activeId || !br.open || br.staff.manager === 0) continue;
    const gain = passiveRate(br) * dt;
    br.passiveAcc += gain; g.money += gain; g.dayIncome += gain; g.totalEarned += gain; br.earned += gain;
    if (g.tutorialDone && g.day > 3 && Math.random() < dt * 0.0005) {
      const pool = EVENT_DEFS.filter((d) => d.kind !== g.lastEventKind);
      const def = pool[Math.floor(Math.random() * pool.length)];
      g.lastEventKind = def.kind;
      const cost = g.mode === 'sandbox' ? 0 : def.cost;
      g.money -= cost;
      fx.message(`Meldung aus „${br.name}“: ${def.title} Der Manager hat den ${def.firm} beauftragt (${fmt(cost)}).`);
    }
  }

  // Event-Logik
  const ev = rt.event;
  if (ev) {
    if (ev.state !== 'open') {
      ev.t -= dt;
      if (ev.t <= 0) {
        fx.message(`Problem behoben: ${ev.title} Alles läuft wieder normal.`);
        rt.event = null;
      }
    }
  } else if (b.open && g.served > 0 && g.tutorialDone && g.day > 3) {
    // Notfälle sind selten: Schonzeit in Tutorial + ersten 3 Tagen, danach
    // mehrere Spieltage Abklingzeit (kleine Filiale/Sandbox noch seltener),
    // nie derselbe Notfall zweimal in Folge.
    g.eventT -= dt;
    if (g.eventT <= 0) {
      g.eventT = g.mode === 'sandbox' ? rand(1000, 1500)
        : b.size <= 1 ? rand(450, 650)
        : b.size === 2 ? rand(380, 560)
        : rand(320, 480);
      const pool = EVENT_DEFS.filter((d) => d.kind !== g.lastEventKind);
      const def = pool[Math.floor(Math.random() * pool.length)];
      g.lastEventKind = def.kind;
      const device = b.objects.find((o) => o.type === 'device');
      rt.event = { ...def, state: 'open', t: 0, deviceKey: def.kind === 'device' && device ? key(device.x, device.y, device.floor) : null };
      fx.alarm();
      fx.message(`Notfall in „${b.name}“: ${def.title} Beauftrage den ${def.firm}!`);
    }
  }
  const evActive = !!rt.event;
  if (rt.ingredientsOut > 0) {
    rt.ingredientsOut -= dt;
    if (rt.ingredientsOut <= 0) {
      rt.ingredientsOut = 0;
      fx.ding();
      fx.message('Zutaten sind wieder da! Die Küche läuft wieder.');
    }
  }
  const cookFactor = rt.ingredientsOut > 0 ? 0 : rt.event?.kind === 'power' ? 0.25 : rt.event?.kind === 'fridge' ? 0.6 : 1;
  const patienceFactor = rt.event && ['water', 'toilet', 'fire'].includes(rt.event.kind) ? 2.2 : 1;

  // Neue Gäste
  const tables = countObj(b, 'table');
  const waiting = rt.customers.filter((c) => c.state === 'waitingSeat').length;
  g.spawnT -= dt;
  if (g.spawnT <= 0) {
    const interval = clamp(8 - attractiveness(b) * 0.08 - (branchRating(b) - 3) * 0.6 + Math.max(0, avgPrice(b) - 11) * 0.4, 2.4, 12);
    g.spawnT = interval * rand(0.75, 1.25) * (rt.event?.kind === 'pests' ? 2 : 1);
    if (b.open && g.dayTime < 72 && tables > 0 && countObj(b, 'device') > 0 && rt.customers.length < tables + 3 && waiting < 3 &&
        rt.event?.kind !== 'fire') {
      const roll = Math.random();
      const kind: GuestKind =
        g.served >= 3 && !rt.customers.some((o) => o.kind === 'vielfrass') && roll < 0.035 ? 'vielfrass'
        : roll >= 0.035 && roll < 0.043 ? 'rich' : 'normal';
      const c: Customer = {
        id: g.nextId++, kind, x: doorX(b), y: s.rows + 0.4, floor: 0, path: [], dest: { x: doorX(b), y: s.rows - 2, floor: 0 },
        state: 'waitingSeat', look: Math.floor(Math.random() * LOOKS.length), phase: rand(0, 6), moving: true,
        tableKey: null, seatKey: null, dish: null, orderId: null, waiterId: null,
        timer: 0, patience: 26, maxPatience: 26, waitTime: 0, bill: 0,
      };
      const spots = [{ x: doorX(b) - 2, y: s.rows - 2 }, { x: doorX(b) + 2, y: s.rows - 2 }, { x: doorX(b) - 3, y: s.rows - 3 }, { x: doorX(b) + 3, y: s.rows - 3 }];
      const spot = spots[waiting % spots.length];
      const p = freeTileNear(b, spot.x, spot.y, 0, new Set());
      goTo(b, c, p.x, p.y, 0);
      rt.customers.push(c);
      if (kind === 'vielfrass') {
        c.patience = 40; c.maxPatience = 40;
        fx.alarm();
        fx.message((b.staff.security || 0) > 0
          ? 'Achtung, der Vielfraß ist da! Deine Security wird ihn verscheuchen.'
          : 'Achtung, der Vielfraß ist da! Er isst alles auf – danach sind keine Zutaten mehr da! Eine Security könnte ihn verscheuchen.');
      } else if (kind === 'rich') {
        fx.message('Ein reicher Gast betritt die Filiale! Er bestellt das Teuerste.');
      }
    }
  }

  const waiters = rt.staff.filter((x) => x.role === 'waiter');
  const cooks = rt.staff.filter((x) => x.role === 'cook');
  const securities = rt.staff.filter((x) => x.role === 'security');

  // Security: Vielfraß verscheuchen, bevor er sich hinsetzt
  const vielfrass = rt.customers.find((c) => c.kind === 'vielfrass' &&
    (c.state === 'waitingSeat' || c.state === 'toTable'));
  for (const sec of securities) {
    if (vielfrass && sec.state !== 'chase') { sec.state = 'chase'; sec.customerId = vielfrass.id; }
    if (sec.state === 'chase') {
      const target = rt.customers.find((c) => c.id === sec.customerId);
      if (!target || (target.state !== 'waitingSeat' && target.state !== 'toTable')) {
        sec.state = 'idle'; sec.customerId = null; sec.timer = 1;
      } else {
        goTo(b, sec, Math.round(target.x), Math.round(target.y), target.floor);
        moveEnt(b, sec, dt, 3.6);
        if (Math.hypot(sec.x - target.x, sec.y - target.y) < 0.9) {
          rt.floats.push({ x: target.x, y: target.y - 1.4, floor: target.floor, text: '!!', color: '#e83a2a', t: 0 });
          const w = rt.staff.find((x) => x.id === target.waiterId);
          if (w) { w.state = 'idle'; w.customerId = null; }
          startLeaving(b, target);
          sec.state = 'idle'; sec.customerId = null; sec.timer = 2;
          fx.pop();
          fx.message('Security hat den Vielfraß verscheucht! Die Zutaten sind gerettet.');
        }
      }
    } else {
      // Patrouille an der Eingangstür
      const arrived = moveEnt(b, sec, dt, 2.2);
      if (arrived) {
        sec.timer -= dt;
        if (sec.timer <= 0) {
          sec.timer = rand(2.5, 5);
          const spot = freeTileNear(b, doorX(b) + (Math.random() < 0.5 ? -2 : 2), s.rows - 3, 0, new Set());
          goTo(b, sec, spot.x, spot.y, 0);
        }
      }
    }
  }

  // Kellner-Aufgaben verteilen
  for (const w of waiters) {
    if (w.state !== 'idle') continue;
    const payCust = rt.customers.find((c) => c.state === 'waitingPay' && c.waiterId == null);
    const ready = rt.orders.find((o) => o.status === 'ready' && o.waiterId == null);
    const seatCust = rt.customers.find((c) => c.state === 'waitingSeat' && c.waiterId == null && !c.tableKey);
    if (payCust && payCust.tableKey) {
      const [tx, ty, tf] = payCust.tableKey.split(',').map(Number);
      const spot = adjacentSpots(b, tx, ty, tf).find((p) => key(p.x, p.y, p.floor) !== payCust.seatKey) ?? adjacentSpots(b, tx, ty, tf)[0];
      if (spot && goTo(b, w, spot.x, spot.y, spot.floor)) { w.state = 'collect'; w.customerId = payCust.id; payCust.waiterId = w.id; continue; }
    }
    if (ready && ready.deviceKey) {
      const [dx, dy, df] = ready.deviceKey.split(',').map(Number);
      const spot = adjacentSpots(b, dx, dy, df)[0];
      if (spot && goTo(b, w, spot.x, spot.y, spot.floor)) { w.state = 'pickup'; w.orderId = ready.id; ready.waiterId = w.id; ready.status = 'delivering'; continue; }
    }
    if (seatCust) {
      if (assignTable(b, rt, seatCust)) {
        seatCust.waiterId = w.id; w.customerId = seatCust.id; w.state = 'toCustomer';
        goTo(b, w, Math.round(seatCust.x), Math.round(seatCust.y), seatCust.floor);
        continue;
      }
    }
  }

  // Köche / Spieler kochen
  for (const order of rt.orders) {
    if (order.status !== 'queue') continue;
    const freeDevice = b.objects.find((o) => o.type === 'device' &&
      !rt.deviceBusy[key(o.x, o.y, o.floor)] &&
      !(rt.event?.kind === 'device' && rt.event.deviceKey === key(o.x, o.y, o.floor)));
    if (!freeDevice) break;
    const dish = TYPES[b.type].dishes.find((d) => d.name === order.dish)!;
    const dk = key(freeDevice.x, freeDevice.y, freeDevice.floor);
    if (cooks.length === 0) {
      if (rt.orders.some((o) => o.status === 'cooking' && o.cookId === 0)) break;
      order.status = 'cooking'; order.deviceKey = dk; order.cookId = 0;
      order.t = 0; order.dur = (8 * dish.bake) / 0.4;
      rt.deviceBusy[dk] = order.id;
    } else {
      const cook = cooks.find((c) => c.state === 'idle');
      if (!cook) break;
      const spot = adjacentSpots(b, freeDevice.x, freeDevice.y, freeDevice.floor)[0];
      if (!spot || !goTo(b, cook, spot.x, spot.y, spot.floor)) continue;
      cook.state = 'toDevice'; cook.orderId = order.id;
      order.status = 'cooking'; order.deviceKey = dk; order.cookId = cook.id;
      order.t = 0; order.dur = 7 * dish.bake;
      rt.deviceBusy[dk] = order.id;
    }
  }
  for (const order of rt.orders) {
    if (order.status !== 'cooking') continue;
    const cookReady = order.cookId === 0 || rt.staff.some((x) => x.id === order.cookId && x.state === 'cooking');
    if (!cookReady) continue;
    order.t += dt * cookFactor;
    if (order.t >= order.dur) {
      order.status = 'ready'; order.readyAt = g.totalTime;
      const cook = rt.staff.find((x) => x.id === order.cookId);
      if (cook) { cook.state = 'idle'; cook.orderId = null; }
      fx.ding();
    }
  }
  rt.orders = rt.orders.filter((o) => o.status !== 'done' && o.status !== 'cancelled');

  // Personal bewegen / Zustände
  for (const st of rt.staff) {
    if (st.role === 'cook') {
      if (st.state === 'toDevice') { if (moveEnt(b, st, dt, 2.9)) st.state = 'cooking'; }
      else if (st.state === 'cooking') { st.moving = false; st.phase += dt * 6; }
      else { st.moving = false; st.phase += dt * 2; }
      continue;
    }
    if (st.role === 'security') continue; // Security läuft oben (Patrouille/Jagd)
    const cust = st.customerId != null ? rt.customers.find((c) => c.id === st.customerId) : undefined;
    const order = st.orderId != null ? rt.orders.find((o) => o.id === st.orderId) : undefined;
    switch (st.state) {
      case 'toCustomer': {
        if (!cust || cust.state !== 'waitingSeat') { st.state = 'idle'; st.customerId = null; break; }
        goTo(b, st, Math.round(cust.x), Math.round(cust.y), cust.floor);
        if (moveEnt(b, st, dt, 3.1) || Math.hypot(st.x - cust.x, st.y - cust.y) < 0.8) {
          cust.state = 'toTable';
          if (cust.tableKey) {
            const [tx, ty, tf] = cust.tableKey.split(',').map(Number);
            const spot = adjacentSpots(b, tx, ty, tf).find((p) => key(p.x, p.y, p.floor) !== cust.seatKey) ?? adjacentSpots(b, tx, ty, tf)[0];
            if (spot) goTo(b, st, spot.x, spot.y, spot.floor);
          }
          st.state = 'escort';
        }
        break;
      }
      case 'escort': {
        const arrived = moveEnt(b, st, dt, 3.1);
        if (!cust) { st.state = 'idle'; st.customerId = null; break; }
        if (arrived && cust.state === 'ordering') { st.state = 'takeOrder'; st.timer = 1.1; }
        else if (arrived) st.state = 'waitOrder';
        break;
      }
      case 'waitOrder': {
        st.moving = false;
        if (!cust) { st.state = 'idle'; st.customerId = null; }
        else if (cust.state === 'ordering') { st.state = 'takeOrder'; st.timer = 1.1; }
        break;
      }
      case 'takeOrder': {
        st.moving = false; st.phase += dt * 5; st.timer -= dt;
        if (st.timer <= 0) {
          if (cust && cust.state === 'ordering') createOrder(g, rt, cust, fx);
          if (cust) cust.waiterId = null;
          st.state = 'idle'; st.customerId = null;
        }
        break;
      }
      case 'pickup': {
        if (!order) { st.state = 'idle'; st.orderId = null; break; }
        if (moveEnt(b, st, dt, 3.1)) {
          if (order.deviceKey) delete rt.deviceBusy[order.deviceKey];
          const oc = rt.customers.find((c) => c.id === order.customerId);
          if (!oc || oc.state !== 'waitingFood' || !oc.tableKey) {
            order.status = 'cancelled'; st.state = 'idle'; st.orderId = null; break;
          }
          const [tx, ty, tf] = oc.tableKey.split(',').map(Number);
          const spot = adjacentSpots(b, tx, ty, tf).find((p) => key(p.x, p.y, p.floor) !== oc.seatKey) ?? adjacentSpots(b, tx, ty, tf)[0];
          if (spot) goTo(b, st, spot.x, spot.y, spot.floor);
          st.state = 'deliver';
        }
        break;
      }
      case 'deliver': {
        if (!order) { st.state = 'idle'; st.orderId = null; break; }
        if (moveEnt(b, st, dt, 3.1)) {
          const oc = rt.customers.find((c) => c.id === order.customerId);
          if (oc && oc.state === 'waitingFood') {
            oc.state = 'eating'; oc.timer = oc.kind === 'vielfrass' ? 9 : rand(3.6, 5); g.served += 1;
            for (let i = 0; i < 3; i++) rt.hearts.push({ x: oc.x + rand(-0.3, 0.3), y: oc.y - 0.9, floor: oc.floor, t: i * -0.18, vx: rand(-0.15, 0.15) });
            fx.pop();
          }
          order.status = 'done'; st.state = 'idle'; st.orderId = null;
        }
        break;
      }
      case 'collect': {
        if (!cust || cust.state !== 'waitingPay') { st.state = 'idle'; st.customerId = null; break; }
        if (moveEnt(b, st, dt, 3.1)) {
          cust.waiterId = null; st.state = 'idle'; st.customerId = null;
          payCustomer(g, rt, cust, fx);
        }
        break;
      }
      default: st.moving = false; st.phase += dt * 2;
    }
  }

  // Gäste
  for (const c of [...rt.customers]) {
    switch (c.state) {
      case 'waitingSeat': {
        moveEnt(b, c, dt, 2.3);
        c.waitTime += dt; c.patience -= dt * patienceFactor;
        if (waiters.length === 0) {
          c.timer += dt;
          if (c.timer > 4 && assignTable(b, rt, c)) { c.state = 'toTable'; c.timer = 0; break; }
        }
        if (c.patience <= 0) {
          g.lost += 1; b.ratingSum += 1; b.ratingCount += 1;
          fx.message(tables === 0 ? 'Ein Gast geht wieder – es gibt keinen Tisch!' : 'Ein Gast ist gegangen – kein freier Tisch oder kein Kellner!');
          const w = rt.staff.find((x) => x.id === c.waiterId);
          if (w) { w.state = 'idle'; w.customerId = null; }
          startLeaving(b, c);
        }
        break;
      }
      case 'toTable':
        c.waitTime += dt;
        if (moveEnt(b, c, dt, 2.3)) { c.state = 'ordering'; c.timer = 0; c.moving = false; }
        break;
      case 'ordering':
        c.waitTime += dt;
        if (waiters.length === 0) {
          c.timer += dt;
          if (c.timer > 5) createOrder(g, rt, c, fx);
        }
        break;
      case 'waitingFood': {
        c.waitTime += dt; c.patience -= dt * patienceFactor;
        const order = rt.orders.find((o) => o.id === c.orderId);
        if (order && order.status === 'ready' && waiters.length === 0 && g.totalTime - order.readyAt > 6) {
          if (order.deviceKey) delete rt.deviceBusy[order.deviceKey];
          order.status = 'done'; c.state = 'eating'; c.timer = c.kind === 'vielfrass' ? 9 : rand(3.6, 5); g.served += 1;
          fx.pop();
          break;
        }
        if (c.patience <= 0) {
          cancelOrder(rt, c);
          g.lost += 1; b.ratingSum += 1; b.ratingCount += 1;
          fx.message('Ein Gast hat zu lange gewartet und ist gegangen. Mehr Köche, Geräte oder Kellner helfen!');
          startLeaving(b, c);
        }
        break;
      }
      case 'eating': {
        c.timer -= dt;
        if (c.timer <= 0 && c.dish) {
          const base = (b.prices[c.dish] ?? 10) * (c.kind === 'vielfrass' ? 3 : 1);
          const waitFactor = clamp(1 - c.waitTime / 50, 0, 1);
          const tip = c.kind === 'rich' ? 300
            : Math.round(base * (0.03 + attractiveness(b) * 0.004 + waitFactor * 0.13));
          const drink = countObj(b, 'drinks') > 0 && Math.random() < 0.5 ? 5 : 0;
          c.bill = base + tip + drink;
          if (c.kind === 'vielfrass') triggerIngredients(g, rt, fx);
          if (drink) rt.floats.push({ x: c.x, y: c.y - 0.75, floor: c.floor, text: 'Getränk +5 €', color: '#9ad1ff', t: 0 });
          c.state = 'waitingPay'; c.timer = 0;
        }
        break;
      }
      case 'waitingPay':
        if (waiters.length === 0) {
          c.timer += dt;
          if (c.timer > 5) payCustomer(g, rt, c, fx);
        }
        break;
      case 'leaving':
        if (moveEnt(b, c, dt, 2.6) || c.y > s.rows) rt.customers = rt.customers.filter((o) => o.id !== c.id);
        break;
    }
  }
  void evActive;
}

/* ============================== Bauen ============================== */

function canPlace(b: Branch, type: ObjType, x: number, y: number, f: number): { ok: boolean; reason: string } {
  const s = sizeOf(b);
  if (objAt(b, x, y, f)) return { ok: false, reason: 'Dort steht schon etwas.' };
  const item = itemOf(type);
  if (type === 'neon') {
    // Nur links und rechts direkt neben die Eingangstür (max. 1 pro Seite)
    const besideDoor = f === 0 && y === s.rows - 1 && (x === doorX(b) - 1 || x === doorX(b) + 1);
    if (!besideDoor) return { ok: false, reason: 'Neon-Schilder gehen nur neben die Tür (links oder rechts direkt daneben).' };
    return { ok: true, reason: '' };
  }
  if (type === 'poster') {
    const isWallTile = x >= 0 && x < s.cols && y >= 0 && y < s.rows &&
      (y === 0 || x === 0 || x === s.cols - 1 || y === s.rows - 1) &&
      !(f === 0 && x === doorX(b) && y === s.rows - 1);
    if (!isWallTile) return { ok: false, reason: 'Poster gehen nur an Wände (nicht auf den Boden, nicht auf die Tür).' };
    return { ok: true, reason: '' };
  }
  if (item.wall) {
    if (y !== 0 || x < 1 || x > s.cols - 2) return { ok: false, reason: `${item.name} gehört an die obere Wand.` };
    return { ok: true, reason: '' };
  }
  if (x < 1 || x > s.cols - 2 || y < 1 || y > s.rows - 2) return { ok: false, reason: 'Nur im Gastraum bauen.' };
  const stair = stairPos(b);
  if (x === stair.x && y === stair.y && s.floors > 1) return { ok: false, reason: 'Die Treppe muss frei bleiben.' };
  if (f === 0 && x === doorX(b) && y === s.rows - 2) return { ok: false, reason: 'Der Eingang muss frei bleiben.' };
  if (type !== 'rug') {
    const adj = adjacentSpots(b, x, y, f);
    if (!adj.length) return { ok: false, reason: 'Kein freier Platz daneben – so kommt niemand ran.' };
    const reachable = adj.some((p) => findPath(b, doorX(b), s.rows - 2, 0, p.x, p.y, p.floor).length > 0 ||
      (p.x === doorX(b) && p.y === s.rows - 2 && p.floor === 0));
    if (!reachable) return { ok: false, reason: 'Von der Tür aus nicht erreichbar.' };
  }
  if (type === 'sign') {
    // Schild darf Tür, Küche und Tische nicht komplett einsperren
    const probe: Placed = { x, y, floor: f, type: 'sign' };
    b.objects.push(probe);
    const targets = b.objects.filter((o) => o !== probe && (o.type === 'table' || o.type === 'device'));
    const blocked = targets.some((o) => !adjacentSpots(b, o.x, o.y, o.floor).some((p) =>
      (p.x === doorX(b) && p.y === s.rows - 2 && p.floor === 0) ||
      findPath(b, doorX(b), s.rows - 2, 0, p.x, p.y, p.floor).length > 0));
    b.objects = b.objects.filter((o) => o !== probe);
    if (blocked) return { ok: false, reason: 'Dieses Schild würde einen Tisch oder die Küche komplett einsperren!' };
  }
  return { ok: true, reason: '' };
}

/* ============================== Zeichnen (64x64-Sprites) ============================== */

interface Cam { x: number; y: number; scale: number }
const VIEW_W = 960, VIEW_H = 640;

interface PlayerMarker { x: number; y: number; floor: number; name: string; color: string }
function drawScene(
  c: CanvasRenderingContext2D, g: Game, rt: Runtime, cam: Cam, floor: number,
  hover: { x: number; y: number } | null, tool: Tool, time: number,
  markers: PlayerMarker[] = [],
) {
  const b = activeBranch(g);
  const s = sizeOf(b);
  const pal = TYPES[b.type];
  const u = cam.scale / 64; // 1 Pixel des 64x64-Sprites
  const px = (tx: number, dx: number) => (tx - cam.x) * cam.scale + dx * u;
  const py = (ty: number, dy: number) => (ty - cam.y) * cam.scale + dy * u;
  const R = (tx: number, ty: number, dx: number, dy: number, w: number, h: number, col: string) => {
    c.fillStyle = col;
    c.fillRect(px(tx, dx), py(ty, dy), Math.ceil(w * u), Math.ceil(h * u));
  };
  const evening = clamp((g.dayTime - 58) / 24, 0, 1);
  c.fillStyle = '#140b06'; c.fillRect(0, 0, VIEW_W, VIEW_H);

  const x0 = Math.floor(cam.x), x1 = Math.ceil(cam.x + VIEW_W / cam.scale);
  const y0 = Math.floor(cam.y), y1 = Math.ceil(cam.y + VIEW_H / cam.scale);
  const stair = stairPos(b);
  const hash2 = (x: number, y: number) => ((x * 73 + y * 149 + b.id * 31) % 97 + 97) % 97;

  /* Stadt rund um die Filiale (sichtbar beim Rauszoomen mit Q) */
  const drawCityTile = (x: number, y: number) => {
    const h = hash2(x, y);
    const frontRoad = y === s.rows + 2 || y === s.rows + 3;
    const backRoad = y === -4 || y === -3;
    const leftRoad = x === -7 || x === -6;
    const rightRoad = x === s.cols + 5 || x === s.cols + 6;
    if (frontRoad || backRoad || leftRoad || rightRoad) {
      R(x, y, 0, 0, 64, 64, '#33302e');
      if (h % 3 === 0) R(x, y, 8 + (h % 40), 10 + (h % 36), 9, 3, '#45413e');
      if ((frontRoad && y === s.rows + 2) || (backRoad && y === -4)) {
        if (((x % 2) + 2) % 2 === 0) R(x, y, 8, 58, 34, 5, '#d8c8a4');
      }
      if ((leftRoad && x === -7) || (rightRoad && x === s.cols + 5)) {
        if (((y % 2) + 2) % 2 === 0) R(x, y, 58, 8, 5, 34, '#d8c8a4');
      }
      return;
    }
    if (y === s.rows + 4 && x > -6 && x < s.cols + 5) { // Parkplatz vor dem Haus
      R(x, y, 0, 0, 64, 64, '#4a4642');
      R(x, y, 0, 4, 4, 52, '#d8c8a4'); R(x, y, 60, 4, 4, 52, '#d8c8a4');
      if (h % 2 === 0) {
        const carCols = ['#c93a2e', '#2e6f8e', '#e8a81c', '#7a4a9e', '#e6e0d0'];
        R(x, y, 14, 8, 36, 48, carCols[h % carCols.length]);
        R(x, y, 19, 20, 26, 18, '#1e2e3a'); R(x, y, 19, 42, 26, 6, 'rgba(0,0,0,0.3)');
        R(x, y, 16, 10, 7, 5, '#ffd968'); R(x, y, 41, 10, 7, 5, '#ffd968');
      }
      return;
    }
    const ring = x === -1 || x === s.cols || y === -1 || y === s.rows ||
      y === s.rows + 1 || y === -2 || x === -5 || x === s.cols + 4;
    if (ring) { // Gehweg um die Filiale
      R(x, y, 0, 0, 64, 64, (x + y) % 2 ? '#9a958c' : '#8a857c');
      R(x, y, 0, 0, 64, 3, 'rgba(0,0,0,0.22)'); R(x, y, 0, 0, 3, 64, 'rgba(0,0,0,0.22)');
      if (h % 17 === 0) { // Baum
        R(x, y, 24, 44, 16, 14, '#6b4226'); R(x, y, 29, 30, 6, 16, '#54301f');
        R(x, y, 12, 6, 40, 26, '#2e5a2a'); R(x, y, 18, 0, 28, 14, '#3f7d3a');
        R(x, y, 20, 12, 6, 6, '#4c9440'); R(x, y, 38, 18, 6, 6, '#4c9440');
      } else if (h % 23 === 0) { // Laterne
        R(x, y, 30, 18, 5, 40, '#241207'); R(x, y, 24, 6, 17, 14, '#241207');
        R(x, y, 27, 9, 11, 8, evening > 0.3 ? '#ffd968' : '#d8c8a4');
      } else if (h % 7 === 0) {
        R(x, y, 10 + (h % 36), 12 + (h % 34), 6, 4, 'rgba(0,0,0,0.15)');
      }
      return;
    }
    if (b.size === 0) { // Wohngebiet: Häuser mit Gärten
      const bx = ((x % 6) + 6) % 6, by = ((y % 6) + 6) % 6;
      const blockH = hash2(Math.floor(x / 6), Math.floor(y / 6));
      if (bx >= 1 && bx <= 3 && by >= 1 && by <= 3) {
        const walls = ['#e8d3a8', '#d8b8a0', '#c9d4c2', '#e2c9d4'];
        R(x, y, 0, 0, 64, 64, walls[blockH % walls.length]);
        if (by === 1) { R(x, y, 0, 0, 64, 40, blockH % 2 ? '#9c3a2a' : '#6e4c34'); R(x, y, 0, 36, 64, 6, 'rgba(0,0,0,0.3)'); }
        else {
          R(x, y, 18, 14, 28, 30, '#54301f');
          R(x, y, 22, 18, 20, 22, evening > 0.3 && h % 2 ? '#f2a81c' : '#a8d8e8');
          R(x, y, 30, 18, 4, 22, '#54301f');
        }
      } else {
        R(x, y, 0, 0, 64, 64, (x + y) % 2 ? '#3f7d3a' : '#35702f');
        if (h % 5 === 0) R(x, y, 10 + (h % 40), 12 + (h % 36), 5, 5, ['#e84a6f', '#ffd968', '#ffffff'][h % 3]);
        if (h % 11 === 0) { R(x, y, 16, 18, 32, 24, '#2e5a2a'); R(x, y, 29, 40, 6, 14, '#54301f'); }
        if (bx === 0) R(x, y, 28, 0, 6, 64, '#c9bfa4');
      }
      return;
    }
    // Innenstadt: Häuserblocks, Läden, kleiner Park
    const bx = ((x % 5) + 5) % 5, by = ((y % 5) + 5) % 5;
    const blockH = hash2(Math.floor(x / 5), Math.floor(y / 5));
    if (blockH % 8 === 0) {
      R(x, y, 0, 0, 64, 64, (x + y) % 2 ? '#3f7d3a' : '#35702f');
      if (h % 6 === 0) { R(x, y, 14, 14, 36, 28, '#2e5a2a'); R(x, y, 22, 6, 20, 14, '#4c9440'); R(x, y, 29, 40, 6, 16, '#54301f'); }
      if (bx === 2) R(x, y, 26, 0, 12, 64, '#c9bfa4');
      if (by === 2) R(x, y, 0, 26, 64, 12, '#c9bfa4');
      return;
    }
    if (bx === 4 || by === 4) {
      R(x, y, 0, 0, 64, 64, '#8a857c');
      R(x, y, 0, 0, 64, 3, 'rgba(0,0,0,0.22)');
      return;
    }
    const facades = ['#b8846a', '#a8a29a', '#c9a86a', '#8a9aa8', '#c49a8a', '#9a8ab0'];
    R(x, y, 0, 0, 64, 64, facades[blockH % facades.length]);
    if (by === 0) { R(x, y, 0, 0, 64, 18, 'rgba(0,0,0,0.28)'); R(x, y, 8, 22, 48, 5, 'rgba(255,240,210,0.25)'); }
    if (by === 3) { // Ladenfront mit Markise
      const shopCols = ['#c93a2e', '#2a8a7a', '#e8a81c', '#2e6f8e', '#e84a6f'];
      for (let i = 0; i < 4; i++) R(x, y, i * 16, 6, 16, 12, i % 2 ? '#f7ead0' : shopCols[blockH % shopCols.length]);
      R(x, y, 6, 24, 52, 34, evening > 0.3 ? '#f2c531' : '#a8d8e8');
      R(x, y, 28, 24, 5, 34, '#54301f');
    } else {
      R(x, y, 10, 12, 18, 26, '#54301f'); R(x, y, 38, 12, 18, 26, '#54301f');
      R(x, y, 13, 15, 12, 20, evening > 0.3 && h % 2 ? '#f2a81c' : '#7ab8cc');
      R(x, y, 41, 15, 12, 20, evening > 0.3 && h % 3 ? '#ffd968' : '#7ab8cc');
    }
  };

  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    if (x < 0 || y < 0 || x >= s.cols || y >= s.rows) { drawCityTile(x, y); continue; }
    const isWall = y === 0 || x === 0 || x === s.cols - 1 || y === s.rows - 1;
    const isDoor = floor === 0 && y === s.rows - 1 && x === doorX(b);
    if (isWall && !isDoor) {
      R(x, y, 0, 0, 64, 64, pal.wall);
      for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) {
        const bh = ((x * 31 + y * 57 + j * 13 + i * 7) % 11 + 11) % 11;
        R(x, y, i * 32 + (j % 2) * 16 - 8, j * 16 + 2, 28, 12,
          bh === 0 ? 'rgba(0,0,0,0.30)' : bh === 1 ? 'rgba(255,240,210,0.20)' : j % 2 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.14)');
        R(x, y, i * 32 + (j % 2) * 16 - 4 + bh * 2, j * 16 + 5 + (bh % 5), 4, 3, 'rgba(0,0,0,0.18)');
        R(x, y, i * 32 + (j % 2) * 16 + 2, j * 16 + 2, 10, 3, 'rgba(255,240,210,0.14)');
      }
      if (y === 0) { R(x, y, 0, 56, 64, 8, '#54301f'); R(x, y, 6, 58, 14, 2, '#6b4226'); R(x, y, 38, 60, 12, 2, '#3a2415'); }
      continue;
    }
    if (isDoor) {
      R(x, y, 0, 0, 64, 64, '#2a1a10');
      R(x, y, 6, 4, 24, 60, evening > 0.5 ? '#1e2e4a' : '#7ab8cc');
      R(x, y, 34, 4, 24, 60, evening > 0.5 ? '#1e2e4a' : '#7ab8cc');
      R(x, y, 10, 10, 8, 18, 'rgba(255,255,255,0.5)');
      R(x, y, 28, 34, 4, 8, '#e8a81c'); R(x, y, 32, 34, 4, 8, '#e8a81c');
      continue;
    }
    const garage = b.size === 0;
    const kitchen = y <= 3 && x <= Math.min(9, s.cols - 3);
    const base = garage ? ((x + y) % 2 ? '#9a958c' : '#8a857c')
      : kitchen ? ((x + y) % 2 ? '#c98a5e' : '#bd7c52')
      : ((x + y) % 2 ? pal.floorA : pal.floorB);
    R(x, y, 0, 0, 64, 64, base);
    R(x, y, 0, 0, 64, 3, 'rgba(90,60,30,0.28)');
    R(x, y, 0, 0, 3, 64, 'rgba(90,60,30,0.28)');
    { // Handgesetzte Textur-Pixel: Maserung / Fugen / Flecken (deterministisch)
      const th = (n: number) => ((x * 73 + y * 149 + floor * 31 + n * 37) % 53 + 53) % 53;
      if (garage) {
        R(x, y, 28, 28, 8, 8, 'rgba(0,0,0,0.12)');
        if (th(1) % 3 === 0) { R(x, y, 8 + th(2) % 40, 10 + th(3) % 40, 10, 3, 'rgba(0,0,0,0.16)'); R(x, y, 12 + th(2) % 40, 13 + th(3) % 40, 3, 8, 'rgba(0,0,0,0.13)'); }
        if (th(4) % 4 === 0) R(x, y, 6 + th(5) % 48, 6 + th(6) % 48, 5, 5, 'rgba(255,255,255,0.10)');
      } else if (kitchen) {
        R(x, y, 30, 0, 3, 64, 'rgba(90,50,25,0.30)'); R(x, y, 0, 30, 64, 3, 'rgba(90,50,25,0.30)');
        if (th(1) % 4 === 0) R(x, y, 8 + th(2) % 44, 8 + th(3) % 44, 6, 4, 'rgba(255,240,210,0.22)');
        if (th(4) % 5 === 0) R(x, y, 6 + th(5) % 48, 40 + th(6) % 16, 7, 3, 'rgba(60,30,15,0.20)');
      } else {
        // Holzbretter mit Maserung + Nägeln
        R(x, y, 0, 20, 64, 3, 'rgba(90,60,30,0.35)'); R(x, y, 0, 42, 64, 3, 'rgba(90,60,30,0.35)');
        R(x, y, 4 + th(1) % 30, 8 + th(2) % 8, 16, 3, 'rgba(107,66,38,0.30)');
        R(x, y, 10 + th(3) % 34, 28 + th(4) % 8, 13, 3, 'rgba(255,240,210,0.25)');
        R(x, y, 6 + th(5) % 36, 50 + th(6) % 8, 15, 3, 'rgba(107,66,38,0.26)');
        if (th(7) % 3 === 0) { R(x, y, 52, 6, 4, 4, 'rgba(43,23,8,0.55)'); R(x, y, 8, 52, 4, 4, 'rgba(43,23,8,0.55)'); }
        if ((x * 7 + y * 13 + floor * 5) % 11 === 0) R(x, y, 28, 28, 8, 8, pal.accent);
      }
    }
    if (b.size === 4 && x % 6 === 0 && y % 6 === 0) { // Säulen im Einkaufszentrum
      R(x, y, 24, 8, 16, 48, '#d8d2c4'); R(x, y, 20, 4, 24, 8, '#b8b0a0'); R(x, y, 20, 52, 24, 8, '#b8b0a0');
    }
  }

  // Fahrende Pixel-Autos + Fußgänger in der Stadt
  {
    const span = s.cols + 36;
    const carCols = ['#c93a2e', '#2e6f8e', '#e8a81c', '#e6e0d0', '#2a8a7a'];
    for (let i = 0; i < 5; i++) {
      const dir = i % 2 ? -1 : 1;
      const laneY = dir > 0 ? s.rows + 2 : s.rows + 3;
      const cx = -18 + (((time * (2 + i * 0.35) * dir + i * 17) % span) + span) % span;
      const col = carCols[i % carCols.length];
      R(cx, laneY, 4, 16, 92, 30, '#2b1708');
      R(cx, laneY, 6, 18, 88, 24, col);
      R(cx, laneY, 26, 8, 44, 16, col);
      R(cx, laneY, 31, 11, 15, 11, '#a8d8e8'); R(cx, laneY, 50, 11, 15, 11, '#a8d8e8');
      R(cx, laneY, 12, 40, 15, 13, '#1a120a'); R(cx, laneY, 70, 40, 15, 13, '#1a120a');
      R(cx, laneY, 16, 44, 7, 6, '#8a857c'); R(cx, laneY, 74, 44, 7, 6, '#8a857c');
      R(cx, laneY, dir > 0 ? 88 : 6, 24, 7, 7, '#ffd968');
    }
    for (let i = 0; i < 6; i++) {
      const dir = i % 2 ? -1 : 1;
      const px2 = -10 + (((time * 0.55 * dir + i * 9) % (s.cols + 20)) + s.cols + 20) % (s.cols + 20);
      const bob = Math.sin(time * 9 + i * 2) > 0 ? 0 : 3;
      const cols = ['#c93a2e', '#2e6f8e', '#e8a81c', '#7a4a9e', '#2a8a7a', '#e84a6f'];
      R(px2, s.rows + 1, 26, 14 + bob, 12, 12, ['#f2c094', '#8a5a3b', '#f7d7b0'][i % 3]);
      R(px2, s.rows + 1, 25, 26 + bob, 14, 18, cols[i % cols.length]);
      R(px2, s.rows + 1, 26, 44, 5, 14 - bob, '#2e4057');
      R(px2, s.rows + 1, 34, 44 + bob, 5, 14 - bob, '#2e4057');
    }
  }

  // Garagentor + Haus-Andeutung
  if (b.size === 0 && floor === 0) {
    for (let x = 3; x <= 8; x++) {
      R(x, 0, 0, 6, 64, 52, '#7a8894');
      for (let j = 0; j < 4; j++) R(x, 0, 0, 10 + j * 13, 64, 4, '#5a6672');
      R(x, 0, 8, 16, 20, 12, '#a8c8d8');
    }
    R(5, 0, 24, 44, 16, 6, '#3a3a3a');
  }
  // Fenster + Markisen (nicht Garage)
  if (b.size > 0) {
    for (const wx of [2, s.cols - 4]) {
      if (wx < 1 || wx + 1 > s.cols - 2) continue;
      R(wx, 0, 4, 10, 120, 44, '#54301f');
      R(wx, 0, 10, 16, 108, 32, evening > 0.5 ? '#2a3a5a' : '#a8d8e8');
      R(wx, 0, 60, 16, 6, 32, '#54301f');
      R(wx, 0, 16, 20, 22, 10, 'rgba(255,255,255,0.55)');
      for (let i = 0; i < 16; i++) R(wx, 0, i * 8, 0, 8, 10, i % 2 ? '#f7ead0' : pal.accent);
    }
    // Schild
    const signW = Math.min(8, s.cols - 8);
    const signX = Math.floor((s.cols - signW) / 2);
    R(signX, 0, 0, 2, signW * 64, 34, '#3a2113');
    R(signX, 0, 6, 7, signW * 64 - 12, 24, '#54301f');
    c.fillStyle = '#2b1708';
    c.font = `${Math.max(8, 11 * u * 2)}px "Press Start 2P", monospace`;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(pal.name.toUpperCase(), px(signX + signW / 2, 2), py(0, 22));
    c.fillStyle = '#ffd968';
    c.fillText(pal.name.toUpperCase(), px(signX + signW / 2, 0), py(0, 20));
  }
  // Lichterkette an der Wand
  for (let x = 1; x < s.cols - 1; x++) {
    const sag = Math.sin((x / (s.cols - 2)) * Math.PI * 3) * 6;
    R(x, 0, 30, 44 + sag, 6, 6, ['#ffd968', '#e84a6f', '#4c9440'][x % 3]);
  }
  // Treppe
  if (s.floors > 1) {
    const { x, y } = stair;
    R(x, y, 2, 2, 60, 60, '#6e4c28');
    for (let i = 0; i < 5; i++) R(x, y, 6 + i * 4, 50 - i * 11, 52 - i * 4, 9, i % 2 ? '#96602f' : '#7a4a26');
    R(x, y, 4, 4, 6, 56, '#54301f');
    c.fillStyle = '#ffd968';
    c.font = `${Math.max(14, 17 * u * 2)}px "VT323", monospace`;
    c.textAlign = 'center';
    c.fillText(floor < s.floors - 1 ? 'TREPPE ^' : 'TREPPE v', px(x, 32), py(y, -6));
  }
  // Fußmatte
  if (floor === 0) {
    R(doorX(b), s.rows - 2, -4, 48, 72, 14, pal.accent);
    R(doorX(b), s.rows - 2, 8, 52, 48, 6, '#e8a81c');
  }

  const drawDish = (cx: number, cy: number, rad: number, dishName: string | null) => {
    const dish = TYPES[b.type].dishes.find((d) => d.name === dishName) ?? TYPES[b.type].dishes[0];
    for (let yy = -rad - 3; yy <= rad + 3; yy += 3) { // dunkle Pixel-Outline
      const w = Math.floor(Math.sqrt(Math.max(0, (rad + 3) * (rad + 3) - yy * yy)) / 3) * 3;
      c.fillStyle = '#2b1708'; c.fillRect(cx - w * u, cy + yy * u, w * 2 * u, 3 * u);
    }
    for (let yy = -rad; yy <= rad; yy += 3) {
      const w = Math.floor(Math.sqrt(Math.max(0, rad * rad - yy * yy)) / 3) * 3;
      c.fillStyle = '#f5f0e4'; c.fillRect(cx - w * u, cy + yy * u, w * 2 * u, 3 * u);
    }
    const inner = rad - 5;
    for (let yy = -inner; yy <= inner; yy += 3) {
      const w = Math.floor(Math.sqrt(Math.max(0, inner * inner - yy * yy)) / 3) * 3;
      c.fillStyle = b.type === 'pizza' ? '#f2c531' : dish.color;
      c.fillRect(cx - w * u, cy + yy * u, w * 2 * u, 3 * u);
    }
    const dots: [number, number][] = [[-0.4, -0.3], [0.35, -0.45], [0, 0.1], [-0.45, 0.4], [0.45, 0.35]];
    c.fillStyle = dish.color;
    for (const [dx, dy] of dots) c.fillRect(cx + dx * rad * u - 3 * u, cy + dy * rad * u - 3 * u, 6 * u, 6 * u);
  };

  const drawObject = (o: Placed) => {
    const { x, y, type } = o;
    if (type !== 'rug' && !itemOf(type).wall) R(x, y, 8, 56, 48, 7, 'rgba(0,0,0,0.18)');
    switch (type) {
      case 'rug':
        R(x, y, 2, 2, 60, 60, pal.accent); R(x, y, 8, 8, 48, 48, '#a53428');
        R(x, y, 26, 26, 12, 12, '#e8a81c'); R(x, y, 30, 30, 4, 4, '#f7ead0');
        break;
      case 'table': {
        R(x, y, 0, 18, 10, 30, '#7a4a26'); R(x, y, 54, 18, 10, 30, '#7a4a26');
        R(x, y, 22, 56, 20, 8, '#7a4a26');
        R(x, y, 2, 22, 6, 18, '#96602f'); R(x, y, 56, 22, 6, 18, '#96602f');
        for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++)
          R(x, y, 10 + i * 9, 10 + j * 9, 9, 9, (i + j) % 2 ? '#f7ead0' : pal.accent);
        R(x, y, 10, 55, 45, 4, 'rgba(0,0,0,0.3)');
        R(x, y, 26, 26, 12, 12, '#ffffff'); R(x, y, 29, 29, 6, 6, '#e8e0cc');
        R(x, y, 30, 12, 4, 8, '#e8a81c'); R(x, y, 30, 8, 4, 4, '#ffd968');
        R(x, y, 14, 40, 8, 3, '#c9c9c9'); R(x, y, 44, 40, 8, 3, '#c9c9c9');
        break;
      }
      case 'device': {
        if (b.type === 'pizza') {
          R(x, y, 24, 0, 16, 8, '#6e3a2a'); R(x, y, 20, 0, 24, 5, '#54301f');
          R(x, y, 4, 8, 56, 54, '#9c4a34');
          for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++)
            R(x, y, 6 + i * 18 + (j % 2) * 8, 12 + j * 10, 14, 5, '#7e3826');
          R(x, y, 2, 8, 60, 8, '#c96a4a');
          R(x, y, 16, 24, 32, 30, '#1a0d08'); R(x, y, 20, 20, 24, 6, '#1a0d08');
          const fl = Math.sin(time * 9 + x * 3) > 0 ? 3 : 0;
          R(x, y, 20, 44 - fl, 24, 9 + fl, '#e86a1e');
          R(x, y, 24, 40 - fl, 16, 8, '#f2a81c');
          R(x, y, 28, 36 - fl, 8, 8, '#ffd968');
          R(x, y, 4, 56, 56, 6, '#54301f');
          R(x, y, 50, 16, 10, 12, '#7a4a26'); R(x, y, 50, 20, 10, 4, '#96602f');
        } else if (b.type === 'cafe') {
          R(x, y, 8, 6, 48, 50, '#3a3a3a'); R(x, y, 8, 6, 48, 10, '#c9c9c9');
          R(x, y, 14, 20, 36, 8, '#8a8a8a');
          R(x, y, 26, 28, 12, 8, '#5a5a5a');
          const drip = Math.floor(time * 3 + x) % 3;
          R(x, y, 30, 36 + drip * 4, 4, 5, '#6e452a');
          R(x, y, 24, 46, 16, 10, '#ffffff'); R(x, y, 40, 48, 6, 6, '#ffffff');
          R(x, y, 12, 10, 8, 4, '#e83a2a'); R(x, y, 44, 10, 8, 4, '#4cc450');
          R(x, y, 46, 24, 6, 26, '#c9c9c9');
          const steam = Math.sin(time * 4 + x) * 3;
          R(x, y, 28 + steam, 38, 3, 6, 'rgba(255,255,255,0.7)');
        } else if (b.type === 'eis') {
          R(x, y, 2, 14, 60, 44, '#e8f2f5'); R(x, y, 2, 14, 60, 8, '#e84a6f');
          R(x, y, 6, 24, 52, 20, '#bfe0ea');
          const scoops = ['#e84a6f', '#f7ead0', '#6e452a', '#4c9440', '#f2c531', '#9e5ac9'];
          scoops.forEach((col, i) => { R(x, y, 8 + (i % 3) * 18, 27 + Math.floor(i / 3) * 10, 14, 8, col); });
          R(x, y, 6, 46, 52, 4, '#9ad1ff');
          R(x, y, 24, 2, 16, 12, '#d99a4e'); R(x, y, 27, -4, 10, 10, '#e84a6f');
        } else if (b.type === 'burger') {
          R(x, y, 4, 18, 56, 40, '#4a4a4a'); R(x, y, 4, 18, 56, 8, '#2a2a2a');
          for (let i = 0; i < 4; i++) R(x, y, 8, 30 + i * 7, 48, 3, '#6e6e6e');
          const fl = Math.sin(time * 11 + x * 5) > 0 ? 2 : 0;
          R(x, y, 12, 34 - fl, 14, 8, '#8a5a2e'); R(x, y, 34, 40 - fl, 14, 8, '#8a5a2e');
          R(x, y, 16, 30 - fl, 6, 5, '#e86a1e'); R(x, y, 38, 36 - fl, 6, 5, '#e86a1e');
          R(x, y, 8, 6, 48, 10, '#c9c9c9'); R(x, y, 26, 0, 12, 7, '#8a8a8a');
          R(x, y, 50, 28, 6, 6, '#e83a2a');
        } else {
          R(x, y, 2, 20, 60, 38, '#2e4a3a'); R(x, y, 2, 14, 60, 10, '#d8b878');
          R(x, y, 8, 4, 48, 12, '#bfe0ea');
          const rolls = ['#f28a6a', '#ffffff', '#4c9440', '#e86a5a', '#f2c531'];
          rolls.forEach((col, i) => { R(x, y, 10 + i * 10, 7, 8, 7, col); R(x, y, 12 + i * 10, 9, 4, 3, '#2a2a2a'); });
          R(x, y, 10, 32, 18, 12, '#f5f0e4'); R(x, y, 36, 32, 18, 12, '#f5f0e4');
          R(x, y, 14, 35, 10, 6, '#f28a6a'); R(x, y, 40, 35, 10, 6, '#4c9440');
          R(x, y, 28, 48, 8, 8, '#c93a2e');
        }
        break;
      }
      case 'counter':
        R(x, y, 4, 4, 18, 12, '#e6d3a8'); R(x, y, 4, 4, 18, 5, pal.accent);
        R(x, y, 8, 0, 18, 5, '#f0e0ba');
        R(x, y, 42, 0, 18, 16, '#3a3a3a'); R(x, y, 46, 4, 10, 5, '#9ad1ff'); R(x, y, 46, 11, 10, 4, '#e8a81c');
        R(x, y, 0, 16, 64, 8, '#f0e0ba'); R(x, y, 0, 24, 64, 4, '#c9a86a');
        R(x, y, 0, 28, 64, 34, '#7a4a26');
        for (let i = 0; i < 4; i++) R(x, y, 4 + i * 16, 32, 12, 24, '#65401f');
        R(x, y, 0, 60, 64, 4, '#4a2c14');
        break;
      case 'drinks': {
        R(x, y, 8, 0, 48, 64, '#b03024'); R(x, y, 8, 0, 48, 8, '#d64533');
        R(x, y, 14, 12, 26, 32, '#1e2e3a');
        const cans = ['#e84a6f', '#3f9ed4', '#f2c531', '#4c9440', '#e86a1e', '#9e5ac9'];
        cans.forEach((col, i) => R(x, y, 16 + (i % 3) * 8, 15 + Math.floor(i / 3) * 15, 6, 12, col));
        R(x, y, 44, 12, 8, 8, '#ffd968'); R(x, y, 44, 24, 8, 4, '#3a3a3a'); R(x, y, 44, 32, 8, 4, '#3a3a3a');
        R(x, y, 14, 48, 34, 12, '#2a2a2a'); R(x, y, 22, 52, 18, 5, '#555555');
        break;
      }
      case 'plant':
        R(x, y, 20, 44, 24, 5, '#a5502e'); R(x, y, 23, 49, 18, 12, '#c96a3a'); R(x, y, 23, 59, 18, 4, '#8e4426');
        R(x, y, 29, 32, 6, 13, '#2e5a2a');
        [[14, 16, 16], [33, 12, 17], [23, 24, 20], [10, 28, 13], [41, 28, 13], [23, 4, 17]].forEach(([dx, dy, sz], i) =>
          R(x, y, dx, dy, sz, sz - 4, ['#3f7d3a', '#4c9440', '#2e5a2a', '#5aa84e'][i % 4]));
        R(x, y, 20, 12, 5, 5, '#e84a6f'); R(x, y, 40, 20, 5, 5, '#ffd968');
        break;
      case 'palm':
        R(x, y, 22, 52, 20, 10, '#8e4426');
        for (let i = 0; i < 5; i++) R(x, y, 29 - i * 2, 44 - i * 9, 7, 10, '#8a6238');
        [[2, 2], [18, -4], [36, -2], [48, 8], [8, 14], [42, 18]].forEach(([dx, dy]) => {
          R(x, y, dx, dy + 8, 20, 6, '#3f7d3a'); R(x, y, dx + 4, dy + 14, 14, 5, '#4c9440');
        });
        R(x, y, 24, 12, 7, 7, '#6e452a'); R(x, y, 34, 14, 7, 7, '#6e452a');
        break;
      case 'lamp':
        R(x, y, 22, 56, 20, 7, '#3a3a3a'); R(x, y, 29, 24, 6, 33, '#54301f');
        R(x, y, 20, 6, 24, 5, pal.accent); R(x, y, 15, 11, 34, 9, '#d64533'); R(x, y, 15, 20, 34, 4, '#9c2a20');
        R(x, y, 28, 24, 8, 5, '#ffd968');
        break;
      case 'neon': {
        const flick = Math.sin(time * 13 + x) > -0.85;
        R(x, y, 4, 14, 56, 30, '#1a1226');
        const nc = flick ? '#ff5aa8' : '#7a2a4e';
        R(x, y, 9, 19, 46, 4, nc); R(x, y, 9, 35, 46, 4, nc);
        R(x, y, 9, 19, 4, 20, nc); R(x, y, 51, 19, 4, 20, nc);
        c.fillStyle = flick ? '#9ad1ff' : '#3a5a72';
        c.font = `${Math.max(14, 18 * u * 2)}px "VT323", monospace`;
        c.textAlign = 'center'; c.fillText('OPEN', px(x, 32), py(y, 34));
        break;
      }
      case 'poster':
        R(x, y, 8, 4, 48, 56, '#54301f'); R(x, y, 12, 8, 40, 48, '#f7ead0');
        if ((x + o.floor) % 2 === 0) { drawDish(px(x, 32), py(y, 28), 17, null); R(x, y, 20, 48, 24, 4, pal.accent); }
        else {
          R(x, y, 16, 12, 11, 32, '#3f7d3a'); R(x, y, 27, 12, 10, 32, '#ffffff'); R(x, y, 37, 12, 11, 32, '#c93a2e');
          R(x, y, 20, 48, 24, 4, '#3f7d3a');
        }
        break;
      case 'clock': {
        R(x, y, 14, 8, 36, 36, '#54301f'); R(x, y, 18, 12, 28, 28, '#ffffff');
        R(x, y, 30, 14, 4, 4, '#2b1708'); R(x, y, 30, 34, 4, 4, '#2b1708');
        R(x, y, 20, 24, 4, 4, '#2b1708'); R(x, y, 40, 24, 4, 4, '#2b1708');
        const ang = time * 0.5;
        for (let i = 0; i <= 3; i++)
          R(x, y, 30 + Math.round(Math.cos(ang) * i * 3), 24 + Math.round(Math.sin(ang) * i * 3), 4, 4, '#2b1708');
        R(x, y, 33, 21, 4, 4, '#c93a2e'); R(x, y, 36, 18, 4, 4, '#c93a2e');
        R(x, y, 30, 24, 4, 4, '#e8a81c');
        break;
      }
      case 'lights':
        for (let i = 0; i < 6; i++) {
          const sag = Math.sin(i / 5 * Math.PI) * 10;
          R(x, y, 4 + i * 11, 16 + sag, 3, 8, '#3a3a3a');
          R(x, y, 2 + i * 11, 24 + sag, 7, 7, ['#ffd968', '#e84a6f', '#4c9440', '#9ad1ff'][i % 4]);
        }
        break;
      case 'bookshelf': {
        R(x, y, 6, 2, 52, 60, '#6e4c28');
        const cols = ['#c93a2e', '#2e6f8e', '#3f7d3a', '#e8a81c', '#7a4a9e', '#d46a9e'];
        for (let shelf = 0; shelf < 3; shelf++) {
          R(x, y, 10, 20 + shelf * 19, 44, 4, '#54301f');
          for (let i = 0; i < 6; i++) R(x, y, 11 + i * 7, 6 + shelf * 19 + (i % 3), 6, 14 - (i % 3), cols[(i + shelf) % 6]);
        }
        break;
      }
      case 'aquarium': {
        R(x, y, 2, 12, 60, 38, '#1e4a66'); R(x, y, 2, 12, 60, 6, '#3a3a3a');
        R(x, y, 6, 20, 52, 26, '#2a7aa8');
        for (let i = 0; i < 3; i++) {
          const fx2 = 12 + ((time * 14 + i * 22 + x * 7) % 38);
          const fy2 = 26 + i * 7 + Math.sin(time * 3 + i) * 2;
          R(x, y, fx2, fy2, 11, 6, ['#f2a81c', '#e84a6f', '#ffd968'][i]);
          R(x, y, fx2 - 4, fy2 + 1, 5, 4, ['#f2a81c', '#e84a6f', '#ffd968'][i]);
          R(x, y, fx2 + 8, fy2 + 2, 2, 2, '#120a06');
        }
        R(x, y, 8, 42, 8, 6, '#4c9440'); R(x, y, 46, 40, 10, 8, '#e86a9e');
        R(x, y, 8, 50, 48, 12, '#54301f');
        break;
      }
      case 'jukebox': {
        R(x, y, 12, 14, 40, 48, '#8e2a20'); R(x, y, 16, 6, 32, 14, '#c93a2e');
        const glow = ['#ffd968', '#e84a6f', '#9ad1ff'][Math.floor(time * 2 + x) % 3];
        R(x, y, 18, 10, 28, 8, glow);
        R(x, y, 20, 24, 24, 20, '#2a1a10'); R(x, y, 26, 28, 12, 12, '#3a3a3a'); R(x, y, 30, 32, 4, 4, '#e8a81c');
        for (let i = 0; i < 4; i++) R(x, y, 18 + i * 8, 48, 6, 5, ['#ffd968', '#4cc450', '#9ad1ff', '#e84a6f'][i]);
        R(x, y, 16, 56, 32, 6, '#54301f');
        break;
      }
      case 'arcade': {
        R(x, y, 12, 2, 40, 60, '#2a2a4a'); R(x, y, 12, 2, 40, 10, '#e84a6f');
        R(x, y, 17, 16, 30, 24, '#120a2a');
        const blink = Math.floor(time * 3 + x) % 2 === 0;
        R(x, y, 21, 21, 8, 8, blink ? '#4cc450' : '#2a7a2e');
        R(x, y, 35, 27, 8, 8, blink ? '#ffd968' : '#b88a1c');
        R(x, y, 20, 44, 10, 4, '#c9c9c9'); R(x, y, 23, 38, 4, 7, '#3a3a3a'); R(x, y, 22, 35, 6, 6, '#e83a2a');
        R(x, y, 38, 44, 6, 6, '#ffd968'); R(x, y, 46, 44, 6, 6, '#9ad1ff');
        break;
      }
      case 'fountain': {
        R(x, y, 4, 38, 56, 20, '#8a9aa8'); R(x, y, 8, 34, 48, 10, '#5aa8cc');
        R(x, y, 28, 14, 8, 26, '#a8b8c4'); R(x, y, 20, 8, 24, 8, '#8a9aa8');
        for (let i = 0; i < 5; i++) {
          const drop = (time * 30 + i * 9) % 24;
          R(x, y, 14 + i * 9, 12 + drop, 3, 6, '#9ad1ff');
        }
        R(x, y, 30, 2, 4, 8, '#cfeeff');
        break;
      }
      case 'statue':
        R(x, y, 16, 50, 32, 12, '#8a857c'); R(x, y, 20, 44, 24, 7, '#a8a29a');
        R(x, y, 26, 22, 12, 23, '#c9c2b4'); R(x, y, 24, 12, 16, 12, '#d8d2c4');
        R(x, y, 14, 16, 12, 6, '#c9c2b4'); R(x, y, 38, 10, 6, 16, '#c9c2b4');
        drawDish(px(x, 42), py(y, 8), 9, null);
        R(x, y, 27, 16, 3, 3, '#8a857c'); R(x, y, 34, 16, 3, 3, '#8a857c');
        break;
      case 'umbrella':
        R(x, y, 30, 24, 5, 34, '#54301f'); R(x, y, 22, 56, 20, 6, '#3a3a3a');
        for (let i = 0; i < 6; i++) R(x, y, 2 + i * 10, 14 - Math.sin(i / 5 * Math.PI) * 10, 11, 12, i % 2 ? '#f7ead0' : pal.accent);
        R(x, y, 30, 0, 5, 8, '#e8a81c');
        break;
      case 'piano': {
        R(x, y, 2, 18, 60, 26, '#1a120a'); R(x, y, 2, 12, 44, 10, '#2a1c10');
        R(x, y, 6, 34, 52, 9, '#ffffff');
        for (let i = 0; i < 9; i++) R(x, y, 9 + i * 6, 34, 3, 6, '#120a06');
        R(x, y, 8, 44, 6, 16, '#1a120a'); R(x, y, 50, 44, 6, 16, '#1a120a');
        R(x, y, 24, 2, 16, 11, '#f7ead0'); R(x, y, 27, 5, 10, 2, '#8a6238'); R(x, y, 27, 9, 10, 2, '#8a6238');
        break;
      }
      case 'workbench':
        R(x, y, 2, 26, 60, 10, '#8a6238'); R(x, y, 6, 36, 8, 24, '#65401f'); R(x, y, 50, 36, 8, 24, '#65401f');
        R(x, y, 8, 12, 20, 14, '#b03024'); R(x, y, 12, 16, 12, 4, '#7e1e14');
        R(x, y, 36, 18, 18, 6, '#c9c9c9'); R(x, y, 48, 12, 6, 10, '#8a8a8a');
        R(x, y, 30, 8, 5, 16, '#e8a81c');
        break;
      case 'bike': {
        const wheel = (cx: number) => {
          const pts: [number, number][] = [[-4,-13],[4,-13],[10,-9],[13,-3],[13,4],[9,10],[3,13],[-5,13],[-11,8],[-13,1],[-12,-7],[-9,-11]];
          pts.forEach(([dx, dy]) => R(x, y, cx + dx, 46 + dy, 5, 5, '#2b1708'));
          R(x, y, cx - 2, 44, 5, 5, '#8a8a8a');
          R(x, y, cx - 10, 45, 21, 3, '#6b6259'); R(x, y, cx - 1, 35, 3, 21, '#6b6259');
        };
        wheel(16); wheel(50);
        const frame: [number, number][] = [[16,44],[21,38],[26,32],[31,28],[37,35],[43,41],[48,45],[38,45],[28,45],[20,45],[33,29],[40,27],[45,26],[47,34],[49,42]];
        frame.forEach(([dx, dy]) => R(x, y, dx, dy, 5, 5, '#c93a2e'));
        R(x, y, 24, 22, 14, 5, '#3a2415'); R(x, y, 42, 20, 12, 4, '#3a3a3a');
        break;
      }
      case 'boxes':
        R(x, y, 6, 30, 30, 30, '#a87a46'); R(x, y, 6, 30, 30, 6, '#c49a5e'); R(x, y, 19, 30, 4, 30, '#8a6238');
        R(x, y, 32, 40, 26, 22, '#96602f'); R(x, y, 32, 40, 26, 5, '#b8844a');
        R(x, y, 14, 8, 26, 24, '#b8844a'); R(x, y, 25, 8, 4, 24, '#8a6238');
        R(x, y, 17, 14, 8, 6, '#f7ead0');
        break;
      case 'sign': {
        // Stand-Schild / Trennwand: zwei Pfosten + Tafel
        R(x, y, 8, 34, 7, 28, '#54301f'); R(x, y, 49, 34, 7, 28, '#54301f');
        R(x, y, 4, 58, 15, 5, '#3a2415'); R(x, y, 45, 58, 15, 5, '#3a2415');
        const variant = SIGN_VARIANTS.find((v) => v.id === o.sign);
        const design = g.signDesigns.find((d) => d.id === o.sign);
        R(x, y, 2, 4, 60, 36, '#2b1708');
        if (design) {
          R(x, y, 5, 7, 54, 30, '#f7ead0');
          design.pixels.forEach((row, j) => {
            for (let i = 0; i < row.length; i++) {
              const col = PIX_PALETTE[row[i]];
              if (col) R(x, y, 6 + i * 1.625, 8 + j * 1.75, 1.8, 1.9, col);
            }
          });
        } else {
          const bg = variant?.bg ?? '#f7ead0';
          const fg = variant?.fg ?? '#2b1708';
          R(x, y, 5, 7, 54, 30, bg);
          R(x, y, 5, 7, 54, 4, 'rgba(255,255,255,0.35)');
          if (o.sign === 'vip') { R(x, y, 26, 9, 12, 7, '#ffd968'); R(x, y, 28, 6, 3, 5, '#ffd968'); R(x, y, 33, 6, 3, 5, '#ffd968'); }
          if (o.sign === 'wc') { R(x, y, 16, 10, 7, 7, fg); R(x, y, 16, 18, 7, 14, fg); R(x, y, 41, 10, 7, 7, fg); R(x, y, 39, 18, 11, 8, fg); R(x, y, 41, 26, 3, 7, fg); R(x, y, 46, 26, 3, 7, fg); }
          const lines = variant?.lines ?? ['SCHILD'];
          c.fillStyle = fg;
          c.font = `${Math.max(11, (lines.some((l) => l.length > 6) ? 15 : 19) * u)}px "VT323", monospace`;
          c.textAlign = 'center'; c.textBaseline = 'middle';
          lines.forEach((line, i) => {
            c.fillText(line, px(x, 32), py(y, lines.length === 1 ? 23 : 16 + i * 14));
          });
          c.textBaseline = 'alphabetic';
        }
        break;
      }
      default: break;
    }
  };

  const drawPerson = (
    ex: number, ey: number,
    opts: { look: number; phase: number; moving: boolean; seated: boolean; role: PersonRole; carrying: string | null; kind?: GuestKind },
  ) => {
    // Einheitliche handgepixelte Figur aus personRows(): gleiche Größe,
    // gleiche Outline, Lauf-Frames ändern nur Arme/Beine (kein Morphing).
    const look = LOOKS[opts.look % LOOKS.length];
    const frame = opts.moving && !opts.seated
      ? (Math.floor(opts.phase / Math.PI) % 2 === 0 ? 1 : 2) : 0;
    const rows = personRows(look.style, opts.role, frame, opts.seated);
    const pal: Record<string, string> = {
      K: '#2b1708', S: look.skin, s: look.skinShade, H: look.hair, h: look.hairDark,
      E: '#2b1708', M: '#a5503a', C: '#e88a7a',
      T: opts.kind === 'rich' ? '#1a1a2e' : opts.kind === 'vielfrass' ? '#e86a1e'
        : opts.role === 'guest' ? look.shirt : opts.role === 'manager' || opts.role === 'security' ? '#2e4057' : '#f7ead0',
      t: look.shirtDark,
      P: opts.kind === 'rich' ? '#1a1a2e' : opts.role === 'guest' ? look.pants : '#3a3a3a',
      O: '#3a2415', W: '#f7ead0', A: '#2a2a2a', R: '#c93a2e', Y: '#ffd968',
      B: opts.role === 'security' ? '#16233c' : look.shirt,
      N: opts.role === 'security' ? '#1e2e4a' : '#2e4057',
    };
    const ps = (opts.kind === 'vielfrass' ? 4.1 : 3) * u; // 1 Sprite-Pixel (Vielfraß ist größer)
    const cx = px(ex, 32);
    const feet = py(ey, 62);
    const left = cx - 10 * ps;
    const top = feet - rows.length * ps;
    // Kleiner eckiger Dither-Schatten unter den Füßen
    c.fillStyle = 'rgba(43,23,8,0.35)';
    for (let i = -6; i <= 5; i += 2) c.fillRect(cx + i * ps, feet - 1 * u, ps, 2 * u);
    for (let i = -5; i <= 4; i += 2) c.fillRect(cx + i * ps, feet + 1 * u, ps, 2 * u);
    if (opts.seated) { // Stuhllehne hinter der Figur, passend zur Sitz-Map
      c.fillStyle = '#7a4a26';
      c.fillRect(left, top + 8 * ps, ps, 7 * ps);
      c.fillRect(left + 19 * ps, top + 8 * ps, ps, 7 * ps);
      c.fillStyle = '#96602f';
      c.fillRect(left, top + 8 * ps, 20 * ps, ps);
    }
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const col = pal[row[i]];
        if (!col) continue;
        c.fillStyle = col;
        c.fillRect(left + i * ps, top + j * ps, Math.ceil(ps), Math.ceil(ps));
      }
    });
    if (opts.role === 'security' || opts.kind === 'rich') { // Sonnenbrille
      c.fillStyle = '#120a06';
      c.fillRect(left + 5 * ps, top + 5 * ps, 10 * ps, 1.6 * ps);
      c.fillStyle = '#3a5a72';
      c.fillRect(left + 6 * ps, top + 5.3 * ps, 2 * ps, ps * 0.7);
    }
    if (opts.kind === 'vielfrass') { // Lätzchen + großer Bauch
      c.fillStyle = '#f7ead0';
      c.fillRect(left + 6 * ps, top + 9 * ps, 8 * ps, 5 * ps);
      c.fillStyle = '#c93a2e';
      c.fillRect(left + 8 * ps, top + 10.5 * ps, 4 * ps, 2 * ps);
    }
    if (opts.kind === 'rich') { // Glitzer-Pixel
      c.fillStyle = '#ffd968';
      for (let i = 0; i < 5; i++) {
        const gx = left + ((i * 5 + Math.floor(time * 3)) % 20) * ps;
        const gy = top + ((i * 4 + Math.floor(time * 2)) % 16) * ps;
        c.fillRect(gx, gy, ps, ps);
        c.fillRect(gx - ps * 0.7, gy + ps * 0.3, ps * 2.4, ps * 0.4);
      }
    }
    if (opts.carrying) { // Tablett in der rechten Hand
      const trayX = left + 15 * ps;
      const trayY = top + 12 * ps;
      c.fillStyle = '#2b1708';
      c.fillRect(trayX, trayY, 8 * ps, ps);
      c.fillStyle = '#c9c9c9';
      c.fillRect(trayX + ps * 0.5, trayY, 7 * ps, ps * 0.6);
      drawDish(trayX + 4 * ps, trayY - 2 * ps, 12, opts.carrying);
    }
  };

  // Anbauten: Büro (links) und Abstellkammer (rechts), nur Erdgeschoss
  if (floor === 0 && (b.office || b.storage > 0)) {
    const drawRoom = (rx: number, floorCol: string, floorCol2: string) => {
      for (let yy = 1; yy <= 4; yy++) for (let xx = rx; xx <= rx + 3; xx++) {
        R(xx, yy, 0, 0, 64, 64, (xx + yy) % 2 ? floorCol : floorCol2);
        R(xx, yy, 0, 0, 64, 3, 'rgba(90,60,30,0.3)');
        if (yy === 1) R(xx, yy, 0, 0, 64, 14, pal.wall);
        if (yy === 4) R(xx, yy, 0, 50, 64, 14, pal.wall);
        if (xx === rx) R(xx, yy, 0, 0, 12, 64, pal.wall);
        if (xx === rx + 3) R(xx, yy, 52, 0, 12, 64, pal.wall);
      }
    };
    const roomLabel = (rx: number, text: string) => {
      c.fillStyle = '#2b1708';
      c.fillRect(px(rx, 20), py(0, 38), 216 * u, 24 * u);
      c.fillStyle = '#ffd968';
      c.font = `${Math.max(13, 19 * u)}px "VT323", monospace`;
      c.textAlign = 'center';
      c.fillText(text, px(rx + 2, 0), py(0, 56));
    };
    if (b.office) {
      drawRoom(-4, '#d8c8a4', '#cbb488');
      // Schreibtisch + Computer + Stuhl
      R(-3, 2, 6, 30, 116, 26, '#7a4a26'); R(-3, 2, 6, 30, 116, 7, '#96602f');
      R(-3, 2, 34, 2, 44, 30, '#2a2a2a'); R(-3, 2, 38, 6, 36, 22, '#9ad1ff');
      R(-3, 2, 42, 10, 20, 4, '#ffffff'); R(-3, 2, 42, 17, 14, 4, '#2e6f8e');
      R(-2, 2, 16, 40, 30, 6, '#e6e0d0');
      // Aktenschrank + Pflanze + Papierstapel
      R(-4, 1, 16, 16, 34, 46, '#8a857c');
      for (let i = 0; i < 3; i++) { R(-4, 1, 20, 22 + i * 14, 26, 9, '#6b6259'); R(-4, 1, 29, 25 + i * 14, 8, 3, '#d8d2c4'); }
      R(-1, 4, 34, 30, 20, 16, '#a5502e');
      R(-1, 4, 28, 8, 32, 24, '#3f7d3a'); R(-1, 4, 36, 2, 16, 12, '#4c9440');
      R(-4, 3, 22, 34, 26, 20, '#f7ead0'); R(-4, 3, 26, 39, 18, 3, '#8a6238'); R(-4, 3, 26, 45, 14, 3, '#8a6238');
      roomLabel(-4, 'BÜRO');
      if (b.staff.manager > 0) {
        // Manager sitzt im Büro und macht Papierkram
        drawPerson(-2, 2.35, {
          look: 4, phase: time * 2, moving: false, seated: true,
          role: 'manager', carrying: null,
        });
        if (Math.sin(time * 2.4) > 0.4) R(-2, 2, 44, 34, 16, 12, '#ffffff');
      }
    }
    if (b.storage > 0) {
      const rx = s.cols;
      drawRoom(rx, '#b8b0a0', '#a8a092');
      // Regale oben und rechts, füllen sich mit Vorrats-Paketen
      for (let i = 0; i < 4; i++) {
        R(rx + i, 1, 4, 18, 56, 8, '#6e4c28'); R(rx + i, 1, 4, 42, 56, 8, '#6e4c28');
      }
      R(rx + 3, 2, 40, 4, 10, 116, '#6e4c28');
      const cap = storageCap(b);
      for (let i = 0; i < cap; i++) {
        const shelf = Math.floor(i / 10);
        const slot = i % 10;
        const bx = rx + Math.floor(slot / 3);
        const dx = 8 + (slot % 3) * 18;
        const by = shelf === 0 ? 1 : shelf === 1 ? 2 : 3;
        const dy = shelf === 0 ? (slot % 2 ? 26 : 2) : 8 + (shelf - 1) * 24;
        if (i < b.supplies) {
          R(bx, by, dx, dy, 16, 15, '#c49a5e');
          R(bx, by, dx, dy, 16, 4, '#a87a46');
          R(bx, by, dx + 6, dy, 4, 15, '#8a6238');
        } else {
          R(bx, by, dx, dy + 12, 16, 3, 'rgba(0,0,0,0.18)');
        }
      }
      // Säcke am Boden
      R(rx, 4, 16, 24, 26, 30, '#b8a888'); R(rx, 4, 22, 16, 14, 10, '#a89878');
      R(rx + 1, 4, 30, 30, 24, 26, '#c9bfa4');
      roomLabel(rx, `LAGER ${b.supplies}/${cap}`);
    }
  }

  // Wand-Deko zuerst, dann Teppiche, dann sortiert
  for (const o of b.objects) if (o.floor === floor && itemOf(o.type).wall) drawObject(o);
  for (const o of b.objects) if (o.floor === floor && o.type === 'rug') drawObject(o);
  type Drawable = { y: number; draw: () => void };
  const drawables: Drawable[] = [];
  for (const o of b.objects) {
    if (o.floor !== floor || o.type === 'rug' || itemOf(o.type).wall) continue;
    drawables.push({ y: o.y + 0.4, draw: () => drawObject(o) });
  }
  for (const cust of rt.customers) {
    if (cust.floor !== floor) continue;
    drawables.push({
      y: cust.y + 0.5,
      draw: () => drawPerson(cust.x, cust.y, {
        look: cust.look, phase: cust.phase, moving: cust.moving,
        seated: ['ordering', 'waitingFood', 'eating', 'waitingPay'].includes(cust.state),
        role: 'guest', carrying: null, kind: cust.kind,
      }),
    });
  }
  for (const st of rt.staff) {
    if (st.floor !== floor) continue;
    const order = st.orderId != null ? rt.orders.find((o) => o.id === st.orderId) : undefined;
    drawables.push({
      y: st.y + 0.5,
      draw: () => drawPerson(st.x, st.y, {
        look: st.look, phase: st.phase, moving: st.moving, seated: false,
        role: st.role, carrying: st.state === 'deliver' && order ? order.dish : null,
      }),
    });
  }
  drawables.sort((a, z) => a.y - z.y).forEach((d) => d.draw());

  // Essen auf dem Tisch
  for (const cust of rt.customers) {
    if (cust.floor === floor && cust.state === 'eating' && cust.dish && cust.tableKey) {
      const [tx, ty] = cust.tableKey.split(',').map(Number);
      drawDish(px(tx, 32), py(ty, 34), 17, cust.dish);
    }
  }
  // Koch-Fortschritt
  for (const o of b.objects) {
    if (o.type !== 'device' || o.floor !== floor) continue;
    const order = rt.orders.find((x) => x.deviceKey === key(o.x, o.y, o.floor) && (x.status === 'cooking' || x.status === 'ready' || x.status === 'delivering'));
    if (!order) continue;
    const bx = px(o.x, 4), by = py(o.y, -14);
    c.fillStyle = '#120a06'; c.fillRect(bx - 3 * u, by - 3 * u, 62 * u, 15 * u);
    c.fillStyle = '#4a2c14'; c.fillRect(bx, by, 56 * u, 9 * u);
    c.fillStyle = order.status === 'cooking' ? '#f2a81c' : '#4cc450';
    c.fillRect(bx, by, 56 * u * (order.status === 'cooking' ? clamp(order.t / order.dur, 0, 1) : 1), 9 * u);
    if (order.status !== 'cooking') drawDish(px(o.x, 32), py(o.y, -26), 13, order.dish);
  }
  // Sprechblasen + Geduld
  for (const cust of rt.customers) {
    if (cust.floor !== floor) continue;
    const cx = px(cust.x, 32), topY = py(cust.y, -62);
    if (['ordering', 'waitingFood', 'waitingSeat', 'waitingPay'].includes(cust.state)) {
      c.fillStyle = '#ffffff'; c.fillRect(cx - 24 * u, topY - 24 * u, 48 * u, 44 * u);
      c.fillStyle = '#ddd5c2'; c.fillRect(cx - 24 * u, topY - 24 * u, 48 * u, 5 * u);
      c.fillStyle = '#ffffff'; c.fillRect(cx - 5 * u, topY + 20 * u, 10 * u, 9 * u);
      if (cust.kind === 'vielfrass' && cust.state === 'waitingSeat') {
        c.fillStyle = '#e83a2a'; c.font = `${Math.max(22, 34 * u)}px "VT323", monospace`;
        c.textAlign = 'center'; c.fillText('!', cx, topY + 8 * u);
      } else if (cust.state === 'waitingFood' && cust.dish) drawDish(cx, topY - 2 * u, 16, cust.dish);
      else if (cust.state === 'waitingPay') {
        c.fillStyle = '#3f7d3a'; c.font = `${Math.max(18, 26 * u * 2)}px "VT323", monospace`;
        c.textAlign = 'center'; c.fillText('€', cx, topY);
      } else {
        const n = 1 + Math.floor(time * 2 + cust.id) % 3;
        c.fillStyle = '#8a6238';
        for (let i = 0; i < n; i++) c.fillRect(cx - 14 * u + i * 12 * u, topY - 6 * u, 7 * u, 7 * u);
      }
    }
    if ((cust.state === 'waitingFood' || cust.state === 'waitingSeat') && cust.patience < cust.maxPatience * 0.55) {
      const frac = clamp(cust.patience / cust.maxPatience, 0, 1);
      c.fillStyle = '#120a06'; c.fillRect(cx - 26 * u, topY + 30 * u, 52 * u, 11 * u);
      c.fillStyle = frac > 0.3 ? '#e8a81c' : '#e83a2a';
      c.fillRect(cx - 24 * u, topY + 32 * u, 48 * u * frac, 7 * u);
    }
  }
  // Herzen & Texte
  for (const h of rt.hearts) {
    if (h.t < 0 || h.floor !== floor) continue;
    const hx = px(h.x + h.vx * h.t, 32), hy = py(h.y - h.t * 0.55, 0);
    const rows = ['XX.XX', 'XXXXX', 'XXXXX', '.XXX.', '..X..'];
    c.fillStyle = '#e84a6f';
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) if (row[i] === 'X') c.fillRect(hx + (i - 2) * 4 * u, hy + j * 4 * u, 4 * u, 4 * u);
    });
  }
  c.font = `${Math.max(16, 21 * u * 2)}px "VT323", monospace`;
  c.textAlign = 'center';
  for (const f of rt.floats) {
    if (f.floor !== floor) continue;
    const fy = py(f.y - f.t * 0.5, 0);
    c.globalAlpha = clamp(1.6 - f.t, 0, 1);
    c.fillStyle = '#120a06'; c.fillText(f.text, px(f.x, 33), fy + 2);
    c.fillStyle = f.color; c.fillText(f.text, px(f.x, 32), fy);
    c.globalAlpha = 1;
  }
  // Notfall-Effekte
  const ev = rt.event;
  if (ev) {
    if (ev.kind === 'water' || ev.kind === 'toilet') {
      for (let i = 0; i < 7; i++) {
        const wx = 2 + ((i * 37) % Math.max(3, s.cols - 4));
        const wy = 3 + ((i * 23) % Math.max(3, s.rows - 5));
        R(wx, wy, 8, 36, 48, 8, 'rgba(58,140,200,0.55)');
        R(wx, wy, 2, 42, 60, 8, 'rgba(58,140,200,0.55)');
        R(wx, wy, 14, 50, 36, 6, 'rgba(58,140,200,0.45)');
        c.fillStyle = 'rgba(180,225,255,0.7)';
        c.fillRect(px(wx, 18 + Math.sin(time * 3 + i) * 6), py(wy, 40), 12 * u, 3 * u);
      }
    }
    if (ev.kind === 'fire' || ev.kind === 'fridge') {
      for (let i = 0; i < 10; i++) {
        const t2 = (time * 0.7 + i * 0.13) % 1;
        c.fillStyle = `rgba(90,90,90,${0.5 * (1 - t2)})`;
        const sx2 = px(3, 32) + Math.round(Math.sin(time * 2 + i) * 3) * 5 * u;
        const sz2 = (10 + t2 * 26) * u;
        c.fillRect(sx2 - sz2 / 2, py(2, 10) - t2 * 90 * u, sz2, sz2 * 0.7);
        c.fillRect(sx2 - sz2 / 3, py(2, 10) - t2 * 90 * u - sz2 * 0.35, sz2 * 0.66, sz2 * 0.4);
      }
    }
    if (ev.kind === 'pests') {
      c.fillStyle = '#2a2a2a';
      for (let i = 0; i < 8; i++) {
        const fx2 = px(2 + (i * 29) % Math.max(3, s.cols - 4), 32 + Math.sin(time * 7 + i * 2) * 18);
        const fy2 = py(3 + (i * 17) % Math.max(3, s.rows - 5), 20 + Math.cos(time * 9 + i) * 12);
        c.fillRect(fx2, fy2, 5 * u, 4 * u);
      }
    }
    if (ev.kind === 'power' && Math.sin(time * 17) > 0.4) {
      c.fillStyle = 'rgba(10,10,30,0.45)'; c.fillRect(0, 0, VIEW_W, VIEW_H);
    }
    if (ev.kind === 'device' && ev.deviceKey) {
      const [dx, dy, df] = ev.deviceKey.split(',').map(Number);
      if (df === floor) {
        for (let i = 0; i < 7; i++) {
          R(dx, dy, 8 + i * 7, 8 + i * 7, 7, 7, '#e83a2a');
          R(dx, dy, 49 - i * 7, 8 + i * 7, 7, 7, '#e83a2a');
        }
      }
    }
  }
  // Abend
  if (evening > 0) {
    c.fillStyle = `rgba(24,20,58,${(evening * 0.32).toFixed(3)})`;
    c.fillRect(0, 0, VIEW_W, VIEW_H);
    for (const o of b.objects) if (o.type === 'lamp' && o.floor === floor) {
      // Dither-Lichtkegel aus einzelnen Pixeln statt weichem Verlauf
      for (let dy = -9; dy <= 9; dy++) for (let dx = -9; dx <= 9; dx++) {
        const d = Math.abs(dx) + Math.abs(dy);
        if (d > 9 || (dx + dy) % 2 !== 0) continue;
        c.fillStyle = `rgba(255,205,90,${(0.34 * evening * (1 - d / 11)).toFixed(3)})`;
        c.fillRect(px(o.x, 32 + dx * 13), py(o.y, 18 + dy * 13), 13 * u, 13 * u);
      }
    }
  }
  // Mitspieler-Marker (Koop): farbige Fahne + Name an ihrer Kamera-Position
  for (const m of markers) {
    if (m.floor !== floor) continue;
    const mx = px(m.x, 0), my = py(m.y, 0);
    c.fillStyle = 'rgba(0,0,0,0.35)';
    c.fillRect(mx - 3 * u, my - 3 * u, 6 * u, 6 * u);
    c.fillStyle = m.color;
    c.fillRect(mx - 2 * u, my - 46 * u, 4 * u, 46 * u);
    c.fillRect(mx + 2 * u, my - 46 * u, 22 * u, 14 * u);
    c.fillRect(mx + 2 * u, my - 32 * u, 14 * u, 6 * u);
    c.font = `${Math.max(13, 17 * u * 2)}px "VT323", monospace`;
    c.textAlign = 'center';
    const tw = c.measureText(m.name).width + 14 * u;
    c.fillStyle = 'rgba(18,10,6,0.85)';
    c.fillRect(mx - tw / 2, my - 72 * u, tw, 22 * u);
    c.fillStyle = m.color;
    c.fillRect(mx - tw / 2, my - 72 * u, tw, 3 * u);
    c.fillStyle = '#f7ead0';
    c.fillText(m.name, mx, my - 55 * u);
  }
  // Vorschau
  if (hover && tool.kind !== 'none') {
    const { x, y } = hover;
    if (tool.kind === 'build') {
      const check = canPlace(b, tool.item, x, y, floor);
      const cost = g.mode === 'sandbox' ? 0 : itemOf(tool.item).cost;
      const ok = check.ok && g.money >= cost;
      c.globalAlpha = 0.75;
      drawObject({ x, y, floor, type: tool.item, sign: tool.sign });
      c.globalAlpha = 1;
      c.fillStyle = ok ? 'rgba(76,196,80,0.28)' : 'rgba(232,58,42,0.4)';
      c.fillRect(px(x, 0), py(y, 0), cam.scale, cam.scale);
      c.strokeStyle = ok ? '#4cc450' : '#e83a2a'; c.lineWidth = 3;
      c.strokeRect(px(x, 0) + 1.5, py(y, 0) + 1.5, cam.scale - 3, cam.scale - 3);
    } else {
      const o = objAt(b, x, y, floor);
      c.fillStyle = o ? 'rgba(232,58,42,0.35)' : 'rgba(255,255,255,0.12)';
      c.fillRect(px(x, 0), py(y, 0), cam.scale, cam.scale);
      c.strokeStyle = o ? '#e83a2a' : '#f7ead0'; c.lineWidth = 3;
      c.strokeRect(px(x, 0) + 1.5, py(y, 0) + 1.5, cam.scale - 3, cam.scale - 3);
    }
  }
}

/* ===== Hauptmenü: handgepixelte Abend-Szene (240x160 Raster, 4px/Pixel) ===== */
function drawMenuScene(c: CanvasRenderingContext2D, time: number) {
  const P = 4;
  const R = (x: number, y: number, w: number, h: number, col: string) => {
    c.fillStyle = col; c.fillRect(x * P, y * P, w * P, h * P);
  };
  const hash = (x: number, y: number) => ((x * 73 + y * 149) % 97 + 97) % 97;
  // Himmel: Farbbänder mit Dithering-Übergängen statt Verlauf
  const bands = ['#141a38', '#1c2450', '#2a2a5e', '#4a2a5e', '#7a3a52', '#b85a3a'];
  bands.forEach((col, i) => {
    R(0, i * 11, 240, 11, col);
    if (i > 0) for (let x = 0; x < 240; x++) for (let y = 0; y < 3; y++)
      if ((x + y) % 2 === 0 && hash(x, i * 7 + y) % 3 !== 0) R(x, i * 11 - 3 + y, 1, 1, col);
  });
  // Sterne (einzelne Pixel, blinken)
  for (let i = 0; i < 90; i++) {
    const sx = hash(i, 3) * 2 + (i % 7), sy = hash(i, 11) % 42;
    if (Math.sin(time * 2 + i * 1.7) > -0.4) R(sx % 240, sy, 1, 1, i % 5 ? '#f7ead0' : '#ffd968');
  }
  // Mond als gestufte Pixel-Scheibe
  const moon: [number, number, number][] = [[4,0,6],[2,1,10],[1,2,12],[0,4,14],[0,6,13],[1,9,11],[3,11,8]];
  moon.forEach(([dx, dy, w]) => R(206 + dx, 6 + dy, w, dy === 4 || dy === 6 ? 2 : 1, '#f2e3c2'));
  R(210, 9, 2, 2, '#d8c8a4'); R(214, 13, 3, 2, '#d8c8a4'); R(208, 14, 2, 1, '#d8c8a4');
  // Ferne Häuser-Silhouetten mit Fenstern
  const houses: [number, number, number][] = [[0, 52, 30], [26, 46, 24], [188, 48, 26], [212, 54, 28]];
  houses.forEach(([hx, hy, hw], hi) => {
    R(hx, hy, hw, 84 - hy, '#241832');
    for (let i = 0; i < hw / 2; i++) R(hx + i, hy - Math.floor(i / 3), 1, 1, '#1a1226');
    for (let wy = hy + 6; wy < 80; wy += 9) for (let wx = hx + 4; wx < hx + hw - 4; wx += 8)
      if (hash(wx, wy + hi) % 3) { R(wx, wy, 3, 4, '#e8a81c'); R(wx, wy, 3, 1, '#ffd968'); }
  });
  // Bäume links/rechts: gestuftes Laub mit Lichtpixeln
  const tree = (tx: number, s: number) => {
    R(tx + 4 * s, 96, 3 * s, 26, '#3a2415'); R(tx + 3 * s, 104, 1, 8, '#54301f');
    const blobs: [number, number, number, number][] = [[2,70,9,10],[0,78,13,12],[3,88,8,8],[8,74,7,9]];
    blobs.forEach(([dx, dy, w, h]) => {
      R(tx + dx * s, dy, w * s, h, '#1e4423');
      for (let i = 0; i < 26; i++) {
        const lx = tx + dx * s + (hash(i, tx + dy) % (w * s)), ly = dy + (hash(i, dy + 5) % h);
        R(lx, ly, 1, 1, i % 4 ? '#2e5a2a' : '#4c9440');
      }
    });
  };
  tree(6, 1); tree(214, 1);
  // Hauptgebäude: Pizzeria
  const bx = 52, bw = 136, by = 58;
  R(bx, by, bw, 64, '#e8d3a8');
  for (let y = by; y < by + 64; y++) for (let x = bx; x < bx + bw; x++) {
    const h = hash(x, y);
    if (h % 23 === 0) R(x, y, 1, 1, '#d8bc88');
    if (h % 41 === 0) R(x, y, 2, 1, '#c9a86a');
    if (y > by + 44 && (x + y) % 9 === 0) R(x, y, 3, 1, '#b8844a'); // Ziegel unten
  }
  R(bx, by + 46, bw, 2, '#8e4430');
  // Dach mit Ziegeln (gestuft)
  for (let i = 0; i < 12; i++) {
    R(bx - 6 + i * 2, by - 12 + i, bw + 12 - i * 4, 1, i % 2 ? '#9c3a2a' : '#b84a34');
    for (let x = bx - 6 + i * 2; x < bx + bw + 6 - i * 2; x += 6) R(x + (i % 2) * 3, by - 12 + i, 1, 1, '#7e2a1e');
  }
  R(bx + 18, by - 22, 10, 12, '#8e4430'); R(bx + 16, by - 24, 14, 3, '#6e3426');
  for (let i = 0; i < 6; i++) { // Rauch-Pixel
    const t = (time * 0.35 + i / 6) % 1;
    const sx = bx + 21 + Math.sin(time + i * 2) * 3 + t * 10, sy = by - 27 - t * 22;
    const sz = 2 + Math.floor(t * 4);
    R(Math.round(sx), Math.round(sy), sz, Math.max(1, sz - 1), t < 0.5 ? '#a8a29a' : '#6b6259');
  }
  // Schild
  R(bx + 28, by + 2, 80, 15, '#2b1708'); R(bx + 30, by + 4, 76, 11, '#54301f');
  for (let x = bx + 30; x < bx + 106; x += 5) R(x, by + 4, 1, 1, '#6b4226');
  c.fillStyle = '#ffd968';
  c.font = '13px "Press Start 2P", monospace';
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText('PIZZERIA', (bx + 68) * P, (by + 10) * P);
  R(bx + 24, by + 6, 3, 3, '#ffd968'); R(bx + 109, by + 6, 3, 3, '#ffd968');
  // Fenster oben (warm, mit Silhouetten)
  [bx + 10, bx + 34, bx + 88, bx + 112].forEach((wx, i) => {
    R(wx - 1, by + 21, 16, 15, '#54301f'); R(wx, by + 22, 14, 13, '#f2a81c');
    R(wx, by + 22, 14, 3, '#ffd968'); R(wx + 6, by + 22, 2, 13, '#54301f');
    if (i % 2 === 0) { R(wx + 2, by + 29, 4, 6, '#7a3a1e'); R(wx + 3, by + 26, 3, 3, '#7a3a1e'); }
    R(wx - 2, by + 36, 18, 2, '#6b4226');
    for (let f = 0; f < 5; f++) R(wx + f * 3, by + 34, 2, 2, f % 2 ? '#e84a6f' : '#c93a2e');
  });
  // Markise gestreift
  for (let i = 0; i < 17; i++) {
    R(bx + 6 + i * 8, by + 42, 8, 5, i % 2 ? '#f7ead0' : '#c93a2e');
    R(bx + 6 + i * 8, by + 47, 8, 2, i % 2 ? '#d8c8a4' : '#9c2a20');
  }
  // Schaufenster + Tür
  [bx + 10, bx + 92].forEach((wx) => {
    R(wx - 1, by + 50, 36, 14, '#54301f'); R(wx, by + 51, 34, 12, '#f2c531');
    R(wx, by + 51, 34, 3, '#ffe08a');
    R(wx + 4, by + 57, 8, 6, '#8a5a2e'); R(wx + 22, by + 57, 8, 6, '#8a5a2e');
    R(wx + 6, by + 53, 3, 4, '#5a3a1e'); R(wx + 24, by + 53, 3, 4, '#5a3a1e');
    for (let i = 0; i < 6; i++) R(wx + 2 + i * 6, by + 52, 1, 2, '#fff3c9');
  });
  R(bx + 58, by + 49, 20, 15, '#2b1708'); R(bx + 60, by + 50, 7, 14, '#7ab8cc'); R(bx + 69, by + 50, 7, 14, '#7ab8cc');
  R(bx + 61, by + 52, 2, 5, '#cfeeff'); R(bx + 66, by + 57, 2, 2, '#e8a81c'); R(bx + 68, by + 57, 2, 2, '#e8a81c');
  // Lichterkette
  for (let x = bx + 2; x < bx + bw - 2; x += 4) {
    const sag = Math.round(Math.sin((x - bx) / bw * Math.PI * 4) * 2);
    R(x, by + 40 + sag, 1, 1, '#2b1708');
    R(x, by + 41 + sag, 2, 2, ['#ffd968', '#e84a6f', '#4c9440', '#9ad1ff'][(x / 4) % 4 | 0]);
  }
  // Gehweg + Straße mit Kopfstein-Pixeln
  R(0, 122, 240, 10, '#8a857c');
  for (let x = 0; x < 240; x += 12) R(x, 122, 1, 10, '#6b6259');
  for (let i = 0; i < 140; i++) R(hash(i, 21) % 240, 123 + (hash(i, 31) % 8), 1, 1, i % 3 ? '#9a958c' : '#6b6259');
  R(0, 132, 240, 28, '#33302e');
  for (let y = 134; y < 160; y += 5) for (let x = (y % 10); x < 240; x += 11) R(x, y, 6, 1, '#45413e');
  for (let x = 4; x < 240; x += 24) R(x, 145, 12, 2, '#d8c8a4');
  // Laternen mit Dither-Lichtkegel
  [30, 202].forEach((lx) => {
    for (let dy = 0; dy < 26; dy++) for (let dx = -dy; dx <= dy; dx++)
      if ((dx + dy) % 2 === 0) R(lx + dx, 96 + dy, 1, 1, 'rgba(255,205,90,0.20)');
    R(lx, 96, 2, 28, '#241207'); R(lx - 2, 90, 6, 7, '#241207'); R(lx - 1, 91, 4, 5, '#ffd968');
    R(lx - 3, 88, 8, 2, '#241207');
  });
  // Kisten, Pflanze, Katze
  R(bx - 14, 112, 10, 10, '#a87a46'); R(bx - 14, 112, 10, 2, '#c49a5e'); R(bx - 10, 112, 2, 10, '#8a6238');
  R(bx - 11, 104, 8, 8, '#96602f'); R(bx - 8, 104, 2, 8, '#7a4a26');
  R(bx + bw + 4, 114, 8, 8, '#a5502e');
  [[0,106],[3,102],[6,106],[2,109],[5,109]].forEach(([dx, dy]) => R(bx + bw + 4 + dx, dy, 3, 4, '#2e5a2a'));
  // Zwei handgepixelte Gäste auf dem Gehweg (gleiche Grundfigur wie im Spiel,
  // nur kleiner): großer Kopf, zwei Augen, klare Frisur, keine Zufallsdetails.
  const menuPerson = (mx: number, my: number, pal: Record<string, string>, longHair: boolean) => {
    const map = [
      '..KKKK..',
      longHair ? '.KHHHHK.' : '.KHHHHK.',
      longHair ? '.HSESSH.' : '.KSESSK.',
      longHair ? '.HSMMSH.' : '.KSMMSK.',
      '..KSSK..',
      '.KTTTTK.',
      'KTKTTKTK',
      'KSKTTKSK',
      '..KTTK..',
      '.KPPPPK.',
      '.KPK.KP.',
      'KOO..OOK',
    ];
    map.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const col = pal[row[i]];
        if (col) R(mx + i, my + j, 1, 1, col);
      }
    });
  };
  menuPerson(92, 110, { K: '#2b1708', H: '#3a2415', S: '#f2c094', E: '#2b1708', M: '#a5503a', T: '#c93a2e', P: '#2e4057', O: '#3a2415' }, false);
  menuPerson(140, 110, { K: '#2b1708', H: '#14100c', S: '#8a5a3b', E: '#2b1708', M: '#7e3a2a', T: '#2a8a7a', P: '#6b2d4a', O: '#241207' }, true);
  const tail = Math.sin(time * 3) > 0 ? 0 : 1;
  R(168, 118, 7, 4, '#2a2a2a'); R(174, 115, 4, 4, '#2a2a2a');
  R(174, 113, 1, 2, '#2a2a2a'); R(177, 113, 1, 2, '#2a2a2a');
  R(176, 117, 1, 1, '#ffd968'); R(166, 116 - tail, 2, 3, '#2a2a2a');
}

/* ============================== Ziele ============================== */

interface Quest { id: string; label: string; reward: number; value: (g: Game) => number; target: number; format: (g: Game) => string }
const QUESTS: Quest[] = [
  { id: 'earn500', label: 'Verdiene insgesamt 500 €', reward: 100, value: (g) => g.totalEarned, target: 500, format: (g) => `${fmt(Math.min(g.totalEarned, 500))} / 500 €` },
  { id: 'serve25', label: 'Serviere 25 Gerichte', reward: 120, value: (g) => g.served, target: 25, format: (g) => `${Math.min(g.served, 25)} / 25` },
  { id: 'branch2', label: 'Besitze 2 Filialen', reward: 250, value: (g) => g.branches.length, target: 2, format: (g) => `${g.branches.length} / 2 Filialen` },
  { id: 'types2', label: 'Besitze 2 Restaurant-Typen', reward: 300, value: (g) => new Set(g.branches.map((b) => b.type)).size, target: 2, format: (g) => `${new Set(g.branches.map((b) => b.type)).size} / 2 Typen` },
  { id: 'big', label: 'Eine Filiale als Großes Restaurant ausbauen', reward: 500, value: (g) => Math.max(...g.branches.map((b) => b.size)), target: 3, format: (g) => SIZES[Math.max(...g.branches.map((b) => b.size))].name },
  { id: 'earn5000', label: 'Verdiene insgesamt 5.000 €', reward: 600, value: (g) => g.totalEarned, target: 5000, format: (g) => `${fmt(Math.min(g.totalEarned, 5000))} / 5.000 €` },
  { id: 'mall', label: 'Baue ein Einkaufszentrum (3 Etagen)', reward: 1500, value: (g) => Math.max(...g.branches.map((b) => b.size)), target: 4, format: (g) => SIZES[Math.max(...g.branches.map((b) => b.size))].name },
  { id: 'empire', label: 'Besitze 4 Filialen', reward: 1000, value: (g) => g.branches.length, target: 4, format: (g) => `${g.branches.length} / 4 Filialen` },
];

const TUTORIAL = [
  { title: 'Willkommen in deiner Garage!', text: 'Hier startet dein Pizza-Imperium: ein alter Ofen, ein Tisch, Kartons und dein Fahrrad. Ziel: irgendwann ein Einkaufszentrum mit 3 Etagen!' },
  { title: 'Tisch platzieren', text: 'Wähle unten im Bau-Shop „Tisch + Stühle“ und klicke auf ein freies Feld. Mehr Tische = mehr Gäste gleichzeitig.' },
  { title: 'Ofen platzieren', text: 'Ein zweiter Pizzaofen hilft gegen Wartezeiten. Platziere ihn am besten neben den ersten Ofen.' },
  { title: 'Pizzeria öffnen', text: 'Alles bereit? Öffne deine Garage für Gäste – mit dem Öffnen-Button über dem Spielfeld.' },
  { title: 'Erster Gast wird bedient', text: 'Ohne Personal machst du alles selbst: langsam! Gast setzt sich, bestellt, du backst und kassierst. Warte, bis das erste Gericht serviert ist.' },
  { title: 'Personal anstellen', text: 'Öffne den Reiter „Personal“ und stelle einen Koch oder Kellner ein. Achtung: Jeder kostet Lohn pro Tag!' },
  { title: 'Deko kaufen', text: 'Pflanzen, Lampen und Poster erhöhen die Attraktivität: mehr Geduld, mehr Trinkgeld, bessere Sterne. Kaufe ein Deko-Stück.' },
  { title: 'Dein großes Ziel', text: 'Verdiene Geld, baue die Garage zur Filiale aus, kaufe im Reiter „Filialen“ neue Standorte, stelle Manager ein und schalte Café, Eisdiele, Burger-Laden und Sushi-Bar frei. Viel Erfolg!' },
];

/* ============================== App ============================== */

async function api(action: string, args: Record<string, unknown>) {
  const res = await fetch("actions", {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ action, args }),
  });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json || json.error) throw new Error(json?.error || `HTTP ${res.status}`);
  return json.data;
}

/* ============================== Spieler-Profile (ohne Passwort) ============================== */

interface AvatarCfg { skin: number; hairStyle: HairStyle; hair: number; shirt: number }
interface Profile { recordId: string; pid: string; name: string; avatar: AvatarCfg }
const SKIN_TONES = ['#f7d7b0', '#f2c094', '#d9a066', '#c98a5e', '#8a5a3b', '#6e452a'];
const SKIN_SHADES = ['#e0b184', '#d99a68', '#b87e42', '#a86e42', '#6e452a', '#54301f'];
const HAIR_COLORS = ['#3a2415', '#14100c', '#c98a2d', '#a52a21', '#7a7a7a', '#e84a6f', '#2e6f8e', '#4c9440'];
const SHIRT_COLORS = ['#c93a2e', '#2e6f8e', '#3f7d3a', '#e8a81c', '#7a4a9e', '#e84a6f', '#2a8a7a', '#e6e0d0'];
const HAIR_STYLE_LABELS: { id: HairStyle; label: string }[] = [
  { id: 'short', label: 'Kurz' }, { id: 'long', label: 'Lang' },
  { id: 'ponytail', label: 'Zopf' }, { id: 'cap', label: 'Kappe' },
  { id: 'beard', label: 'Bart' }, { id: 'bald', label: 'Glatze' },
];
const avatarColor = (a: AvatarCfg) => SHIRT_COLORS[clamp(a.shirt, 0, SHIRT_COLORS.length - 1)];

function AvatarCanvas({ avatar, px = 3 }: { avatar: AvatarCfg; px?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const skin = SKIN_TONES[clamp(avatar.skin, 0, SKIN_TONES.length - 1)];
    const pal: Record<string, string> = {
      K: '#2b1708', S: skin, s: SKIN_SHADES[clamp(avatar.skin, 0, SKIN_SHADES.length - 1)],
      H: HAIR_COLORS[clamp(avatar.hair, 0, HAIR_COLORS.length - 1)], h: '#241207',
      E: '#2b1708', M: '#a5503a', C: '#e88a7a',
      T: avatarColor(avatar), t: 'rgba(0,0,0,0.35)', P: '#2e4057', O: '#3a2415',
      W: '#f7ead0', A: '#2a2a2a', R: '#c93a2e', Y: '#ffd968',
      B: avatarColor(avatar), N: '#2e4057',
    };
    personRows(avatar.hairStyle, 'guest', 0, false).forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const col = pal[row[i]];
        if (!col) continue;
        ctx.fillStyle = col;
        ctx.fillRect(i * px, j * px, px, px);
      }
    });
  }, [avatar, px]);
  return <canvas ref={ref} width={20 * px} height={19 * px} aria-hidden
    className="pix-icon shrink-0" style={{ width: 20 * px, height: 19 * px }} />;
}

/* ============================== Koop-Multiplayer ============================== */

type MpMode = 'koop' | 'wettkampf';
const WETTKAMPF_ZIEL = 25000;
interface CoopState { code: string; roomId: string; rev: number; mpMode: MpMode }
interface PresencePlayer {
  profileId: string; sessionId?: string; name: string; avatar: AvatarCfg; color: string;
  branchId: number; branchName: string; camX: number; camY: number; floor: number; ts: number;
  mpMode?: MpMode; money?: number; day?: number; served?: number; branchCount?: number;
  gameMode?: Mode;
}
interface ChatMsg {
  id: string; profileId: string; name: string; color: string;
  text: string; emote: string | null; ts: number;
}
const ROOM_CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const makeRoomCode = () => Array.from({ length: 4 },
  () => ROOM_CODE_CHARS[Math.floor(Math.random() * ROOM_CODE_CHARS.length)]).join('');

/* ===== Filialwechsel wie GTA-Charakterwechsel: rauszoomen, über die
   handgepixelte Stadtkarte fliegen, reinzoomen (fiktive Stadt, keine echte Karte) ===== */
interface TravelBranch { id: number; name: string; type: BranchType; size: number; objects: Placed[] }
interface TravelScene { from: TravelBranch; to: TravelBranch; all: TravelBranch[] }
const MAP_SPOTS: [number, number][] = [
  [0, 0], [520, -340], [-480, 380], [640, 420], [-640, -420],
  [160, 720], [-220, -760], [980, -60], [-1020, 60], [420, 1080], [-560, -1120], [1120, 760],
];
const branchMapPos = (scene: TravelScene, id: number) => {
  const i = Math.max(0, scene.all.findIndex((x) => x.id === id));
  const spot = MAP_SPOTS[i % MAP_SPOTS.length];
  const ring = Math.floor(i / MAP_SPOTS.length);
  return { x: spot[0] + ring * 260, y: spot[1] + ring * 200 };
};
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

function drawGtaTravel(c: CanvasRenderingContext2D, W: number, H: number, p: number, scene: TravelScene, time: number) {
  const from = branchMapPos(scene, scene.from.id);
  const to = branchMapPos(scene, scene.to.id);
  // Kamera: Phase A rauszoomen, B rüberfliegen, C reinzoomen
  let cx = from.x, cy = from.y, scale = 3.4;
  const MAP_SCALE = 0.52;
  if (p < 0.34) {
    const t = easeInOut(p / 0.34);
    scale = 3.4 * Math.pow(MAP_SCALE / 3.4, t);
  } else if (p < 0.68) {
    const t = easeInOut((p - 0.34) / 0.34);
    const mx = (from.x + to.x) / 2 - (to.y - from.y) * 0.18;
    const my = (from.y + to.y) / 2 + (to.x - from.x) * 0.18;
    cx = (1 - t) * (1 - t) * from.x + 2 * (1 - t) * t * mx + t * t * to.x;
    cy = (1 - t) * (1 - t) * from.y + 2 * (1 - t) * t * my + t * t * to.y;
    scale = MAP_SCALE * (1 - Math.sin(t * Math.PI) * 0.12);
  } else {
    const t = easeInOut((p - 0.68) / 0.32);
    cx = to.x; cy = to.y;
    scale = MAP_SCALE * Math.pow(3.4 / MAP_SCALE, t);
  }
  const sx = (wx: number) => W / 2 + (wx - cx) * scale;
  const sy = (wy: number) => H / 2 + (wy - cy) * scale;
  const R = (wx: number, wy: number, w: number, h: number, col: string) => {
    c.fillStyle = col;
    c.fillRect(Math.round(sx(wx)), Math.round(sy(wy)), Math.ceil(w * scale), Math.ceil(h * scale));
  };
  const hash = (x: number, y: number) => ((x * 73 + y * 149) % 97 + 97) % 97;

  c.fillStyle = '#2e2a28'; c.fillRect(0, 0, W, H); // Straßen-Asphalt als Basis
  const BLOCK = 150, ROAD = 34;
  const x0 = Math.floor((cx - W / 2 / scale) / BLOCK) - 1;
  const x1 = Math.ceil((cx + W / 2 / scale) / BLOCK) + 1;
  const y0 = Math.floor((cy - H / 2 / scale) / BLOCK) - 1;
  const y1 = Math.ceil((cy + H / 2 / scale) / BLOCK) + 1;
  const roofCols = ['#8e4430', '#6e4c34', '#7a4a5e', '#4a5e6e', '#9c6a3a', '#5e6e4a', '#a85a4a'];
  for (let by = y0; by <= y1; by++) for (let bx = x0; bx <= x1; bx++) {
    const wx = bx * BLOCK + ROAD / 2, wy = by * BLOCK + ROAD / 2;
    const bw = BLOCK - ROAD, bh = BLOCK - ROAD;
    const h = hash(bx, by);
    const riverX = 330 + Math.sin(wy / 420) * 130;
    if (Math.abs(wx + bw / 2 - riverX) < 95) { // Fluss von oben
      R(wx - ROAD / 2, wy - ROAD / 2, BLOCK, BLOCK, '#2a6a94');
      R(wx + (h % 60), wy + (h % 80), 34, 5, '#5aa8cc');
      R(wx + ((h * 3) % 70), wy + ((h * 7) % 90), 22, 4, '#9ad1ff');
      continue;
    }
    if (h % 9 === 0) { // Park
      R(wx, wy, bw, bh, '#35702f');
      R(wx, wy + bh / 2 - 6, bw, 12, '#c9bfa4');
      R(wx + bw / 2 - 6, wy, 12, bh, '#c9bfa4');
      for (let i = 0; i < 7; i++) {
        const tx = wx + 12 + ((h * (i + 3)) % (bw - 30));
        const ty = wy + 12 + ((h * (i + 5)) % (bh - 30));
        R(tx, ty, 18, 18, '#2e5a2a'); R(tx + 4, ty + 4, 10, 10, '#4c9440');
      }
      continue;
    }
    R(wx, wy, bw, bh, '#8a857c'); // Gehweg
    // Häuserblocks von oben: Dächer mit Kanten, Schornsteinen, Fenstern
    const cols = 2, rows = 2;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const hh = hash(bx * 3 + i, by * 5 + j);
      const hx = wx + 7 + i * (bw / cols), hy = wy + 7 + j * (bh / rows);
      const hw = bw / cols - 13, hgt = bh / rows - 13;
      R(hx, hy, hw, hgt, roofCols[hh % roofCols.length]);
      R(hx, hy, hw, 6, 'rgba(255,240,210,0.28)');
      R(hx, hy + hgt - 6, hw, 6, 'rgba(0,0,0,0.32)');
      R(hx + hw / 2 - 3, hy + 4, 6, hgt - 8, 'rgba(0,0,0,0.20)');
      if (hh % 3 === 0) R(hx + 8 + (hh % 20), hy + 8, 9, 9, '#5a4a42');
      if (scale > 0.8) for (let k = 0; k < 4; k++)
        R(hx + 7 + (k % 2) * (hw - 20), hy + 9 + Math.floor(k / 2) * (hgt - 24), 8, 8, '#f2c531');
    }
  }
  // Straßen-Markierungen
  c.fillStyle = '#d8c8a4';
  for (let bx = x0; bx <= x1; bx++) for (let wy = y0 * BLOCK; wy < y1 * BLOCK; wy += 46)
    c.fillRect(Math.round(sx(bx * BLOCK - 2)), Math.round(sy(wy)), Math.max(2, 4 * scale), Math.max(3, 22 * scale));
  for (let by = y0; by <= y1; by++) for (let wx = x0 * BLOCK; wx < x1 * BLOCK; wx += 46)
    c.fillRect(Math.round(sx(wx)), Math.round(sy(by * BLOCK - 2)), Math.max(3, 22 * scale), Math.max(2, 4 * scale));
  // Autos von oben
  const carCols = ['#c93a2e', '#2e6f8e', '#e8a81c', '#e6e0d0', '#2a8a7a'];
  for (let i = 0; i < 14; i++) {
    const lane = (i % 7) - 3;
    const vertical = i % 2 === 0;
    const travel = ((time * (90 + i * 13) + i * 340) % 2400) - 1200;
    const wx = vertical ? lane * BLOCK + (i % 4 < 2 ? 9 : -19) : travel;
    const wy = vertical ? travel : lane * BLOCK + (i % 4 < 2 ? 9 : -19);
    if (vertical) { R(wx, wy, 15, 30, carCols[i % carCols.length]); R(wx + 3, wy + 8, 9, 13, '#1e2e3a'); }
    else { R(wx, wy, 30, 15, carCols[i % carCols.length]); R(wx + 8, wy + 3, 13, 9, '#1e2e3a'); }
  }
  // Flugroute (gestrichelt) von alter zu neuer Filiale
  if (p > 0.18) {
    const mx = (from.x + to.x) / 2 - (to.y - from.y) * 0.18;
    const my = (from.y + to.y) / 2 + (to.x - from.x) * 0.18;
    for (let i = 0; i <= 60; i++) {
      if (i % 2) continue;
      const t = i / 60;
      const wx = (1 - t) * (1 - t) * from.x + 2 * (1 - t) * t * mx + t * t * to.x;
      const wy = (1 - t) * (1 - t) * from.y + 2 * (1 - t) * t * my + t * t * to.y;
      const done = p >= 0.34 && p < 0.68 && t <= (p - 0.34) / 0.34;
      c.fillStyle = done ? '#ffd968' : 'rgba(247,234,208,0.75)';
      const s2 = Math.max(3, 7 * scale);
      c.fillRect(Math.round(sx(wx) - s2 / 2), Math.round(sy(wy) - s2 / 2), s2, s2);
    }
  }
  // Filialen als Gebäude von oben (+ Innenraum am Anfang/Ende des Zooms)
  const drawBranch = (br: TravelBranch, interiorAlpha: number) => {
    const pos = branchMapPos(scene, br.id);
    const s = SIZES[br.size];
    const bw = s.cols * 13, bh = s.rows * 13;
    const wx = pos.x - bw / 2, wy = pos.y - bh / 2;
    const isTarget = br.id === scene.to.id;
    const isFrom = br.id === scene.from.id;
    if (isTarget || isFrom) { // pulsierender Ring
      const ring = 14 + Math.sin(time * 6) * 5;
      c.strokeStyle = isTarget ? '#ffd968' : '#f7ead0';
      c.lineWidth = Math.max(2, 4 * scale);
      c.strokeRect(sx(wx - ring), sy(wy - ring), (bw + ring * 2) * scale, (bh + ring * 2) * scale);
    }
    R(wx - 8, wy - 8, bw + 16, bh + 16, '#9a958c');
    if (interiorAlpha > 0.03) {
      c.globalAlpha = clamp(interiorAlpha, 0, 1);
      const pal = TYPES[br.type];
      for (let ty = 0; ty < s.rows; ty++) for (let tx = 0; tx < s.cols; tx++) {
        const wall = ty === 0 || tx === 0 || tx === s.cols - 1 || ty === s.rows - 1;
        R(wx + tx * 13, wy + ty * 13, 13, 13, wall ? pal.wall : (tx + ty) % 2 ? pal.floorA : pal.floorB);
      }
      const objCols: Partial<Record<ObjType, string>> = {
        table: '#f7ead0', device: '#c93a2e', counter: '#7a4a26', drinks: '#b03024',
        plant: '#3f7d3a', palm: '#3f7d3a', lamp: '#ffd968', rug: pal.accent, sign: '#54301f',
      };
      for (const o of br.objects) {
        if (o.floor !== 0) continue;
        R(wx + o.x * 13 + 2, wy + o.y * 13 + 2, 9, 9, objCols[o.type] ?? '#8a6238');
      }
      c.globalAlpha = 1;
    } else {
      R(wx, wy, bw, bh, TYPES[br.type].wall);
      R(wx + 8, wy + 8, bw - 16, bh - 16, '#9c3a2a');
      for (let i = 0; i < bw / 26; i++) R(wx + 10 + i * 26, wy + 10, 3, bh - 20, 'rgba(0,0,0,0.22)');
      R(wx + bw / 2 - 34, wy + bh / 2 - 13, 68, 26, '#54301f');
      R(wx + bw / 2 - 30, wy + bh / 2 - 9, 60, 18, TYPES[br.type].accent);
    }
    if (scale < 1.6) { // Pin + Name auf der Karte
      const px2 = sx(pos.x), py2 = sy(wy - 16);
      c.fillStyle = '#2b1708'; c.fillRect(px2 - 3, py2 - 26, 6, 26);
      c.fillStyle = isTarget ? '#ffd968' : '#e84a6f';
      c.fillRect(px2 - 11, py2 - 48, 22, 22);
      c.fillRect(px2 - 6, py2 - 26, 12, 8);
      c.fillStyle = '#2b1708'; c.fillRect(px2 - 4, py2 - 41, 8, 8);
      c.font = '20px "VT323", monospace';
      c.textAlign = 'center';
      const label = br.name.length > 26 ? `${br.name.slice(0, 25)}…` : br.name;
      const tw = c.measureText(label).width + 16;
      c.fillStyle = 'rgba(18,10,6,0.85)';
      c.fillRect(px2 - tw / 2, py2 - 78, tw, 26);
      c.fillStyle = isTarget ? '#ffd968' : '#f7ead0';
      c.fillText(label, px2, py2 - 59);
    }
  };
  for (const br of scene.all) {
    if (br.id === scene.from.id || br.id === scene.to.id) continue;
    drawBranch(br, 0);
  }
  drawBranch(scene.from, p < 0.34 ? 1 - p / 0.3 : 0);
  drawBranch(scene.to, p > 0.7 ? (p - 0.7) / 0.3 : 0);
  // Pixel-Wolken ziehen vorbei (am dichtesten mitten im Zoom/Flug)
  const cloudAlpha = Math.sin(clamp(p, 0.02, 0.98) * Math.PI) * 0.85;
  if (cloudAlpha > 0.05) {
    for (let i = 0; i < 16; i++) {
      const drift = (time * (26 + i * 4) + i * 197) % (W + 420) - 210;
      const cyy = ((i * 89) % Math.max(120, H - 80)) + Math.sin(time + i) * 6;
      const cs = 5 + (i % 4) * 2.4;
      c.fillStyle = `rgba(247,240,228,${(cloudAlpha * (0.5 + (i % 3) * 0.22)).toFixed(3)})`;
      const blobs: [number, number, number, number][] = [[0, 2, 9, 3], [2, 0, 6, 3], [5, 1, 7, 3], [1, 4, 10, 2]];
      for (const [dx, dy, w, h] of blobs)
        c.fillRect(Math.round(drift + dx * cs), Math.round(cyy + dy * cs), Math.ceil(w * cs), Math.ceil(h * cs));
    }
  }
  // Geschwindigkeits-Pixel an den Rändern beim Zoomen
  if (p < 0.34 || p > 0.68) {
    c.fillStyle = 'rgba(247,234,208,0.5)';
    for (let i = 0; i < 22; i++) {
      const ang = (i / 22) * Math.PI * 2 + 0.3;
      const rr = (0.62 + ((time * 1.6 + i * 0.37) % 0.38)) * Math.max(W, H) * 0.62;
      const lx = W / 2 + Math.cos(ang) * rr, ly = H / 2 + Math.sin(ang) * rr * 0.66;
      c.fillRect(Math.round(lx), Math.round(ly), Math.round(Math.cos(ang) * 26) || 4, 4);
    }
  }
}

interface SaveSlot { id: string; value: Record<string, unknown> }

export default function App() {
  const gameRef = useRef<Game>(newCampaign());
  const rtRef = useRef<Runtime>(emptyRuntime());
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const menuCanvasRef = useRef<HTMLCanvasElement>(null);
  const minimapRef = useRef<HTMLCanvasElement>(null);
  const hoverRef = useRef<{ x: number; y: number } | null>(null);
  const toolRef = useRef<Tool>({ kind: 'none' });
  const speedRef = useRef(1);
  const soundRef = useRef(false);
  const screenRef = useRef<'menu' | 'game'>('menu');
  const pauseRef = useRef(false);
  const helpRef = useRef(false);
  const camRef = useRef<Cam>({ x: 0, y: 0, scale: 64 });
  const floorRef = useRef(0);
  const keysRef = useRef<Set<string>>(new Set());
  const dragRef = useRef<{ sx: number; sy: number; camX: number; camY: number; moved: boolean } | null>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const demoRef = useRef<{ g: Game; rt: Runtime }>({ g: newCampaign(), rt: emptyRuntime() });
  const saveIdsRef = useRef<Record<string, string | null>>({ campaign: null, sandbox: null });
  const travelRef = useRef<{ targetId: number; timer: ReturnType<typeof setTimeout>; scene: TravelScene } | null>(null);
  const sessionRef = useRef(`s-${Date.now()}-${Math.floor(Math.random() * 1e9)}`);
  const profileRef = useRef<Profile | null>(null);
  const coopRef = useRef<CoopState | null>(null);
  const coopSnapshotRef = useRef('');
  const coopBusyRef = useRef(false);
  const presenceIdRef = useRef<string | null>(null);
  const markersRef = useRef<PlayerMarker[]>([]);
  const travelSkipRef = useRef<(() => void) | null>(null);
  const travelCanvasRef = useRef<HTMLCanvasElement>(null);
  const paintRef = useRef(false);

  const [, setTickCount] = useState(0);
  const [screen, setScreenState] = useState<'menu' | 'game'>('menu');
  const [paused, setPausedState] = useState(false);
  const [pauseView, setPauseView] = useState<'main' | 'settings' | 'help'>('main');
  const [menuView, setMenuView] = useState<'main' | 'settings' | 'help' | 'profiles' | 'multiplayer'>('main');
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [activeProfile, setActiveProfileState] = useState<Profile | null>(null);
  const [profileForm, setProfileForm] = useState<{ name: string; avatar: AvatarCfg }>({
    name: '', avatar: { skin: 1, hairStyle: 'short', hair: 0, shirt: 0 },
  });
  const [profileBusy, setProfileBusy] = useState(false);
  const [confirmDeleteProfile, setConfirmDeleteProfile] = useState<string | null>(null);
  const [coop, setCoopState] = useState<CoopState | null>(null);
  const [players, setPlayers] = useState<PresencePlayer[]>([]);
  const [chat, setChat] = useState<ChatMsg[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [joinCode, setJoinCode] = useState('');
  const [coopStart, setCoopStart] = useState<'campaign' | 'sandbox'>('campaign');
  const [mpMode, setMpMode] = useState<MpMode>('koop');
  const [coopBusy, setCoopBusy] = useState(false);
  const [coopError, setCoopError] = useState('');
  const [tool, setToolState] = useState<Tool>({ kind: 'none' });
  const [tab, setTab] = useState<'branches' | 'staff' | 'menu' | 'quests' | 'finance' | 'koop'>('branches');
  const [speed, setSpeedState] = useState(1);
  const [sound, setSoundState] = useState(false);
  const [floor, setFloorState] = useState(0);
  const [message, setMessage] = useState('Willkommen in deinem Pizza-Imperium!');
  const [saveStatus, setSaveStatus] = useState('');
  const [saving, setSaving] = useState(false);
  const [saves, setSaves] = useState<{ campaign: SaveSlot | null; sandbox: SaveSlot | null; old: SaveSlot | null }>({ campaign: null, sandbox: null, old: null });
  const [confirmNew, setConfirmNew] = useState(false);
  const [confirmRestart, setConfirmRestart] = useState(false);
  const [buyType, setBuyType] = useState<BranchType>('pizza');
  const [buySize, setBuySize] = useState(1);
  const [tutorialReplay, setTutorialReplay] = useState(false);
  const [travel, setTravel] = useState<{ name: string } | null>(null);
  const [editor, setEditor] = useState<{ pixels: string[]; name: string; color: string; editId: string | null } | null>(null);

  const bump = () => setTickCount((t) => t + 1);
  const setTool = (t: Tool) => { toolRef.current = t; setToolState(t); };
  const setSpeed = (v: number) => { speedRef.current = v; setSpeedState(v); };
  const setScreen = (v: 'menu' | 'game') => { screenRef.current = v; setScreenState(v); };
  const setPaused = (v: boolean) => { pauseRef.current = v; setPausedState(v); if (v) { setPauseView('main'); setConfirmRestart(false); } };
  const setFloor = (v: number) => { floorRef.current = v; setFloorState(v); };
  const setActiveProfile = (p: Profile | null) => { profileRef.current = p; setActiveProfileState(p); };
  const setCoop = (v: CoopState | null) => { coopRef.current = v; setCoopState(v); };

  const beep = (freq: number, dur = 0.09, delay = 0, type: OscillatorType = 'square') => {
    if (!soundRef.current) return;
    try {
      if (!audioRef.current) audioRef.current = new AudioContext();
      const ctx = audioRef.current;
      if (ctx.state === 'suspended') void ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type; osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.045, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime + delay); osc.stop(ctx.currentTime + delay + dur);
    } catch { /* Sound optional */ }
  };
  const fxRef = useRef<Fx>({
    coin: () => { beep(990, 0.07); beep(1320, 0.12, 0.07); },
    ding: () => beep(1560, 0.14, 0, 'sine'),
    pop: () => beep(520, 0.05),
    alarm: () => { beep(880, 0.15, 0, 'sawtooth'); beep(880, 0.15, 0.2, 'sawtooth'); },
    message: (s) => setMessage(s),
  });

  const fitCamera = () => {
    const b = activeBranch(gameRef.current);
    const s = sizeOf(b);
    const scale = Math.min(72, VIEW_W / s.cols, VIEW_H / s.rows);
    camRef.current = {
      scale,
      x: (s.cols - VIEW_W / scale) / 2,
      y: (s.rows - VIEW_H / scale) / 2,
    };
  };
  const clampCam = () => {
    const b = activeBranch(gameRef.current);
    const s = sizeOf(b);
    const cam = camRef.current;
    const vw = VIEW_W / cam.scale, vh = VIEW_H / cam.scale;
    // Kamera darf über die Stadt schwenken (Anbauten links/rechts inklusive)
    cam.x = clamp(cam.x, -16, Math.max(-16, s.cols + 16 - vw));
    cam.y = clamp(cam.y, -12, Math.max(-12, s.rows + 12 - vh));
  };
  const resetRuntime = () => {
    const g = gameRef.current;
    const rt = emptyRuntime();
    rt.staff = makeStaffEntities(g, activeBranch(g));
    rtRef.current = rt;
    setFloor(0);
    fitCamera();
  };
  const startGame = (g: Game, msg: string, keepCoop = false) => {
    if (!keepCoop && coopRef.current) {
      setCoop(null); setPlayers([]); setChat([]); markersRef.current = [];
      presenceIdRef.current = null;
    }
    gameRef.current = g;
    setTool({ kind: 'none' });
    setPaused(false);
    setScreen('game');
    setMessage(msg);
    resetRuntime();
    bump();
  };

  // Spielschleife
  useEffect(() => {
    const demo = demoRef.current;
    demo.g.branches[0].open = true;
    demo.rt.staff = makeStaffEntities(demo.g, demo.g.branches[0]);
    demo.g.branches[0].staff = { cook: 1, waiter: 1, manager: 0, security: 0 };
    demo.rt.staff = makeStaffEntities(demo.g, demo.g.branches[0]);
    let raf = 0; let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (screenRef.current === 'menu') {
        demo.g.totalTime += dt; demo.g.dayTime = (demo.g.dayTime + dt) % DAY_LEN;
        tick(demo.g, demo.rt, dt, { coin: () => {}, ding: () => {}, pop: () => {}, alarm: () => {}, message: () => {} });
        const mc = menuCanvasRef.current;
        const mctx = mc?.getContext('2d');
        if (mc && mctx) {
          mctx.imageSmoothingEnabled = false;
          drawMenuScene(mctx, now / 1000);
        }
      } else {
        const g = gameRef.current;
        if (!pauseRef.current && !helpRef.current && speedRef.current > 0) {
          tick(g, rtRef.current, dt * speedRef.current, fxRef.current);
        }
        // Kamera WASD / Pfeile
        const keys = keysRef.current;
        if (keys.size && !pauseRef.current) {
          const sp = (560 / camRef.current.scale) * dt;
          if (keys.has('a') || keys.has('arrowleft')) camRef.current.x -= sp;
          if (keys.has('d') || keys.has('arrowright')) camRef.current.x += sp;
          if (keys.has('w') || keys.has('arrowup')) camRef.current.y -= sp;
          if (keys.has('s') || keys.has('arrowdown')) camRef.current.y += sp;
          clampCam();
        }
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (canvas && ctx) {
          ctx.imageSmoothingEnabled = false;
          drawScene(ctx, g, rtRef.current, camRef.current, floorRef.current, hoverRef.current, toolRef.current, g.totalTime, markersRef.current);
        }
        const mm = minimapRef.current;
        const mctx = mm?.getContext('2d');
        if (mm && mctx) {
          const b = activeBranch(g); const s = sizeOf(b);
          const mw = mm.width, mh = mm.height;
          const tw = mw / s.cols, th = mh / s.rows;
          mctx.fillStyle = '#2a1710'; mctx.fillRect(0, 0, mw, mh);
          for (const o of b.objects) {
            if (o.floor !== floorRef.current) continue;
            mctx.fillStyle = o.type === 'table' ? '#e8a81c' : o.type === 'device' ? '#e83a2a' : '#7a9a5a';
            mctx.fillRect(o.x * tw, o.y * th, Math.max(2, tw - 1), Math.max(2, th - 1));
          }
          mctx.fillStyle = '#ffffff';
          for (const cust of rtRef.current.customers) if (cust.floor === floorRef.current)
            mctx.fillRect(cust.x * tw, cust.y * th, 3, 3);
          mctx.strokeStyle = '#ffd968'; mctx.lineWidth = 2;
          mctx.strokeRect(camRef.current.x * tw, camRef.current.y * th,
            (VIEW_W / camRef.current.scale) * tw, (VIEW_H / camRef.current.scale) * th);
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const hud = setInterval(() => setTickCount((t) => t + 1), 250);
    return () => { cancelAnimationFrame(raf); clearInterval(hud); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) return;
      const k = e.key.toLowerCase();
      if (travelRef.current) { travelSkipRef.current?.(); return; }
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        keysRef.current.add(k);
        if (k.startsWith('arrow')) e.preventDefault();
      }
      if (e.key === 'Escape' && screenRef.current === 'game') {
        if (toolRef.current.kind !== 'none') setTool({ kind: 'none' });
        else setPaused(!pauseRef.current);
      }
      if (screenRef.current === 'game' && !pauseRef.current) {
        if (k === 'q') zoomStep(-1);
        if (k === 'e') zoomStep(1);
        if (e.key === '+' || e.key === '=') zoomStep(1);
        if (e.key === '-') zoomStep(-1);
      }
    };
    const up = (e: KeyboardEvent) => keysRef.current.delete(e.key.toLowerCase());
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const ZOOM_LEVELS = [16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 112];
  const zoomStep = (dir: 1 | -1, anchor?: { fx: number; fy: number }) => {
    const cam = camRef.current;
    const fx = anchor?.fx ?? 0.5;
    const fy = anchor?.fy ?? 0.5;
    // Weltpunkt unter dem Anker (Maus oder Bildmitte) vor dem Zoom merken …
    const wx = cam.x + fx * (VIEW_W / cam.scale);
    const wy = cam.y + fy * (VIEW_H / cam.scale);
    const next = dir > 0
      ? ZOOM_LEVELS.find((l) => l > cam.scale + 0.5)
      : [...ZOOM_LEVELS].reverse().find((l) => l < cam.scale - 0.5);
    if (next == null) return;
    cam.scale = next;
    // … und danach wieder exakt unter den Anker legen (Tile bleibt unter der Maus).
    cam.x = wx - fx * (VIEW_W / cam.scale);
    cam.y = wy - fy * (VIEW_H / cam.scale);
    clampCam(); bump();
  };

  /* ---------- Speichern / Laden ---------- */
  const serialize = (g: Game) => ({
    version: 2, mode: g.mode, money: Math.round(g.money), day: g.day,
    profileId: profileRef.current?.pid ?? null,
    branches: g.branches, activeId: g.activeId, claimed: g.claimed, lastEventKind: g.lastEventKind,
    totalEarned: Math.round(g.totalEarned), served: g.served,
    customersServed: g.customersServed, lost: g.lost,
    tutorialStep: g.tutorialStep, tutorialDone: g.tutorialDone, tut: g.tut, nextId: g.nextId,
    signDesigns: g.signDesigns,
  });
  const deserialize = (v: Record<string, unknown>, mode: Mode): Game => {
    const g = mode === 'sandbox' ? newSandbox() : newCampaign();
    const num = (k: string, d: number) => (typeof v[k] === 'number' ? (v[k] as number) : d);
    g.money = num('money', g.money); g.day = num('day', 1);
    g.totalEarned = num('totalEarned', 0); g.served = num('served', 0);
    g.customersServed = num('customersServed', 0); g.lost = num('lost', 0);
    g.activeId = num('activeId', 1); g.nextId = num('nextId', 1000);
    g.tutorialStep = num('tutorialStep', mode === 'sandbox' ? 99 : 0);
    g.tutorialDone = v.tutorialDone === true || mode === 'sandbox';
    if (Array.isArray(v.claimed)) g.claimed = v.claimed.filter((x): x is string => typeof x === 'string');
    if (typeof v.lastEventKind === 'string') g.lastEventKind = v.lastEventKind;
    if (v.tut && typeof v.tut === 'object') g.tut = { ...g.tut, ...(v.tut as Game['tut']) };
    if (Array.isArray(v.signDesigns)) {
      g.signDesigns = (v.signDesigns as SignDesign[])
        .filter((d) => d && typeof d.id === 'string' && Array.isArray(d.pixels))
        .map((d) => ({ id: d.id, name: String(d.name ?? 'Mein Schild').slice(0, 30), pixels: d.pixels.slice(0, 16).map((r) => String(r).slice(0, 32)) }));
    }
    if (Array.isArray(v.branches) && v.branches.length) {
      g.branches = (v.branches as Branch[]).filter((b) => b && TYPES[b.type] && SIZES[b.size]).map((b) => ({
        ...b,
        objects: (b.objects ?? []).filter((o) => o && itemOf(o.type)),
        staff: { cook: 0, waiter: 0, manager: 0, security: 0, ...b.staff },
        prices: { ...Object.fromEntries(TYPES[b.type].dishes.map((d) => [d.name, d.price])), ...b.prices },
        passiveAcc: 0,
        // Migration: alter Spielstand ohne Anbauten; wer schon einen Manager
        // hatte, bekommt das Büro dazu (nichts geht verloren).
        office: b.office === true || (b.staff?.manager ?? 0) > 0,
        storage: clamp(Math.floor(b.storage || 0), 0, 3),
        supplies: clamp(Math.floor(b.supplies || 0), 0, 35),
      }));
      if (!g.branches.some((b) => b.id === g.activeId)) g.activeId = g.branches[0].id;
    }
    return g;
  };
  const migrateOld = (v: Record<string, unknown>): Game => {
    const g = newCampaign();
    g.tutorialDone = true; g.tutorialStep = 99;
    const branch = makeBranch(1, 'Meine Pizzeria', 'pizza', 2);
    branch.staff = { cook: 1, waiter: 0, manager: 0, security: 0 };
    const oldMap: Record<string, ObjType> = {
      table: 'table', oven: 'device', counter: 'counter', plant: 'plant',
      lamp: 'lamp', poster: 'poster', drinks: 'drinks',
    };
    if (Array.isArray(v.objects)) {
      branch.objects = (v.objects as { x: number; y: number; type: string }[])
        .filter((o) => o && oldMap[o.type])
        .map((o) => ({ x: clamp(o.x, 1, 18), y: o.type === 'poster' ? 0 : clamp(o.y, 1, 12), floor: 0, type: oldMap[o.type] }));
      if (!branch.objects.some((o) => o.type === 'device')) branch.objects.push({ x: 2, y: 2, floor: 0, type: 'device' });
      if (!branch.objects.some((o) => o.type === 'table')) branch.objects.push({ x: 5, y: 6, floor: 0, type: 'table' });
    }
    if (v.prices && typeof v.prices === 'object') branch.prices = { ...branch.prices, ...(v.prices as Record<string, number>) };
    if (typeof v.ratingSum === 'number') branch.ratingSum = v.ratingSum;
    if (typeof v.ratingCount === 'number') branch.ratingCount = v.ratingCount;
    g.branches = [branch];
    if (typeof v.money === 'number') g.money = v.money;
    if (typeof v.day === 'number') g.day = v.day;
    if (typeof v.totalEarned === 'number') g.totalEarned = v.totalEarned;
    if (typeof v.pizzasServed === 'number') g.served = v.pizzasServed;
    return g;
  };

  const loadSaves = async () => {
    // Spielstände pro Profil: eigener Stand (profileId) gewinnt, alte Stände
    // ohne Profil bleiben für jeden sichtbar, bis sie gespeichert werden.
    const pid = profileRef.current?.pid ?? null;
    const load = async (collection: string): Promise<SaveSlot | null> => {
      try {
        const data = await api("records.list", { collection, limit: 100 });
        const records = (data?.records ?? []) as SaveSlot[];
        const mine = pid ? records.filter((r) => r.value?.profileId === pid) : [];
        const legacy = records.filter((r) => !r.value?.profileId);
        const pick = mine.length ? mine : legacy;
        return pick.length ? pick[pick.length - 1] : null;
      } catch { return null; }
    };
    const [campaign, sandbox, old] = await Promise.all([
      load('imperium-kampagne'), load('imperium-sandbox'), load('pizzeria-save'),
    ]);
    saveIdsRef.current.campaign = campaign?.id ?? null;
    saveIdsRef.current.sandbox = sandbox?.id ?? null;
    setSaves({ campaign, sandbox, old });
  };

  const parseProfile = (rec: SaveSlot): Profile | null => {
    const v = rec.value;
    if (!v || typeof v.name !== 'string' || !v.name) return null;
    const a = (v.avatar ?? {}) as Partial<AvatarCfg>;
    const styles: HairStyle[] = ['short', 'long', 'bald', 'cap', 'ponytail', 'beard'];
    return {
      recordId: rec.id,
      pid: typeof v.pid === 'string' ? v.pid : rec.id,
      name: v.name.slice(0, 24),
      avatar: {
        skin: clamp(Math.floor(a.skin ?? 1), 0, SKIN_TONES.length - 1),
        hairStyle: styles.includes(a.hairStyle as HairStyle) ? (a.hairStyle as HairStyle) : 'short',
        hair: clamp(Math.floor(a.hair ?? 0), 0, HAIR_COLORS.length - 1),
        shirt: clamp(Math.floor(a.shirt ?? 0), 0, SHIRT_COLORS.length - 1),
      },
    };
  };
  const loadProfiles = async () => {
    try {
      const data = await api("records.list", { collection: 'spieler-profile', limit: 100 });
      const list = ((data?.records ?? []) as SaveSlot[])
        .map(parseProfile).filter((p): p is Profile => !!p);
      setProfiles(list);
      if (!profileRef.current && list.length) setActiveProfile(list[0]);
      else if (profileRef.current && !list.some((p) => p.pid === profileRef.current!.pid))
        setActiveProfile(list[0] ?? null);
    } catch { /* Profile optional, Spiel läuft auch ohne */ }
    void loadSaves();
  };
  useEffect(() => { void loadProfiles(); }, []);

  const createProfile = async () => {
    const name = profileForm.name.trim().slice(0, 24);
    if (!name) { setCoopError(''); return; }
    setProfileBusy(true);
    try {
      const pid = `p-${Date.now()}-${Math.floor(Math.random() * 1e9)}`;
      const rec = await api("records.create", {
        collection: 'spieler-profile',
        value: { pid, name, avatar: profileForm.avatar },
        idempotency_key: `profil-${pid}`,
      });
      const profile: Profile = { recordId: rec.id, pid, name, avatar: profileForm.avatar };
      setProfiles((list) => [...list, profile]);
      setActiveProfile(profile);
      setProfileForm({ name: '', avatar: { skin: 1, hairStyle: 'short', hair: 0, shirt: 0 } });
      setMenuView('main');
      beep(660, 0.08); beep(880, 0.1, 0.08);
      void loadSaves();
    } catch {
      setCoopError('Profil konnte nicht gespeichert werden – bitte erneut versuchen.');
    } finally { setProfileBusy(false); }
  };
  const deleteProfile = async (p: Profile) => {
    if (confirmDeleteProfile !== p.pid) { setConfirmDeleteProfile(p.pid); return; }
    setConfirmDeleteProfile(null);
    try {
      await api("records.delete", { collection: 'spieler-profile', id: p.recordId });
    } catch { /* schon weg */ }
    setProfiles((list) => {
      const next = list.filter((x) => x.pid !== p.pid);
      if (profileRef.current?.pid === p.pid) setActiveProfile(next[0] ?? null);
      return next;
    });
    void loadSaves();
  };
  const chooseProfile = (p: Profile) => {
    setActiveProfile(p);
    setMenuView('main');
    beep(660, 0.07);
    void loadSaves();
  };

  const saveGame = async () => {
    const g = gameRef.current;
    if (coopRef.current && coopRef.current.mpMode === 'koop') { // Im Koop wird das gemeinsame Imperium synchronisiert
      setSaving(true);
      try {
        await pushCoop(true);
        setSaveStatus(`Koop-Raum ${coopRef.current.code} synchronisiert.`);
        setMessage('Gemeinsames Imperium synchronisiert!');
      } catch {
        setSaveStatus('Synchronisieren hat nicht geklappt – bitte erneut versuchen.');
      } finally { setSaving(false); }
      return;
    }
    setSaving(true);
    const collection = g.mode === 'sandbox' ? 'imperium-sandbox' : 'imperium-kampagne';
    const value = serialize(g);
    try {
      if (saveIdsRef.current[g.mode]) {
        await api("records.replace", { collection, id: saveIdsRef.current[g.mode], value });
      } else {
        const rec = await api("records.create", {
          collection, value, idempotency_key: `${collection}-${Date.now()}`,
        });
        if (rec?.id) saveIdsRef.current[g.mode] = rec.id;
      }
      setSaveStatus(coopRef.current?.mpMode === 'wettkampf'
        ? `Eigenes Wettkampf-Spiel für dein Profil gespeichert (${g.mode === 'sandbox' ? 'Sandbox' : 'Kampagne'}, Tag ${g.day}). Der Raum wird nicht überschrieben.`
        : `Gespeichert (${g.mode === 'sandbox' ? 'Sandbox' : 'Kampagne'}, Tag ${g.day}).`);
      setMessage(coopRef.current?.mpMode === 'wettkampf'
        ? 'Dein eigenes Wettkampf-Spiel ist für dein Profil gespeichert!'
        : 'Spielstand gespeichert!');
      beep(880, 0.08); beep(1174, 0.12, 0.08);
      void loadSaves();
    } catch {
      setSaveStatus('Speichern hat nicht geklappt – bitte später erneut versuchen.');
    } finally { setSaving(false); }
  };

  /* ---------- Koop-Multiplayer: gemeinsames Imperium per Polling ---------- */
  const coopGameValue = () => {
    const v = { ...serialize(gameRef.current) } as Record<string, unknown>;
    delete v.profileId;
    delete v.activeId; // In welcher Filiale man ist, entscheidet jeder selbst
    return v;
  };
  const syncStaffEntities = () => {
    const game = gameRef.current;
    const branch = activeBranch(game);
    const rt = rtRef.current;
    (['cook', 'waiter', 'security'] as const).forEach((role) => {
      const want = branch.staff[role] || 0;
      let have = rt.staff.filter((e) => e.role === role);
      while (have.length > want) {
        const victim = have.find((e) => e.state === 'idle') ?? have[have.length - 1];
        rt.staff = rt.staff.filter((e) => e.id !== victim.id);
        have = rt.staff.filter((e) => e.role === role);
      }
      while (have.length < want) {
        const ents = makeStaffEntities(game, branch).filter((e) => e.role === role);
        const ent = ents[ents.length - 1];
        if (!ent) break;
        ent.x = doorX(branch); ent.y = sizeOf(branch).rows - 2; ent.floor = 0;
        goTo(branch, ent, ent.home.x, ent.home.y, ent.home.floor);
        rt.staff.push(ent);
        have = rt.staff.filter((e) => e.role === role);
      }
    });
  };
  const applyRemoteGame = (value: Record<string, unknown>, mode: Mode) => {
    const local = gameRef.current;
    const ng = deserialize(value, mode);
    // Eigene Ansicht behalten: Filiale, Tageszeit und Tutorial bleiben lokal
    if (ng.branches.some((x) => x.id === local.activeId)) ng.activeId = local.activeId;
    ng.dayTime = local.dayTime; ng.totalTime = local.totalTime;
    ng.dayIncome = local.dayIncome; ng.spawnT = local.spawnT; ng.eventT = local.eventT;
    ng.tutorialDone = true; ng.tutorialStep = 99;
    ng.tut = { table: true, device: true, deco: true, hired: true };
    gameRef.current = ng;
    if (floorRef.current >= sizeOf(activeBranch(ng)).floors) setFloor(0);
    syncStaffEntities();
    coopSnapshotRef.current = JSON.stringify(coopGameValue());
    bump();
  };
  const pushCoop = async (force = false) => {
    const coopNow = coopRef.current;
    if (!coopNow || coopNow.mpMode !== 'koop') return; // Wettkampf: eigenes Spiel nie in den Raum schreiben
    const value = coopGameValue();
    const snapshot = JSON.stringify(value);
    if (!force && snapshot === coopSnapshotRef.current) return;
    const rev = coopNow.rev + 1;
    await api("records.replace", {
      collection: 'koop-raeume', id: coopNow.roomId,
      value: {
        code: coopNow.code, mpMode: 'koop', mode: gameRef.current.mode, game: value,
        rev, updatedBy: sessionRef.current, updatedAt: Date.now(),
      },
    });
    coopSnapshotRef.current = snapshot;
    setCoop({ ...coopNow, rev });
  };
  const presenceValue = () => {
    const profile = profileRef.current;
    const branch = activeBranch(gameRef.current);
    const cam = camRef.current;
    const game = gameRef.current;
    return {
      code: coopRef.current?.code ?? '',
      mpMode: coopRef.current?.mpMode ?? 'koop',
      money: Math.round(game.money), day: game.day, served: game.served,
      branchCount: game.branches.length, gameMode: game.mode,
      profileId: profile?.pid ?? sessionRef.current,
      sessionId: sessionRef.current,
      name: profile?.name ?? 'Gast',
      avatar: profile?.avatar ?? { skin: 1, hairStyle: 'short' as HairStyle, hair: 0, shirt: 0 },
      color: profile ? avatarColor(profile.avatar) : '#e8a81c',
      branchId: branch.id, branchName: branch.name,
      camX: Math.round((cam.x + VIEW_W / cam.scale / 2) * 10) / 10,
      camY: Math.round((cam.y + VIEW_H / cam.scale / 2) * 10) / 10,
      floor: floorRef.current, ts: Date.now(),
    };
  };
  const heartbeat = async () => {
    if (!coopRef.current) return;
    const value = presenceValue();
    try {
      if (presenceIdRef.current) {
        await api("records.replace", { collection: 'koop-anwesenheit', id: presenceIdRef.current, value });
      } else {
        const rec = await api("records.create", {
          collection: 'koop-anwesenheit', value,
          idempotency_key: `anw-${coopRef.current.code}-${sessionRef.current}`,
        });
        if (rec?.id) presenceIdRef.current = rec.id;
      }
    } catch { /* nächster Heartbeat versucht es erneut */ }
  };
  const enterCoop = (state: CoopState, game: Game, msg: string) => {
    setCoop(state);
    setPlayers([]); setChat([]); markersRef.current = [];
    presenceIdRef.current = null;
    startGame(game, msg, true);
    coopSnapshotRef.current = JSON.stringify(coopGameValue());
    setTab('koop');
    void heartbeat();
  };
  const createRoom = async () => {
    if (!profileRef.current) { setCoopError('Wähle oder erstelle zuerst ein Spieler-Profil.'); return; }
    setCoopBusy(true); setCoopError('');
    try {
      const data = await api("records.list", { collection: 'koop-raeume', limit: 100 });
      const existing = new Set(((data?.records ?? []) as SaveSlot[]).map((r) => String(r.value?.code ?? '')));
      let code = makeRoomCode();
      while (existing.has(code)) code = makeRoomCode();
      const game = coopStart === 'sandbox' ? newSandbox() : newCampaign();
      game.tutorialDone = true; game.tutorialStep = 99;
      game.tut = { table: true, device: true, deco: true, hired: true };
      if (coopStart === 'campaign') game.branches[0].open = true;
      const savedProfile = profileRef.current;
      profileRef.current = null; // Koop-Stand gehört keinem Einzelprofil
      const value = { ...serialize(game) } as Record<string, unknown>;
      delete value.profileId;
      delete value.activeId;
      profileRef.current = savedProfile;
      const rec = await api("records.create", {
        collection: 'koop-raeume',
        // Im Wettkampf ist "game" nur die Start-Vorlage (Garage/Sandbox):
        // Jeder Beitretende startet damit sein eigenes frisches Imperium.
        value: { code, mpMode, mode: game.mode, game: value, rev: 1, updatedBy: sessionRef.current, updatedAt: Date.now() },
        idempotency_key: `raum-${code}-${sessionRef.current}`,
      });
      enterCoop({ code, roomId: rec.id, rev: 1, mpMode }, game,
        mpMode === 'wettkampf'
          ? `Wettkampf-Raum ${code} erstellt! Freunde öffnen denselben Link, wählen ihr Profil, wählen oben Wettkampf und treten mit dem Code ${code} bei – jeder startet sein eigenes Imperium. Wer zuerst ${fmt(WETTKAMPF_ZIEL)} hat, gewinnt!`
          : `Koop-Raum ${code} erstellt! Freunde öffnen denselben Link, wählen ihr Profil und treten mit dem Code ${code} bei. Du kannst schon bauen.`);
      beep(660, 0.08); beep(880, 0.08, 0.08); beep(1320, 0.14, 0.16);
    } catch {
      setCoopError('Raum konnte nicht erstellt werden – bitte erneut versuchen.');
    } finally { setCoopBusy(false); }
  };
  const joinRoom = async () => {
    if (!profileRef.current) { setCoopError('Wähle oder erstelle zuerst ein Spieler-Profil.'); return; }
    const code = joinCode.trim().toUpperCase();
    if (code.length !== 4) { setCoopError('Bitte den 4-stelligen Raum-Code eingeben.'); return; }
    setCoopBusy(true); setCoopError('');
    try {
      const data = await api("records.list", { collection: 'koop-raeume', limit: 100 });
      const room = ((data?.records ?? []) as SaveSlot[])
        .filter((r) => String(r.value?.code ?? '').toUpperCase() === code)
        .pop();
      if (!room) { setCoopError(`Kein Raum mit Code ${code} gefunden. Stimmt der Code?`); return; }
      const roomMpMode: MpMode = room.value.mpMode === 'wettkampf' ? 'wettkampf' : 'koop'; // alte Räume ohne mpMode = Koop
      if (roomMpMode !== mpMode) {
        setCoopError(roomMpMode === 'koop'
          ? 'Dieser Code gehört zu einem Koop-Raum. Wähle oben Koop.'
          : 'Dieser Code gehört zu einem Wettkampf-Raum. Wähle oben Wettkampf.');
        return;
      }
      const mode: Mode = room.value.mode === 'sandbox' ? 'sandbox' : 'campaign';
      // Koop: gemeinsames Spiel des Raums laden. Wettkampf: eigenes frisches
      // Imperium mit derselben Startwahl wie der Ersteller.
      const game = roomMpMode === 'wettkampf'
        ? (mode === 'sandbox' ? newSandbox() : newCampaign())
        : deserialize((room.value.game ?? {}) as Record<string, unknown>, mode);
      game.tutorialDone = true; game.tutorialStep = 99;
      game.tut = { table: true, device: true, deco: true, hired: true };
      if (roomMpMode === 'wettkampf' && mode === 'campaign') game.branches[0].open = true;
      enterCoop({ code, roomId: room.id, rev: Number(room.value.rev ?? 1), mpMode: roomMpMode }, game,
        roomMpMode === 'wettkampf'
          ? `Du bist Wettkampf-Raum ${code} beigetreten! Du startest dein eigenes Imperium – wer zuerst ${fmt(WETTKAMPF_ZIEL)} hat, gewinnt. Die Rangliste steht im Wettkampf-Reiter.`
          : `Du bist Koop-Raum ${code} beigetreten! Ihr spielt zusammen in demselben Imperium.`);
      beep(660, 0.08); beep(880, 0.1, 0.08);
    } catch {
      setCoopError('Beitritt hat nicht geklappt – bitte erneut versuchen.');
    } finally { setCoopBusy(false); }
  };
  const leaveCoop = () => {
    const id = presenceIdRef.current;
    presenceIdRef.current = null;
    if (id) void api("records.delete", { collection: 'koop-anwesenheit', id }).catch(() => {});
    setCoop(null); setPlayers([]); setChat([]); markersRef.current = [];
    if (tab === 'koop') setTab('branches');
  };
  const sendChat = async (text: string, emote: string | null = null) => {
    const profile = profileRef.current;
    if (!coopRef.current || !profile) return;
    const clean = text.trim().slice(0, 140);
    if (!clean && !emote) return;
    try {
      await api("records.create", {
        collection: 'koop-chat',
        value: {
          code: coopRef.current.code, profileId: profile.pid, name: profile.name,
          color: avatarColor(profile.avatar), text: clean, emote, ts: Date.now(),
        },
      });
      setChatInput('');
      beep(880, 0.06);
    } catch {
      setMessage('Nachricht konnte nicht gesendet werden.');
    }
  };

  // Koop-Abgleich: Raum, Anwesenheit und Chat regelmäßig holen (Polling)
  useEffect(() => {
    if (!coop) return;
    let alive = true;
    const sync = async () => {
      if (!alive || coopBusyRef.current || !coopRef.current) return;
      coopBusyRef.current = true;
      try {
        if (coopRef.current.mpMode === 'koop') {
          // Nur im Koop das gemeinsame Spiel abgleichen/überschreiben.
          // Im Wettkampf aktualisiert das Polling nur Rangliste, Anwesenheit und Chat.
          const roomData = await api("records.get", { collection: 'koop-raeume', id: coopRef.current.roomId });
          const rv = roomData?.value as Record<string, unknown> | undefined;
          if (rv && Number(rv.rev ?? 0) > coopRef.current.rev && rv.updatedBy !== sessionRef.current) {
            const mode: Mode = rv.mode === 'sandbox' ? 'sandbox' : 'campaign';
            applyRemoteGame((rv.game ?? {}) as Record<string, unknown>, mode);
            setCoop({ ...coopRef.current, rev: Number(rv.rev) });
          } else {
            await pushCoop(false);
          }
        }
        await heartbeat();
        const [presData, chatData] = await Promise.all([
          api("records.list", { collection: 'koop-anwesenheit', limit: 100 }),
          api("records.list", { collection: 'koop-chat', limit: 100 }),
        ]);
        if (!alive || !coopRef.current) return;
        const now = Date.now();
        const online = ((presData?.records ?? []) as SaveSlot[])
          .map((r) => r.value as unknown as PresencePlayer & { code: string; sessionId: string })
          .filter((p) => p && p.code === coopRef.current!.code &&
            (p.mpMode ?? 'koop') === coopRef.current!.mpMode && now - Number(p.ts ?? 0) < 12000);
        // Pro Spieler nur den neuesten Eintrag zeigen
        const bySession = new Map<string, PresencePlayer & { sessionId: string }>();
        online.forEach((p) => {
          const prev = bySession.get(p.sessionId);
          if (!prev || p.ts > prev.ts) bySession.set(p.sessionId, p);
        });
        const list = [...bySession.values()];
        setPlayers(list);
        const myBranch = activeBranch(gameRef.current).id;
        // Namens-Fahnen nur im Koop – im Wettkampf hat jeder sein eigenes Imperium
        markersRef.current = coopRef.current.mpMode === 'wettkampf' ? [] : list
          .filter((p) => p.sessionId !== sessionRef.current && p.branchId === myBranch)
          .map((p) => ({ x: p.camX, y: p.camY, floor: p.floor, name: p.name, color: p.color }));
        const msgs = ((chatData?.records ?? []) as SaveSlot[])
          .filter((r) => r.value?.code === coopRef.current!.code)
          .map((r) => ({
            id: r.id, profileId: String(r.value.profileId ?? ''), name: String(r.value.name ?? '?'),
            color: String(r.value.color ?? '#e8a81c'), text: String(r.value.text ?? ''),
            emote: typeof r.value.emote === 'string' ? r.value.emote : null,
            ts: Number(r.value.ts ?? 0),
          }))
          .sort((a, z) => a.ts - z.ts)
          .slice(-30);
        setChat(msgs);
      } catch { /* Netz weg: nächster Abgleich versucht es erneut */ }
      coopBusyRef.current = false;
    };
    void sync();
    const iv = setInterval(() => void sync(), 2500);
    return () => { alive = false; clearInterval(iv); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coop?.code, coop?.mpMode]);

  /* ---------- Aktionen ---------- */
  const g = gameRef.current;
  const b = activeBranch(g);
  const rt = rtRef.current;
  const sandbox = g.mode === 'sandbox';
  const canAfford = (cost: number) => sandbox || g.money >= cost;
  const pay = (cost: number) => { if (!sandbox) g.money -= cost; };

  const tileFromEvent = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cam = camRef.current;
    return {
      x: Math.floor(cam.x + ((e.clientX - rect.left) / rect.width) * (VIEW_W / cam.scale)),
      y: Math.floor(cam.y + ((e.clientY - rect.top) / rect.height) * (VIEW_H / cam.scale)),
    };
  };

  const onCanvasAction = (x: number, y: number) => {
    const game = gameRef.current;
    const branch = activeBranch(game);
    const t = toolRef.current;
    const f = floorRef.current;
    if (t.kind === 'build') {
      const item = t.item === 'device'
        ? { ...itemOf('device'), name: TYPES[branch.type].deviceName }
        : t.item === 'sign'
          ? { ...itemOf('sign'), name: `Schild „${signLabel(t.sign, game.signDesigns)}“`,
              cost: SIGN_VARIANTS.find((v) => v.id === t.sign)?.cost ?? 35 }
          : itemOf(t.item);
      const check = canPlace(branch, t.item, x, y, f);
      if (!check.ok) { setMessage(check.reason); beep(180, 0.12, 0, 'sawtooth'); return; }
      if (rtRef.current.customers.some((c) => Math.round(c.x) === x && Math.round(c.y) === y && c.floor === f) ||
          rtRef.current.staff.some((c) => Math.round(c.x) === x && Math.round(c.y) === y && c.floor === f)) {
        setMessage('Da steht gerade jemand.'); return;
      }
      if (!canAfford(item.cost)) { setMessage(`Nicht genug Geld: ${item.name} kostet ${fmt(item.cost)}.`); beep(180, 0.12, 0, 'sawtooth'); return; }
      pay(item.cost);
      branch.objects.push({ x, y, floor: f, type: t.item, sign: t.sign });
      if (t.item === 'table') game.tut.table = true;
      if (t.item === 'device') game.tut.device = true;
      if (attractOf(t.item) > 0 && t.item !== 'counter' && t.item !== 'drinks') game.tut.deco = true;
      beep(220, 0.08); beep(440, 0.08, 0.06);
      setMessage(`${item.name} gebaut! ${canAfford(item.cost) ? 'Klicke weiter zum Platzieren, Esc beendet.' : ''}`);
      if (!canAfford(item.cost)) setTool({ kind: 'none' });
      bump();
      return;
    }
    if (t.kind === 'sell') {
      const o = objAt(branch, x, y, f);
      if (!o) { setMessage('Dort steht nichts zum Verkaufen.'); return; }
      if (o.type === 'table' && rtRef.current.customers.some((c) => c.tableKey === key(x, y, f))) {
        setMessage('An diesem Tisch sitzt gerade ein Gast!'); beep(180, 0.12, 0, 'sawtooth'); return;
      }
      if (o.type === 'device' && rtRef.current.deviceBusy[key(x, y, f)]) {
        setMessage('Dieses Gerät ist gerade in Benutzung!'); beep(180, 0.12, 0, 'sawtooth'); return;
      }
      const refund = Math.floor(itemOf(o.type).cost / 2);
      branch.objects = branch.objects.filter((p) => p !== o);
      if (!sandbox) game.money += refund;
      beep(660, 0.07); beep(990, 0.1, 0.06);
      setMessage(`${o.type === 'device' ? TYPES[branch.type].deviceName : o.type === 'sign' ? `Schild „${signLabel(o.sign, game.signDesigns)}“` : itemOf(o.type).name} verkauft: +${fmt(refund)}.`);
      bump();
      return;
    }
    const stair = stairPos(branch);
    if (sizeOf(branch).floors > 1 && x === stair.x && y === stair.y) {
      const nf = f < sizeOf(branch).floors - 1 ? f + 1 : 0;
      setFloor(nf);
      setMessage(`Etage gewechselt: ${nf === 0 ? 'Erdgeschoss' : `${nf}. Obergeschoss`}.`);
      beep(520, 0.06);
      return;
    }
    const o = objAt(branch, x, y, f);
    if (o) {
      const name = o.type === 'device' ? TYPES[branch.type].deviceName
        : o.type === 'sign' ? `Schild „${signLabel(o.sign, game.signDesigns)}“` : itemOf(o.type).name;
      setMessage(`${name}: ${o.type === 'device' ? TYPES[branch.type].deviceEffect : itemOf(o.type).effect}. Verkaufswert ${fmt(Math.floor(itemOf(o.type).cost / 2))}.`);
    } else if (x < 0 && branch.office) {
      setMessage(`Das Büro von „${branch.name}“. ${branch.staff.manager > 0 ? 'Der Manager sitzt am Schreibtisch und macht Papierkram.' : 'Hier würde der Manager arbeiten – stelle einen im Personal-Reiter ein.'}`);
    } else if (x >= sizeOf(branch).cols && branch.storage > 0) {
      setMessage(`Abstellkammer: ${branch.supplies}/${storageCap(branch)} Vorrats-Pakete gelagert. Pakete kaufst du unter „Anbauten & Vorräte“.`);
    } else if (y === 0) {
      setMessage(branch.size === 0 ? 'Das Garagentor. Dahinter wartet die große Welt!' : 'Die Wand. Poster, Neon-Schild, Uhr und Lichterkette kommen hierher.');
    } else {
      setMessage('Freier Boden. Wähle unten im Bau-Shop ein Objekt und platziere es hier. Kamera: WASD oder Ziehen.');
    }
    beep(520, 0.05);
  };

  const hire = (role: Role) => {
    if (role === 'manager' && !b.office) {
      setMessage(`Erst ein Büro anbauen! Ein Manager braucht ein Büro in „${b.name}“ (Anbau unter dem Bau-Shop, links ans Gebäude).`);
      beep(180, 0.12, 0, 'sawtooth');
      return;
    }
    const fee = sandbox ? 0 : HIRE_FEE[role];
    if (!canAfford(fee)) { setMessage(`Nicht genug Geld für die Einstellungsgebühr (${fmt(fee)}).`); beep(180, 0.12, 0, 'sawtooth'); return; }
    pay(fee);
    b.staff[role] += 1;
    g.tut.hired = true;
    if (role !== 'manager') {
      const ents = makeStaffEntities(g, b);
      const fresh = ents.filter((e) => e.role === role);
      const ent = fresh[fresh.length - 1];
      if (ent) { ent.x = doorX(b); ent.y = sizeOf(b).rows - 2; ent.floor = 0; goTo(b, ent, ent.home.x, ent.home.y, ent.home.floor); ent.state = 'idle'; rtRef.current.staff.push(ent); }
    }
    const names = { cook: 'Koch', waiter: 'Kellner', manager: 'Manager', security: 'Security' };
    beep(660, 0.08); beep(880, 0.1, 0.08);
    setMessage(role === 'manager'
      ? `Manager eingestellt! Er arbeitet im Büro und leitet „${b.name}“, wenn du in einer anderen Filiale bist (ca. 60 % Effizienz, Lohn ${fmt(WAGES.manager)}/Tag).`
      : role === 'security'
        ? `Security eingestellt! Sie patrouilliert an der Tür und verscheucht den Vielfraß. Lohn: ${fmt(WAGES.security)} pro Tag.`
        : `${names[role]} eingestellt! Lohn: ${fmt(WAGES[role])} pro Tag.`);
    bump();
  };
  const fire = (role: Role) => {
    if (b.staff[role] <= 0) return;
    b.staff[role] -= 1;
    if (role !== 'manager') {
      const idx = [...rtRef.current.staff].reverse().findIndex((e) => e.role === role);
      if (idx >= 0) {
        const ent = rtRef.current.staff[rtRef.current.staff.length - 1 - idx];
        const cust = rtRef.current.customers.find((c) => c.waiterId === ent.id);
        if (cust) { cust.waiterId = null; if (cust.state === 'toTable' && b.staff.waiter === 0) cust.state = 'toTable'; }
        const order = rtRef.current.orders.find((o) => o.id === ent.orderId);
        if (order) {
          if (ent.role === 'cook') { order.status = 'queue'; if (order.deviceKey) delete rtRef.current.deviceBusy[order.deviceKey]; order.deviceKey = null; order.cookId = null; }
          else { order.status = 'ready'; order.waiterId = null; }
        }
        rtRef.current.staff = rtRef.current.staff.filter((e) => e.id !== ent.id);
      }
    }
    const names = { cook: 'Koch', waiter: 'Kellner', manager: 'Manager', security: 'Security' };
    setMessage(`${names[role]} entlassen. Lohn gespart!`);
    beep(440, 0.08);
    bump();
  };

  const doSwitchBranch = (id: number) => {
    g.activeId = id;
    setTool({ kind: 'none' });
    resetRuntime();
    const nb = activeBranch(g);
    setMessage(`Du bist jetzt in „${nb.name}“ (${TYPES[nb.type].name}, ${sizeOf(nb).name}). Andere Filialen verdienen nur mit Manager Geld!`);
    beep(520, 0.06); beep(780, 0.08, 0.06);
    bump();
  };
  const finishTravel = () => {
    const t = travelRef.current;
    if (!t) return;
    clearTimeout(t.timer);
    travelRef.current = null;
    setTravel(null);
    doSwitchBranch(t.targetId);
  };
  travelSkipRef.current = finishTravel;
  const switchBranch = (id: number) => {
    if (id === g.activeId || travelRef.current) return;
    const target = g.branches.find((x) => x.id === id);
    if (!target) return;
    // Filialwechsel wie GTA-Charakterwechsel: rauszoomen, über die
    // Stadtkarte fliegen, reinzoomen (Klick/Taste überspringt)
    const snap = (br: Branch): TravelBranch => ({
      id: br.id, name: br.name, type: br.type, size: br.size,
      objects: br.objects.map((o) => ({ ...o })),
    });
    const scene: TravelScene = {
      from: snap(activeBranch(g)), to: snap(target), all: g.branches.map(snap),
    };
    setTravel({ name: target.name });
    beep(392, 0.14, 0, 'sine'); beep(587, 0.14, 0.35, 'sine');
    beep(880, 0.16, 1.15, 'sine'); beep(1174, 0.18, 2.1, 'sine');
    travelRef.current = { targetId: id, scene, timer: setTimeout(() => finishTravel(), 3050) };
  };

  /* Filialwechsel-Animation wie GTA: rauszoomen, über die Stadtkarte
     fliegen, in die neue Filiale reinzoomen (ca. 3 Sekunden) */
  useEffect(() => {
    if (!travel) return;
    let raf = 0;
    const start = performance.now();
    const draw = (now: number) => {
      const canvas = travelCanvasRef.current;
      const c = canvas?.getContext('2d');
      const scene = travelRef.current?.scene;
      if (canvas && c && scene) {
        c.imageSmoothingEnabled = false;
        const p = clamp((now - start) / 3050, 0, 1);
        drawGtaTravel(c, canvas.width, canvas.height, p, scene, now / 1000);
      }
      if (now - start < 3150) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [travel]);



  // Beim Schild-Bemalen pausiert das Spiel
  useEffect(() => { helpRef.current = !!editor; }, [editor]);

  const buyAnnex = (kind: 'office' | 'storage') => {
    if (kind === 'office') {
      if (b.office) { setMessage('Das Büro ist schon angebaut (links am Gebäude).'); return; }
      const cost = 400;
      if (!canAfford(cost)) { setMessage(`Büro-Anbau kostet ${fmt(cost)} – nicht genug Geld.`); beep(180, 0.12, 0, 'sawtooth'); return; }
      pay(cost); b.office = true;
      beep(660, 0.08); beep(880, 0.1, 0.08);
      setMessage('Büro angebaut! Jetzt kannst du einen Manager einstellen (Personal-Reiter). Zoome mit Q raus oder schwenke mit WASD nach links, um es zu sehen.');
    } else {
      if (b.storage >= 3) { setMessage('Abstellkammer ist schon maximal ausgebaut (35 Pakete).'); return; }
      const cost = [300, 250, 400][b.storage];
      if (!canAfford(cost)) { setMessage(`Abstellkammer ${b.storage === 0 ? 'anbauen' : 'ausbauen'} kostet ${fmt(cost)} – nicht genug Geld.`); beep(180, 0.12, 0, 'sawtooth'); return; }
      pay(cost); b.storage += 1;
      beep(660, 0.08); beep(880, 0.1, 0.08);
      setMessage(b.storage === 1
        ? 'Abstellkammer angebaut (rechts am Gebäude)! Jetzt Vorrats-Pakete kaufen – sie retten dich, wenn keine Zutaten mehr da sind.'
        : `Abstellkammer ausgebaut: jetzt ${storageCap(b)} Pakete Platz.`);
    }
    bump();
  };
  const buySupplies = (count: number, cost: number, label: string) => {
    if (b.storage === 0) {
      setMessage('Ohne Abstellkammer kannst du keine Vorrats-Pakete lagern. Baue erst eine Abstellkammer an!');
      beep(180, 0.12, 0, 'sawtooth');
      return;
    }
    if (b.supplies + count > storageCap(b)) {
      setMessage(`Kein Platz: Abstellkammer ${b.supplies}/${storageCap(b)} Pakete. Baue sie aus oder kaufe ein kleineres Paket.`);
      beep(180, 0.12, 0, 'sawtooth');
      return;
    }
    if (!canAfford(cost)) { setMessage(`${label} kostet ${fmt(cost)} – nicht genug Geld.`); beep(180, 0.12, 0, 'sawtooth'); return; }
    pay(cost); b.supplies += count;
    beep(660, 0.07); beep(990, 0.1, 0.07);
    setMessage(`${label} gekauft und in der Abstellkammer gelagert: ${b.supplies}/${storageCap(b)} Pakete.`);
    bump();
  };
  const buyBranch = () => {
    if (!typeUnlocked(g, buyType)) { setMessage(`${TYPES[buyType].name} ist noch nicht freigeschaltet (ab ${fmt(TYPES[buyType].unlock)} Gesamtverdienst).`); return; }
    if (!sizeUnlocked(g, buySize)) { setMessage(`${SIZES[buySize].name} ist noch nicht freigeschaltet (ab ${fmt(SIZES[buySize].unlock)} Gesamtverdienst).`); return; }
    const cost = 300 + SIZES[buySize].cost + TYPES[buyType].premium;
    if (!canAfford(cost)) { setMessage(`Neue Filiale kostet ${fmt(cost)} – nicht genug Geld.`); beep(180, 0.12, 0, 'sawtooth'); return; }
    pay(cost);
    const nb = makeBranch(g.nextId++, `${TYPES[buyType].name} ${g.branches.length + 1}`, buyType, buySize, false, sandbox);
    nb.open = true;
    g.branches.push(nb);
    beep(660, 0.08); beep(880, 0.08, 0.08); beep(1320, 0.14, 0.16);
    setMessage(sandbox
      ? `Neue Filiale gekauft: „${nb.name}“ – komplett leer! Baue selbst Tische, ${TYPES[buyType].deviceName}, Theke und Deko.`
      : `Neue Filiale gekauft: „${nb.name}“! Stelle einen Manager ein oder wechsle selbst dorthin – sonst verdient sie nichts.`);
    bump();
  };
  const upgradeBranch = (branch: Branch) => {
    if (branch.size >= 4) return;
    const next = branch.size + 1;
    if (!sizeUnlocked(g, next)) { setMessage(`${SIZES[next].name} ab ${fmt(SIZES[next].unlock)} Gesamtverdienst freigeschaltet (aktuell ${fmt(g.totalEarned)}).`); return; }
    const cost = SIZES[next].cost - SIZES[branch.size].cost;
    if (!canAfford(cost)) { setMessage(`Ausbau kostet ${fmt(cost)} – nicht genug Geld.`); beep(180, 0.12, 0, 'sawtooth'); return; }
    pay(cost);
    const oldFloors = sizeOf(branch).floors;
    branch.size = next;
    const s = sizeOf(branch);
    // Neue Etagen mit Tischen ausstatten, Treppe freiräumen
    const stair = stairPos(branch);
    branch.objects = branch.objects.filter((o) => !(o.x === stair.x && o.y === stair.y));
    if (!sandbox) {
      for (let f = oldFloors; f < s.floors; f++) {
        for (let i = 0; i < 4; i++) {
          const tx = 3 + i * 3, ty = 5;
          if (!objAt(branch, tx, ty, f)) branch.objects.push({ x: tx, y: ty, floor: f, type: 'table' });
        }
        branch.objects.push({ x: 2, y: 2, floor: f, type: 'device' });
        branch.objects.push({ x: 4, y: 2, floor: f, type: 'counter' });
        branch.objects.push({ x: 1, y: s.rows - 2, floor: f, type: 'plant' });
      }
    }
    if (branch.id === g.activeId) resetRuntime();
    beep(660, 0.08); beep(880, 0.08, 0.08); beep(1320, 0.16, 0.16);
    setMessage(`„${branch.name}“ ausgebaut: jetzt ${s.name} mit ${s.floors} Etage${s.floors > 1 ? 'n' : ''}!${sandbox ? ' Neue Flächen sind leer – baue selbst!' : ''} Kamera mit WASD bewegen, Q/E zoomt.`);
    bump();
  };

  const resolveEvent = (hireFirm: boolean) => {
    const ev = rtRef.current.event;
    if (!ev || ev.state !== 'open') return;
    if (hireFirm) {
      if (!canAfford(ev.cost)) { setMessage(`Nicht genug Geld für den ${ev.firm} (${fmt(ev.cost)})!`); beep(180, 0.12, 0, 'sawtooth'); return; }
      pay(ev.cost);
      ev.state = 'repairing'; ev.t = ev.dur;
      setMessage(`${ev.firm} beauftragt (${fmt(ev.cost)}). Reparatur läuft, dauert ca. ${ev.dur} Sekunden.`);
      beep(660, 0.08); beep(880, 0.1, 0.08);
    } else {
      ev.state = 'ignored'; ev.t = 30;
      b.ratingSum += 1; b.ratingCount += 1;
      const extra = sandbox ? 0 : Math.round(ev.cost * 0.5);
      if (!sandbox) g.money -= extra;
      setMessage(`Ignoriert! Sterne sinken, und es wird teurer: ${fmt(extra)} Folgeschaden. Das Problem bleibt noch eine Weile.`);
      beep(220, 0.15, 0, 'sawtooth');
    }
    bump();
  };

  const claimQuest = (q: Quest) => {
    if (q.value(g) < q.target || g.claimed.includes(q.id)) return;
    g.claimed.push(q.id);
    if (!sandbox) g.money += q.reward;
    beep(784, 0.09); beep(1046, 0.09, 0.09); beep(1568, 0.16, 0.18);
    setMessage(`Ziel geschafft: „${q.label}“ – Belohnung +${fmt(q.reward)}!`);
    bump();
  };

  /* ---------- Tutorial ---------- */
  const tutStep = g.tutorialDone ? 99 : g.tutorialStep;
  const tutDoneCheck = (step: number): boolean => {
    if (tutorialReplay) return true;
    switch (step) {
      case 1: return g.tut.table;
      case 2: return g.tut.device;
      case 3: return b.open;
      case 4: return g.served >= 1;
      case 5: return g.tut.hired;
      case 6: return g.tut.deco;
      default: return true;
    }
  };
  const tutNext = () => {
    if (g.tutorialStep >= TUTORIAL.length - 1) {
      g.tutorialDone = true; g.tutorialStep = 99; setTutorialReplay(false);
      setMessage('Tutorial fertig – jetzt baust du dein Imperium!');
    } else {
      g.tutorialStep += 1;
      if (g.tutorialStep === 5) setTab('staff');
    }
    beep(660, 0.07);
    bump();
  };
  const tutSkip = () => {
    g.tutorialDone = true; g.tutorialStep = 99; setTutorialReplay(false);
    if (!b.open) b.open = true;
    setMessage('Tutorial übersprungen. Viel Erfolg!');
    bump();
  };

  /* ---------- Abgeleitete Werte ---------- */
  const clockMin = 10 * 60 + (g.dayTime / DAY_LEN) * 12 * 60;
  const clock = `${String(Math.floor(clockMin / 60)).padStart(2, '0')}:${String(Math.floor(clockMin % 60)).padStart(2, '0')}`;
  const totalWages = g.branches.reduce((sum, x) => sum + wagesOf(x), 0);
  const totalRent = g.branches.reduce((sum, x) => sum + rentOf(x), 0);
  const queueCount = rt.orders.filter((o) => o.status === 'queue').length;
  const cookingCount = rt.orders.filter((o) => o.status === 'cooking').length;
  const shopItems: ShopItem[] = [
    BASE_SHOP[0],
    { type: 'device', name: TYPES[b.type].deviceName, cost: 180, effect: TYPES[b.type].deviceEffect, attract: 0, icon: Flame },
    BASE_SHOP[1], BASE_SHOP[2], ...DECO,
  ];
  const nextUnlock = (() => {
    const candidates: { label: string; need: number }[] = [];
    for (const t of TYPE_KEYS) if (!typeUnlocked(g, t)) candidates.push({ label: TYPES[t].name, need: TYPES[t].unlock });
    SIZES.forEach((sz, i) => { if (!sizeUnlocked(g, i)) candidates.push({ label: sz.name, need: sz.unlock }); });
    candidates.sort((a, z) => a.need - z.need);
    return candidates[0] ?? null;
  })();
  const floorName = (f: number) => (f === 0 ? 'Erdgeschoss' : `${f}. Obergeschoss`);
  // Wettkampf-Rangliste: Geld, dann servierte Gerichte. Eigene Werte immer
  // live aus dem eigenen Spiel (auch bevor die erste Anwesenheit zurückkommt).
  const wettkampfPlayers: PresencePlayer[] = (() => {
    if (!coop || coop.mpMode !== 'wettkampf') return [];
    const self: PresencePlayer = {
      profileId: activeProfile?.pid ?? sessionRef.current,
      sessionId: sessionRef.current,
      name: activeProfile?.name ?? 'Du',
      avatar: activeProfile?.avatar ?? { skin: 1, hairStyle: 'short', hair: 0, shirt: 0 },
      color: activeProfile ? avatarColor(activeProfile.avatar) : '#e8a81c',
      branchId: b.id, branchName: b.name, camX: 0, camY: 0, floor, ts: Date.now(),
      mpMode: 'wettkampf', money: Math.round(g.money), day: g.day, served: g.served,
      branchCount: g.branches.length, gameMode: g.mode,
    };
    const others = players.filter((p) => p.sessionId !== sessionRef.current);
    return [self, ...others].sort((a, z) =>
      (z.money ?? 0) - (a.money ?? 0) || (z.served ?? 0) - (a.served ?? 0));
  })();
  const wettkampfWinner = wettkampfPlayers.find((p) =>
    p.gameMode !== 'sandbox' && (p.money ?? 0) >= WETTKAMPF_ZIEL) ?? null;
  const branchStatus = (br: Branch) => {
    if (br.id === g.activeId) return br.open ? 'Aktiv (du bist hier)' : 'Geschlossen';
    if (!br.open) return 'Geschlossen';
    if (br.staff.manager > 0) return `Manager verdient ca. ${fmt(passiveRate(br) * 60)}/Min`;
    return 'Geschlossen / kein Manager (0 €)';
  };

  const helpContent = (
    <div className="mt-3 space-y-3 font-semibold [overflow-wrap:anywhere]">
      <p><strong>Ziel:</strong> Von der Garage zum Imperium! Baue Filialen aus (bis Einkaufszentrum mit 3 Etagen), kaufe neue Standorte und schalte Café, Eisdiele, Burger-Laden und Sushi-Bar frei.</p>
      <p><strong>Personal:</strong> Köche kochen am Gerät, Kellner holen Gäste an der Tür ab, nehmen Bestellungen auf, servieren und kassieren. Ohne Personal machst du alles selbst – sehr langsam. Manager leiten Filialen, in denen du nicht bist. <strong>Filialen ohne dich und ohne Manager verdienen 0 €!</strong> Alle kosten Lohn pro Tag.</p>
      <p><strong>Steuerung:</strong> Q/E = zoomen (Q raus, E ran), WASD = Kamera bewegen (Pfeiltasten oder Ziehen mit der Maus geht auch). Etagen wechselst du per Buttons oder Klick auf die Treppe. Die Minimap zeigt, wo du bist.</p>
      <p><strong>Sandbox:</strong> Die Filiale startet komplett leer – nur Boden und Wände. Baue alles selbst: Tische, Geräte, Theke und Deko. Gäste kommen erst, wenn mindestens ein Tisch und ein Gerät stehen.</p>
      <p><strong>Bauen:</strong> Objekt im Bau-Shop wählen, auf ein Feld klicken (grün = geht, rot = geht nicht). Poster, Neon, Uhr und Lichterkette an die obere Wand. Deko erhöht Attraktivität, Geduld und Trinkgeld.</p>
      <p><strong>Notfälle:</strong> Wasserrohrbruch, Stromausfall, Schädlinge … Sie sind selten, kommen nie im Tutorial oder in den ersten Tagen und nie zweimal kurz hintereinander. Beauftrage dann die passende Firma (Klempner, Elektriker, Kammerjäger), sonst sinken die Sterne und es wird teurer.</p>
      <p><strong>Neon &amp; Poster:</strong> Neon-Schilder gehen nur links und rechts direkt neben die Eingangstür (max. 1 pro Seite). Poster gehen nur an Wände, nicht auf den Boden und nicht auf die Tür.</p>
      <p><strong>Stadt:</strong> Mit Q rauszoomen – dann siehst du die Stadt um deine Filiale: Straßen mit Autos, Nachbarhäuser, Läden, Bäume, Laternen, Parkplätze und Fußgänger. Mit WASD kannst du auch über die Stadt schwenken.</p>
      <p><strong>Büro &amp; Abstellkammer:</strong> Unter dem Bau-Shop kannst du Anbauten kaufen: Das Büro (links am Gebäude) braucht jeder Manager – ohne Büro kein Manager! Die Abstellkammer (rechts) lagert Vorrats-Pakete und ist ausbaubar (10/20/35 Pakete).</p>
      <p><strong>Vorräte:</strong> Kaufe kleine/mittlere/große Zutaten-Pakete, sie kommen in die Abstellkammer. Beim Event „Keine Zutaten mehr!“ wird ein Paket verbraucht und es geht sofort weiter. Ohne Pakete steht die Küche 1 Minute still (Countdown oben).</p>
      <p><strong>Schilder:</strong> Stand-Schilder trennen Bereiche ab (Küche, Nur Personal, VIP, WC, Ausgang, Offen). Gäste laufen nicht hindurch. Oder kaufe ein leeres Schild und bemale es selbst im Pixel-Editor (32×16) – dein Design bleibt gespeichert.</p>
      <p><strong>Vielfraß, Reiche &amp; Security:</strong> Der Vielfraß (groß, Lätzchen, Warnzeichen) isst alles auf und löst „Keine Zutaten mehr“ aus. Eine Security an der Tür verscheucht ihn vorher. Reiche Gäste sind sehr selten, bestellen das Teuerste und geben 300 € Trinkgeld.</p>
      <p><strong>Tag &amp; Nacht:</strong> Abends kommen keine neuen Gäste mehr. Nachts zahlst du Lohn und Miete für alle Filialen – halte Geld zurück!</p>
      <p><strong>Sandbox:</strong> Unendlich Geld, alles freigeschaltet, eigener Spielstand.</p>
      <p><strong>Spieler-Profile:</strong> Im Hauptmenü kannst du Profile mit Name und selbst gestaltetem Pixel-Avatar (Hautton, Frisur, Haar- und Shirtfarbe) erstellen, wechseln und löschen. Kampagne und Sandbox werden pro Profil getrennt gespeichert. Profile sind ohne Passwort. Wer den Link hat, kann sie sehen und benutzen.</p>
      <p><strong>Multiplayer:</strong> Im Hauptmenü auf „Multiplayer“ gibt es 2 Modi. In beiden erstellst du einen Raum mit 4-stelligem Code (Start: neues Imperium ab Garage oder leere Sandbox-Filiale) oder trittst mit Code bei; Freunde öffnen denselben Link und wählen ihr Profil. <strong>Koop:</strong> Ihr spielt zusammen in demselben Imperium – gleiche Filialen, gleiches Geld, gleiche Angestellten. Bauen, Anstellen und Kaufen wird alle paar Sekunden abgeglichen; bei gleichzeitigen Aktionen zählt die letzte. Farbige Namens-Fahnen zeigen, wo Mitspieler gerade gucken. <strong>Wettkampf:</strong> Jeder startet sein eigenes Imperium und spielt gegeneinander – wer zuerst 25.000 € Geld hat, gewinnt. Im Reiter „Wettkampf“ steht die Rangliste (Geld, dann servierte Gerichte). Chat und Emotes gehen in beiden Modi. Allein im Raum kannst du schon spielen und bauen.</p>
      <p><strong>Filialwechsel wie in GTA:</strong> Beim Wechseln zoomt die Kamera aus der Filiale nach oben raus, fliegt über die Pixel-Stadtkarte (mit Wolken und Route) zur neuen Filiale und zoomt wieder hinein. Klick oder Taste überspringt.</p>
    </div>
  );
  const settingsContent = (
    <div className="mt-3 space-y-3">
      <button type="button"
        onClick={() => { const v = !sound; soundRef.current = v; setSoundState(v); if (v) setTimeout(() => beep(880, 0.08), 0); }}
        className="pixel-btn flex w-full items-center gap-2 bg-[var(--panel-2)] px-3 py-2.5 text-left">
        {sound ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
        Ton: {sound ? 'an' : 'aus'}
      </button>
      <div className="flex gap-2">
        {[{ v: 0, label: 'Pause', icon: Pause }, { v: 1, label: '1× normal', icon: Play }, { v: 2, label: '2× schnell', icon: FastForward }].map((o) => {
          const Icon = o.icon;
          return (
            <button key={o.v} type="button" onClick={() => setSpeed(o.v)}
              className={`pixel-btn flex flex-1 items-center justify-center gap-1 px-2 py-2.5 text-sm ${speed === o.v ? 'bg-[var(--gold)]' : 'bg-[var(--panel-2)]'}`}>
              <Icon className="h-4 w-4" /> {o.label}
            </button>
          );
        })}
      </div>
      <p className="text-sm font-bold text-stone-600">Geschwindigkeit gilt sofort im Spiel. ESC öffnet das Pause-Menü.</p>
    </div>
  );

  /* ============================== Hauptmenü ============================== */
  const hasCampaign = !!(saves.campaign || saves.old);
  const menuContent = (
        <div className="relative h-[calc(100dvh-var(--safe-area-inset-top))] w-full overflow-hidden bg-black">
          <canvas ref={menuCanvasRef} width={VIEW_W} height={VIEW_H}
            className="pixel-canvas absolute inset-0 block h-full w-full bg-black object-cover" aria-label="Handgepixelte Pizzeria bei Abendlicht" />
          <div className="relative z-10 flex h-full flex-col items-center overflow-y-auto px-3 pb-4 pt-5 sm:pb-7 sm:pt-8">
            <div className="text-center">
              <p className="font-pixel text-[0.6rem] text-[var(--gold)] [text-shadow:2px_2px_0_#000] sm:text-[0.7rem]">VON DER GARAGE ZUM EINKAUFSZENTRUM</p>
              <h1 className="font-pixel mt-2 text-[clamp(1.1rem,5vw,2.2rem)] leading-snug text-[var(--cream)] [text-shadow:4px_4px_0_#9c2a20]">
                Pizza-Imperium
              </h1>
            </div>
            <div className="mt-auto w-full max-w-md">
            {menuView === 'main' && (
              <div className="space-y-2.5">
                <button type="button" onClick={() => { setMenuView('profiles'); void loadProfiles(); }}
                  className="wood-btn flex w-full items-center gap-2.5 px-4 py-2 text-left">
                  {activeProfile
                    ? <AvatarCanvas avatar={activeProfile.avatar} px={2} />
                    : <Users className="h-6 w-6 shrink-0 text-[var(--gold)]" />}
                  <span className="min-w-0">
                    <span className="block [overflow-wrap:anywhere]">{activeProfile ? activeProfile.name : 'Kein Profil gewählt'}</span>
                    <span className="block text-xs font-bold opacity-80">Spieler-Profil wechseln / erstellen</span>
                  </span>
                </button>
                <button type="button" disabled={!hasCampaign}
                  onClick={() => {
                    if (saves.campaign) startGame(deserialize(saves.campaign.value, 'campaign'), 'Kampagne fortgesetzt – willkommen zurück, Chef!');
                    else if (saves.old) startGame(migrateOld(saves.old.value), 'Alter Spielstand übernommen! Deine Pizzeria ist jetzt Teil des Imperiums.');
                  }}
                  className="wood-btn flex w-full items-center gap-2 px-4 py-3 text-left">
                  <Play className="h-5 w-5 shrink-0 text-[var(--gold)]" />
                  <span>Kampagne fortsetzen{!hasCampaign && <span className="block text-xs font-bold opacity-80">Noch kein Spielstand vorhanden</span>}</span>
                </button>
                <button type="button"
                  onClick={() => {
                    if (hasCampaign && !confirmNew) { setConfirmNew(true); return; }
                    setConfirmNew(false);
                    saveIdsRef.current.campaign = saves.campaign?.id ?? saveIdsRef.current.campaign;
                    startGame(newCampaign(), 'Neue Kampagne! Willkommen in deiner Garage.');
                  }}
                  className={`wood-btn flex w-full items-center gap-2 px-4 py-3 text-left ${confirmNew ? 'danger' : ''}`}>
                  <Home className="h-5 w-5 shrink-0 text-[var(--gold)]" />
                  <span>{confirmNew ? 'Wirklich neu starten? Alter Stand wird beim Speichern ersetzt.' : 'Neue Kampagne (mit Tutorial)'}</span>
                </button>
                <button type="button"
                  onClick={() => {
                    if (saves.sandbox) startGame(deserialize(saves.sandbox.value, 'sandbox'), 'Sandbox fortgesetzt – unendlich Geld, alles frei!');
                    else startGame(newSandbox(), 'Sandbox! Die Filiale ist komplett leer – unendlich Geld, alles freigeschaltet. Baue selbst Tische, Pizzaöfen, Theke und Deko!');
                  }}
                  className="wood-btn flex w-full items-center gap-2 px-4 py-3 text-left">
                  <Sparkles className="h-5 w-5 shrink-0 text-[var(--gold)]" />
                  <span>Sandbox-Modus{saves.sandbox && <span className="block text-xs font-bold opacity-80">Gespeicherte Sandbox fortsetzen</span>}</span>
                </button>
                <button type="button" onClick={() => { setMenuView('multiplayer'); setCoopError(''); }}
                  className="wood-btn flex w-full items-center gap-2 px-4 py-3 text-left">
                  <Users className="h-5 w-5 shrink-0 text-[var(--gold)]" />
                  <span>Multiplayer<span className="block text-xs font-bold opacity-80">Koop oder Wettkampf mit Raum-Code</span></span>
                </button>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => setMenuView('help')}
                    className="wood-btn flex min-w-0 flex-1 items-center justify-center gap-1.5 px-2 py-2.5">
                    <HelpCircle className="h-5 w-5 shrink-0 text-[var(--gold)]" /> <span className="min-w-0 [overflow-wrap:anywhere]">Anleitung</span>
                  </button>
                  <button type="button" onClick={() => setMenuView('settings')}
                    className="wood-btn flex min-w-0 flex-1 items-center justify-center gap-1.5 px-2 py-2.5">
                    <Settings className="h-5 w-5 shrink-0 text-[var(--gold)]" /> <span className="min-w-0 [overflow-wrap:anywhere]">Einstellungen</span>
                  </button>
                </div>
                <p className="bg-black/60 px-2 py-1.5 text-center text-sm font-bold text-[var(--cream)] [text-shadow:2px_2px_0_#000]">
                  Mehrere Filialen · Café, Eisdiele, Burger &amp; Sushi · Personal &amp; Manager · Notfälle
                </p>
              </div>
            )}
            {menuView === 'help' && (
              <div className="panel-light max-h-[72dvh] overflow-y-auto p-4 sm:p-5">
                <h2 className="font-pixel text-[0.85rem] leading-relaxed">Anleitung</h2>
                {helpContent}
                <button type="button" onClick={() => setMenuView('main')}
                  className="pixel-btn mt-4 w-full bg-[var(--green)] px-4 py-2.5 text-white">Zurück</button>
              </div>
            )}
            {menuView === 'settings' && (
              <div className="panel-light max-h-[72dvh] overflow-y-auto p-4 sm:p-5">
                <h2 className="font-pixel text-[0.85rem] leading-relaxed">Einstellungen</h2>
                {settingsContent}
                <button type="button" onClick={() => setMenuView('main')}
                  className="pixel-btn mt-4 w-full bg-[var(--green)] px-4 py-2.5 text-white">Zurück</button>
              </div>
            )}
            {menuView === 'profiles' && (
              <div className="panel-light max-h-[78dvh] overflow-y-auto p-4 sm:p-5">
                <h2 className="font-pixel text-[0.85rem] leading-relaxed">Spieler-Profile</h2>
                <p className="mt-2 flex items-start gap-2 text-sm font-bold text-[var(--red-dark)]">
                  <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" />
                  Profile sind ohne Passwort. Wer den Link hat, kann sie sehen und benutzen.
                </p>
                {profiles.length > 0 && (
                  <ul className="mt-3 space-y-2">
                    {profiles.map((p) => (
                      <li key={p.pid} className={`flex items-center gap-2.5 border-2 px-2.5 py-2 ${activeProfile?.pid === p.pid ? 'border-[var(--red)] bg-[#ffd968]/60' : 'border-black/60 bg-white/50'}`}>
                        <AvatarCanvas avatar={p.avatar} px={2} />
                        <span className="min-w-0 flex-1 font-black [overflow-wrap:anywhere]">
                          {p.name}
                          {activeProfile?.pid === p.pid && <span className="block text-xs font-bold text-[var(--green)]">Aktiv</span>}
                        </span>
                        <button type="button" onClick={() => chooseProfile(p)}
                          className="pixel-btn shrink-0 bg-[var(--green)] px-2.5 py-1.5 text-sm text-white">Wählen</button>
                        <button type="button" onClick={() => void deleteProfile(p)}
                          className={`pixel-btn shrink-0 px-2.5 py-1.5 text-sm ${confirmDeleteProfile === p.pid ? 'bg-[var(--red)] text-white' : 'bg-[var(--panel-2)]'}`}>
                          {confirmDeleteProfile === p.pid ? 'Wirklich löschen?' : 'Löschen'}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <h3 className="mt-4 font-black">Neues Profil erstellen</h3>
                <div className="mt-2 flex items-start gap-3">
                  <div className="border-[3px] border-black bg-[#f7ead0] p-1.5">
                    <AvatarCanvas avatar={profileForm.avatar} px={4} />
                  </div>
                  <label className="min-w-0 flex-1 font-black">
                    Spielername
                    <input value={profileForm.name} maxLength={24} placeholder="z. B. PizzaProfi"
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      className="mt-1 w-full min-w-0 border-2 border-black/50 bg-white/70 px-2 py-1.5 font-black" />
                  </label>
                </div>
                <p className="mt-3 text-sm font-black">Hautton</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {SKIN_TONES.map((col, i) => (
                    <button key={col} type="button" aria-label={`Hautton ${i + 1}`}
                      onClick={() => setProfileForm({ ...profileForm, avatar: { ...profileForm.avatar, skin: i } })}
                      className={`h-9 w-9 border-[3px] ${profileForm.avatar.skin === i ? 'border-[var(--red)] outline outline-2 outline-black' : 'border-black'}`}
                      style={{ background: col }} />
                  ))}
                </div>
                <p className="mt-3 text-sm font-black">Frisur</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {HAIR_STYLE_LABELS.map((s) => (
                    <button key={s.id} type="button"
                      onClick={() => setProfileForm({ ...profileForm, avatar: { ...profileForm.avatar, hairStyle: s.id } })}
                      className={`pixel-btn px-2.5 py-1.5 text-sm ${profileForm.avatar.hairStyle === s.id ? 'bg-[var(--gold)]' : 'bg-[var(--panel-2)]'}`}>
                      {s.label}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-sm font-black">Haarfarbe</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {HAIR_COLORS.map((col, i) => (
                    <button key={col} type="button" aria-label={`Haarfarbe ${i + 1}`}
                      onClick={() => setProfileForm({ ...profileForm, avatar: { ...profileForm.avatar, hair: i } })}
                      className={`h-9 w-9 border-[3px] ${profileForm.avatar.hair === i ? 'border-[var(--red)] outline outline-2 outline-black' : 'border-black'}`}
                      style={{ background: col }} />
                  ))}
                </div>
                <p className="mt-3 text-sm font-black">Shirtfarbe</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {SHIRT_COLORS.map((col, i) => (
                    <button key={col} type="button" aria-label={`Shirtfarbe ${i + 1}`}
                      onClick={() => setProfileForm({ ...profileForm, avatar: { ...profileForm.avatar, shirt: i } })}
                      className={`h-9 w-9 border-[3px] ${profileForm.avatar.shirt === i ? 'border-[var(--red)] outline outline-2 outline-black' : 'border-black'}`}
                      style={{ background: col }} />
                  ))}
                </div>
                {coopError && <p className="mt-3 font-bold text-[var(--red-dark)] [overflow-wrap:anywhere]">{coopError}</p>}
                <button type="button" onClick={() => void createProfile()}
                  disabled={profileBusy || !profileForm.name.trim()}
                  className="pixel-btn mt-4 flex w-full items-center justify-center gap-2 bg-[var(--green)] px-4 py-2.5 text-white">
                  <Plus className="h-5 w-5" /> {profileBusy ? 'Speichert …' : 'Profil erstellen & wählen'}
                </button>
                <button type="button" onClick={() => setMenuView('main')}
                  className="pixel-btn mt-2 w-full bg-[var(--panel-2)] px-4 py-2.5">Zurück</button>
              </div>
            )}
            {menuView === 'multiplayer' && (
              <div className="panel-light max-h-[78dvh] overflow-y-auto p-4 sm:p-5">
                <h2 className="font-pixel text-[0.85rem] leading-relaxed">Multiplayer</h2>
                <div className="mt-3 grid grid-cols-2 gap-2" role="group" aria-label="Multiplayer-Modus wählen">
                  <button type="button" aria-pressed={mpMode === 'koop'}
                    onClick={() => { setMpMode('koop'); setCoopError(''); beep(520, 0.05); }}
                    className={`pixel-btn min-w-0 p-3 text-left ${mpMode === 'koop' ? 'bg-[var(--gold)] outline outline-4 outline-[var(--red)]' : 'bg-[var(--panel-2)]'}`}>
                    <span className="flex items-center gap-1.5 font-black leading-tight">
                      <Users className="h-6 w-6 shrink-0 text-[var(--red)]" />
                      <span className="min-w-0 [overflow-wrap:anywhere]">Koop</span>
                    </span>
                    <span className="mt-1 block text-xs font-bold leading-tight text-stone-700 [overflow-wrap:anywhere]">
                      Zusammen in einem Imperium: gleiche Filialen, gleiches Geld, gleiche Angestellten.
                    </span>
                  </button>
                  <button type="button" aria-pressed={mpMode === 'wettkampf'}
                    onClick={() => { setMpMode('wettkampf'); setCoopError(''); beep(520, 0.05); }}
                    className={`pixel-btn min-w-0 p-3 text-left ${mpMode === 'wettkampf' ? 'bg-[var(--gold)] outline outline-4 outline-[var(--red)]' : 'bg-[var(--panel-2)]'}`}>
                    <span className="flex items-center gap-1.5 font-black leading-tight">
                      <Trophy className="h-6 w-6 shrink-0 text-[var(--red)]" />
                      <span className="min-w-0 [overflow-wrap:anywhere]">Wettkampf</span>
                    </span>
                    <span className="mt-1 block text-xs font-bold leading-tight text-stone-700 [overflow-wrap:anywhere]">
                      Jeder sein eigenes Imperium. Wer zuerst {fmt(WETTKAMPF_ZIEL)} hat, gewinnt!
                    </span>
                  </button>
                </div>
                <p className="mt-2 text-sm font-semibold [overflow-wrap:anywhere]">
                  {mpMode === 'koop'
                    ? 'Ihr spielt zusammen in demselben Imperium: gleiche Filialen, gleiches Geld, gleiche Angestellten. Freunde öffnen denselben Link, wählen ihr Profil, wählen oben Koop und treten mit dem Raum-Code bei.'
                    : `Jeder Spieler hat sein eigenes Imperium und spielt gegeneinander. Ziel: Wer zuerst ${fmt(WETTKAMPF_ZIEL)} Geld hat, gewinnt. Freunde öffnen denselben Link, wählen ihr Profil, wählen oben Wettkampf und treten mit dem Raum-Code bei – jeder startet frisch.`}
                </p>
                {activeProfile ? (
                  <p className="mt-3 flex items-center gap-2.5 border-2 border-black/60 bg-white/50 px-2.5 py-2 font-black">
                    <AvatarCanvas avatar={activeProfile.avatar} px={2} />
                    <span className="min-w-0 [overflow-wrap:anywhere]">Du spielst als {activeProfile.name}</span>
                  </p>
                ) : (
                  <button type="button" onClick={() => setMenuView('profiles')}
                    className="pixel-btn mt-3 flex w-full items-center justify-center gap-2 bg-[var(--gold)] px-4 py-2.5 text-[var(--ink)]">
                    <Users className="h-5 w-5" /> Erst Profil erstellen / wählen
                  </button>
                )}
                <h3 className="mt-4 font-black">{mpMode === 'koop' ? 'Koop-Spiel erstellen' : 'Wettkampf erstellen'}</h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <button type="button" onClick={() => setCoopStart('campaign')}
                    className={`pixel-btn flex-1 px-2.5 py-2 text-sm ${coopStart === 'campaign' ? 'bg-[var(--gold)]' : 'bg-[var(--panel-2)]'}`}>
                    Neues Imperium ab Garage
                  </button>
                  <button type="button" onClick={() => setCoopStart('sandbox')}
                    className={`pixel-btn flex-1 px-2.5 py-2 text-sm ${coopStart === 'sandbox' ? 'bg-[var(--gold)]' : 'bg-[var(--panel-2)]'}`}>
                    Leere Sandbox-Filiale
                  </button>
                </div>
                <button type="button" onClick={() => void createRoom()} disabled={coopBusy || !activeProfile}
                  className="pixel-btn mt-2 flex w-full items-center justify-center gap-2 bg-[var(--green)] px-4 py-2.5 text-white">
                  <Plus className="h-5 w-5" /> {coopBusy ? 'Einen Moment …' : `${mpMode === 'koop' ? 'Koop' : 'Wettkampf'}-Raum erstellen (bekommt Raum-Code)`}
                </button>
                <h3 className="mt-4 font-black">Mit Raum-Code beitreten ({mpMode === 'koop' ? 'Koop' : 'Wettkampf'})</h3>
                <div className="mt-2 flex gap-2">
                  <input value={joinCode} maxLength={4} placeholder="CODE" aria-label="Raum-Code"
                    onChange={(e) => setJoinCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                    className="min-w-0 flex-1 border-2 border-black/50 bg-white/70 px-2 py-2 text-center font-pixel text-[0.9rem] tracking-[0.3em]" />
                  <button type="button" onClick={() => void joinRoom()} disabled={coopBusy || !activeProfile}
                    className="pixel-btn shrink-0 bg-[var(--green)] px-4 py-2.5 text-white">Beitreten</button>
                </div>
                {coopError && <p className="mt-3 font-bold text-[var(--red-dark)] [overflow-wrap:anywhere]">{coopError}</p>}
                <p className="mt-3 text-sm font-bold text-stone-600">
                  Einzelspieler-Kampagne und Sandbox bleiben unverändert. Profile sind ohne Passwort. Wer den Link hat, kann sie sehen und benutzen.
                </p>
                <button type="button" onClick={() => setMenuView('main')}
                  className="pixel-btn mt-3 w-full bg-[var(--panel-2)] px-4 py-2.5">Zurück</button>
              </div>
            )}
            </div>
          </div>
        </div>
  );

  /* ============================== Spiel ============================== */
  return (
    <div data-safe-area-inset-root className="bg-pattern min-h-screen overflow-x-clip"
      style={{ boxSizing: 'border-box', paddingTop: 'var(--safe-area-inset-top)' }}>
      {screen === 'menu' ? menuContent : (<>
      <div className="mx-auto max-w-7xl px-3 pb-8 sm:px-5">
        <header className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
          <h1 className="font-pixel flex min-w-0 items-center gap-2 text-[clamp(0.75rem,3vw,1.1rem)] text-[var(--cream)]">
            <Pizza className="h-6 w-6 shrink-0 text-[var(--gold)]" aria-hidden />
            <span className="[overflow-wrap:anywhere]">{b.name}</span>
            {sandbox && <span className="rounded bg-[#2e6f8e] px-1.5 py-0.5 text-[0.55rem] text-white">SANDBOX</span>}
          </h1>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <button type="button" aria-label="Pause (Geschwindigkeit)" onClick={() => setSpeed(0)}
              className={`pixel-btn p-2 ${speed === 0 ? 'bg-[var(--gold)] text-[var(--ink)]' : 'bg-[var(--surface-2)] text-[var(--cream)]'}`}>
              <Pause className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Normale Geschwindigkeit" onClick={() => setSpeed(1)}
              className={`pixel-btn flex items-center gap-1 px-2 py-2 ${speed === 1 ? 'bg-[var(--gold)] text-[var(--ink)]' : 'bg-[var(--surface-2)] text-[var(--cream)]'}`}>
              <Play className="h-5 w-5" /><span className="text-sm">1×</span>
            </button>
            <button type="button" aria-label="Doppelte Geschwindigkeit" onClick={() => setSpeed(2)}
              className={`pixel-btn flex items-center gap-1 px-2 py-2 ${speed === 2 ? 'bg-[var(--gold)] text-[var(--ink)]' : 'bg-[var(--surface-2)] text-[var(--cream)]'}`}>
              <FastForward className="h-5 w-5" /><span className="text-sm">2×</span>
            </button>
            <button type="button" aria-label={sound ? 'Ton aus' : 'Ton an'}
              onClick={() => { const v = !sound; soundRef.current = v; setSoundState(v); if (v) setTimeout(() => beep(880, 0.08), 0); }}
              className="pixel-btn bg-[var(--surface-2)] p-2 text-[var(--cream)]">
              {sound ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            </button>
            <button type="button" onClick={() => setPaused(true)}
              className="pixel-btn flex items-center gap-1 bg-[var(--red)] px-3 py-2 text-sm text-white">
              <Pause className="h-5 w-5" /> Menü
            </button>
          </div>
        </header>

        {/* HUD */}
        <div className="panel mb-3 flex flex-wrap items-center gap-x-5 gap-y-2 px-3 py-2 sm:px-4">
          <span className={`flex items-center gap-1.5 text-lg font-black ${g.money < 0 ? 'text-red-400' : 'text-[var(--gold)]'}`}>
            <Coins className="h-5 w-5" /> {sandbox ? '∞ €' : fmt(g.money)}
          </span>
          <span className="flex items-center gap-1" title="Sterne dieser Filiale">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className={`h-5 w-5 ${i < Math.round(branchRating(b)) ? 'fill-[var(--gold)] text-[var(--gold)]' : 'text-stone-500'}`} />
            ))}
            <span className="ml-1 text-sm font-bold">{b.ratingCount ? branchRating(b).toFixed(1).replace('.', ',') : '–'}</span>
          </span>
          <span className="flex items-center gap-1.5 font-bold">
            <CalendarDays className="h-5 w-5 text-[var(--gold)]" /> Tag {g.day} · {clock}
            {g.dayTime >= 72 && <span className="text-sm text-orange-300">(Feierabend naht)</span>}
          </span>
          <span className="flex items-center gap-1.5 font-bold">
            <Building2 className="h-5 w-5 text-[var(--gold)]" /> {TYPES[b.type].name} · {sizeOf(b).name} · {floorName(floor)}
          </span>
          <span className="flex items-center gap-1.5 font-bold">
            <Users className="h-5 w-5 text-[var(--gold)]" /> {rt.customers.length} Gäste
          </span>
          <span className="flex items-center gap-1.5 font-bold" title="Personal in dieser Filiale und Lohn aller Filialen pro Tag">
            <Briefcase className="h-5 w-5 text-[var(--gold)]" />
            {b.staff.cook} Köche · {b.staff.waiter} Kellner · {b.staff.manager} Manager · {b.staff.security || 0} Security
            {!sandbox && <span className="text-orange-300">(Lohn {fmt(totalWages)}/Tag)</span>}
          </span>
          <span className="flex items-center gap-1.5 font-bold" title="Vorrats-Pakete in der Abstellkammer">
            <Package className="h-5 w-5 text-[var(--gold)]" />
            {b.storage > 0 ? `Vorräte ${b.supplies}/${storageCap(b)}` : 'Keine Abstellkammer'}
          </span>
          <span className="flex items-center gap-1.5 font-bold">
            <Crown className="h-5 w-5 text-[var(--gold)]" /> Imperium Stufe {empireLevel(g)}
          </span>
          {activeProfile && (
            <span className="flex items-center gap-1.5 font-bold" title="Aktives Spieler-Profil">
              <AvatarCanvas avatar={activeProfile.avatar} px={1} />
              <span className="[overflow-wrap:anywhere]">{activeProfile.name}</span>
            </span>
          )}
          {coop && (
            <span className="flex items-center gap-1.5 font-bold text-[#9ad1ff]">
              <Users className="h-5 w-5" /> {coop.mpMode === 'wettkampf' ? 'Wettkampf' : 'Koop'}-Raum {coop.code} · {Math.max(1, players.length)} online
            </span>
          )}
          <div className="h-3 min-w-24 flex-1 overflow-hidden rounded border-2 border-black bg-black/40" aria-hidden>
            <div className="h-full bg-[var(--gold)] transition-[width] duration-300"
              style={{ width: `${clamp((g.dayTime / DAY_LEN) * 100, 0, 100)}%` }} />
          </div>
        </div>

        {coop && players.length <= 1 && (
          <p className="panel mb-3 flex flex-wrap items-center gap-2 px-3 py-2 font-bold">
            <Users className="h-5 w-5 shrink-0 text-[var(--gold)]" />
            Warte auf Mitspieler … Raum-Code: <span className="font-pixel text-[var(--gold)]">{coop.code}</span>
            <span className="text-stone-300">{coop.mpMode === 'wettkampf'
              ? 'Freunde öffnen denselben Link, wählen ihr Profil, wählen oben Wettkampf und treten mit dem Code bei – jeder startet sein eigenes Imperium. Du kannst schon spielen und bauen.'
              : 'Freunde öffnen denselben Link, wählen ihr Profil und treten mit dem Code bei. Du kannst schon spielen und bauen.'}</span>
          </p>
        )}

        {rt.ingredientsOut > 0 && (
          <p className="mb-3 flex flex-wrap items-center gap-2 rounded-md border-[3px] border-black bg-[#7e2a1e] px-3 py-2 font-bold text-orange-100" role="alert">
            <TriangleAlert className="h-5 w-5 shrink-0" />
            Keine Zutaten mehr! Küche steht still – noch {Math.ceil(rt.ingredientsOut)} Sekunden.
            {b.storage > 0 ? ` Vorräte: ${b.supplies}/${storageCap(b)} Pakete.` : ' Tipp: Abstellkammer anbauen und Vorrats-Pakete lagern!'}
          </p>
        )}

        {!sandbox && g.money < totalWages + totalRent && (
          <p className="mb-3 flex items-center gap-2 rounded-md border-[3px] border-black bg-[#7e2a1e] px-3 py-2 font-bold text-orange-100">
            <TriangleAlert className="h-5 w-5 shrink-0" />
            Achtung: Heute Nacht werden {fmt(totalWages + totalRent)} Lohn + Miete fällig, du hast nur {fmt(g.money)}!
          </p>
        )}

        {/* Tutorial */}
        {tutStep < TUTORIAL.length && (
          <div className="panel-light mb-3 px-3 py-3 sm:px-4" role="region" aria-label="Tutorial">
            <div className="flex flex-wrap items-start gap-3">
              <GraduationCap className="mt-0.5 h-7 w-7 shrink-0 text-[var(--red)]" />
              <div className="min-w-0 flex-1">
                <p className="font-black [overflow-wrap:anywhere]">
                  Tutorial {tutStep + 1}/{TUTORIAL.length}: {TUTORIAL[tutStep].title}
                </p>
                <p className="text-sm font-semibold [overflow-wrap:anywhere]">{TUTORIAL[tutStep].text}</p>
                <div className="mt-2 flex gap-1" aria-hidden>
                  {TUTORIAL.map((_, i) => (
                    <span key={i} className={`pip ${i <= tutStep ? 'on' : ''}`} />
                  ))}
                </div>
              </div>
              <div className="flex shrink-0 flex-col gap-2">
                <button type="button" onClick={tutNext} disabled={!tutDoneCheck(tutStep)}
                  className="pixel-btn bg-[var(--green)] px-4 py-2 text-sm text-white">
                  {tutStep === TUTORIAL.length - 1 ? 'Fertig!' : tutDoneCheck(tutStep) ? 'Weiter' : 'Erst erledigen …'}
                </button>
                <button type="button" onClick={tutSkip}
                  className="pixel-btn bg-[var(--panel-2)] px-4 py-1.5 text-sm">
                  Überspringen
                </button>
              </div>
            </div>
          </div>
        )}

        <main className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_370px]">
          <section className="min-w-0">
            {/* Werkzeugleiste über dem Spielfeld */}
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <button type="button"
                onClick={() => {
                  b.open = !b.open;
                  setMessage(b.open ? `„${b.name}“ ist geöffnet – Gäste kommen!` : `„${b.name}“ geschlossen. Keine neuen Gäste, kein Verdienst.`);
                  beep(b.open ? 880 : 440, 0.08);
                  bump();
                }}
                className={`pixel-btn flex items-center gap-1.5 px-3 py-2 text-sm text-white ${b.open ? 'bg-[var(--green)]' : 'bg-[var(--red)]'} ${tutStep === 3 ? 'outline outline-4 outline-[var(--gold)]' : ''}`}>
                {b.open ? <DoorOpen className="h-5 w-5" /> : <DoorClosed className="h-5 w-5" />}
                {b.open ? 'Geöffnet' : 'Geschlossen – öffnen!'}
              </button>
              {sizeOf(b).floors > 1 && (
                <span className="flex items-center gap-1">
                  <button type="button" aria-label="Etage runter" disabled={floor <= 0}
                    onClick={() => setFloor(Math.max(0, floor - 1))}
                    className="pixel-btn bg-[var(--surface-2)] p-2 text-[var(--cream)]"><ChevronDown className="h-5 w-5" /></button>
                  <span className="min-w-28 text-center font-black text-[var(--cream)]">{floorName(floor)}</span>
                  <button type="button" aria-label="Etage hoch" disabled={floor >= sizeOf(b).floors - 1}
                    onClick={() => setFloor(Math.min(sizeOf(b).floors - 1, floor + 1))}
                    className="pixel-btn bg-[var(--surface-2)] p-2 text-[var(--cream)]"><ChevronUp className="h-5 w-5" /></button>
                </span>
              )}
              <span className="ml-auto flex items-center gap-1">
                <span className="panel px-2 py-1.5 text-sm font-black" title="Zoom: Q = raus, E = ran">
                  Zoom {Math.round((camRef.current.scale / 64) * 100)}%
                </span>
                <button type="button" aria-label="Rauszoomen (Taste Q)" onClick={() => zoomStep(-1)}
                  className="pixel-btn bg-[var(--surface-2)] p-2 text-[var(--cream)]"><ZoomOut className="h-5 w-5" /></button>
                <button type="button" aria-label="Reinzoomen (Taste E)" onClick={() => zoomStep(1)}
                  className="pixel-btn bg-[var(--surface-2)] p-2 text-[var(--cream)]"><ZoomIn className="h-5 w-5" /></button>
                <button type="button" onClick={() => { fitCamera(); bump(); }}
                  className="pixel-btn bg-[var(--surface-2)] px-2.5 py-2 text-sm text-[var(--cream)]">Ansicht</button>
              </span>
            </div>

            <div className="pixel-frame relative overflow-hidden bg-black">
              <canvas ref={canvasRef} width={VIEW_W} height={VIEW_H}
                className="pixel-canvas block h-auto w-full cursor-pointer touch-none bg-black"
                onPointerDown={(e) => {
                  dragRef.current = { sx: e.clientX, sy: e.clientY, camX: camRef.current.x, camY: camRef.current.y, moved: false };
                }}
                onPointerMove={(e) => {
                  hoverRef.current = tileFromEvent(e);
                  const drag = dragRef.current;
                  if (drag) {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const dx = (e.clientX - drag.sx) / rect.width * (VIEW_W / camRef.current.scale);
                    const dy = (e.clientY - drag.sy) / rect.height * (VIEW_H / camRef.current.scale);
                    if (Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) > 6) drag.moved = true;
                    if (drag.moved) {
                      camRef.current.x = drag.camX - dx;
                      camRef.current.y = drag.camY - dy;
                      clampCam();
                    }
                  }
                }}
                onPointerUp={(e) => {
                  const drag = dragRef.current;
                  dragRef.current = null;
                  if (drag && !drag.moved) {
                    const t = tileFromEvent(e);
                    onCanvasAction(t.x, t.y);
                  }
                }}
                onPointerLeave={() => { hoverRef.current = null; dragRef.current = null; }}
                onContextMenu={(e) => { e.preventDefault(); setTool({ kind: 'none' }); }}
                aria-label="Spielfeld deiner Filiale" />
              <canvas ref={minimapRef} width={136} height={88}
                className="absolute bottom-2 right-2 cursor-pointer rounded border-2 border-black bg-black/60"
                aria-label="Minimap"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const s = sizeOf(b);
                  camRef.current.x = ((e.clientX - rect.left) / rect.width) * s.cols - VIEW_W / camRef.current.scale / 2;
                  camRef.current.y = ((e.clientY - rect.top) / rect.height) * s.rows - VIEW_H / camRef.current.scale / 2;
                  clampCam(); bump();
                }} />
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-bold text-[var(--cream)]">
              <span>Bestellungen wartend: {queueCount}</span>
              <span>In Zubereitung: {cookingCount}</span>
              <span>Attraktivität: {attractiveness(b)}</span>
              {(countObj(b, 'table') === 0 || countObj(b, 'device') === 0) && (
                <span className="text-orange-300">Noch leer: erst Tisch + {TYPES[b.type].deviceName} bauen, dann kommen Gäste.</span>
              )}
              <span>Heute verdient: {fmt(g.dayIncome)}</span>
              <span className="text-stone-400">Q/E = zoomen · WASD = Kamera bewegen</span>
            </div>
            <p aria-live="polite" className="panel mt-2 px-3 py-2 font-bold [overflow-wrap:anywhere]">{message}</p>

            {/* Bau-Shop */}
            <h2 className="font-pixel mt-5 flex items-center gap-2 text-[0.8rem] text-[var(--cream)]">
              <Hammer className="h-5 w-5 text-[var(--gold)]" /> Bau-Shop &amp; Deko
            </h2>
            <p className="mt-1 text-sm font-semibold text-stone-300">
              {tool.kind === 'build'
                ? `Platziere: ${tool.item === 'device' ? TYPES[b.type].deviceName : tool.item === 'sign' ? `Schild „${signLabel(tool.sign, g.signDesigns)}“` : itemOf(tool.item).name} auf ${floorName(floor)} – klicke auf ein freies Feld. Rot = geht dort nicht. Esc oder Rechtsklick bricht ab.`
                : tool.kind === 'sell'
                  ? 'Verkaufen: Klicke auf ein Objekt, du bekommst die Hälfte zurück.'
                  : 'Objekt wählen, dann auf ein Feld im Raum klicken.'}
            </p>
            <div className={`mt-2 grid max-h-96 grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3 xl:grid-cols-4 ${tutStep === 1 || tutStep === 2 || tutStep === 6 ? 'rounded-md outline outline-4 outline-[var(--gold)]' : ''}`}>
              {shopItems.map((item) => {
                const Icon = item.icon;
                const selected = tool.kind === 'build' && tool.item === item.type;
                return (
                  <button key={item.type} type="button"
                    onClick={() => { setTool(selected ? { kind: 'none' } : { kind: 'build', item: item.type }); beep(520, 0.05); }}
                    className={`shop-btn p-2.5 ${selected ? 'selected' : ''} ${!canAfford(item.cost) ? 'opacity-60' : ''}`}>
                    <span className="flex items-center gap-1.5 font-black leading-tight">
                      <Icon className="h-5 w-5 shrink-0 text-[var(--red)]" />
                      <span className="min-w-0 [overflow-wrap:anywhere]">{item.name}</span>
                    </span>
                    <span className="mt-0.5 block text-xs font-bold text-stone-600">{item.effect}</span>
                    <span className="mt-1 flex items-center gap-1 font-black text-[var(--red-dark)]">
                      <Coins className="h-4 w-4" /> {sandbox ? 'gratis' : fmt(item.cost)}
                      <span className="ml-auto text-xs font-bold text-stone-500">×{countObj(b, item.type)}</span>
                    </span>
                  </button>
                );
              })}
              <button type="button"
                onClick={() => { setTool(tool.kind === 'sell' ? { kind: 'none' } : { kind: 'sell' }); beep(520, 0.05); }}
                className={`shop-btn p-2.5 ${tool.kind === 'sell' ? 'selected' : ''}`}>
                <span className="flex items-center gap-1.5 font-black leading-tight">
                  <Trash2 className="h-5 w-5 shrink-0 text-[var(--red)]" /> Verkaufen
                </span>
                <span className="mt-0.5 block text-xs font-bold text-stone-600">Objekt anklicken, halber Preis zurück</span>
                <span className="mt-1 block font-black text-[var(--red-dark)]">Abriss-Modus</span>
              </button>
            </div>

            {/* Schilder zum Abtrennen */}
            <h2 className="font-pixel mt-5 flex items-center gap-2 text-[0.8rem] text-[var(--cream)]">
              <Signpost className="h-5 w-5 text-[var(--gold)]" /> Schilder zum Abtrennen
            </h2>
            <p className="mt-1 text-sm font-semibold text-stone-300">
              Stand-Schilder trennen Küche, Personalbereich, VIP, WC oder Ausgang ab. Gäste laufen nicht hindurch –
              aber Vorsicht: Tür, Küche und Tische dürfen nicht komplett eingesperrt werden.
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
              {SIGN_VARIANTS.map((v) => {
                const selected = tool.kind === 'build' && tool.item === 'sign' && tool.sign === v.id;
                return (
                  <button key={v.id} type="button"
                    onClick={() => { setTool(selected ? { kind: 'none' } : { kind: 'build', item: 'sign', sign: v.id }); beep(520, 0.05); }}
                    className={`shop-btn p-2.5 ${selected ? 'selected' : ''} ${!canAfford(v.cost) ? 'opacity-60' : ''}`}>
                    <span className="block border-2 border-black px-1 py-1 text-center font-black leading-tight"
                      style={{ background: v.bg, color: v.fg }}>
                      {v.lines.join(' ')}
                    </span>
                    <span className="mt-1 flex items-center gap-1 font-black text-[var(--red-dark)]">
                      <Coins className="h-4 w-4" /> {sandbox ? 'gratis' : fmt(v.cost)}
                      <span className="ml-auto text-xs font-bold text-stone-500">
                        ×{b.objects.filter((o) => o.type === 'sign' && o.sign === v.id).length}
                      </span>
                    </span>
                  </button>
                );
              })}
              <button type="button"
                onClick={() => setEditor({
                  pixels: Array.from({ length: 16 }, () => '.'.repeat(32)),
                  name: `Mein Schild ${g.signDesigns.length + 1}`, color: 'R', editId: null,
                })}
                className="shop-btn p-2.5">
                <span className="flex items-center gap-1.5 font-black leading-tight">
                  <Sparkles className="h-5 w-5 shrink-0 text-[var(--red)]" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">Leeres Schild bemalen</span>
                </span>
                <span className="mt-0.5 block text-xs font-bold text-stone-600">Eigenes Design zeichnen (32×16 Pixel)</span>
                <span className="mt-1 flex items-center gap-1 font-black text-[var(--red-dark)]">
                  <Coins className="h-4 w-4" /> {sandbox ? 'gratis' : fmt(35)} pro Schild
                </span>
              </button>
              {g.signDesigns.map((d) => {
                const selected = tool.kind === 'build' && tool.item === 'sign' && tool.sign === d.id;
                return (
                  <div key={d.id} className={`shop-btn p-2.5 ${selected ? 'selected' : ''}`}>
                    <button type="button" className="block w-full text-left"
                      onClick={() => { setTool(selected ? { kind: 'none' } : { kind: 'build', item: 'sign', sign: d.id }); beep(520, 0.05); }}>
                      <span className="block font-black leading-tight [overflow-wrap:anywhere]">{d.name}</span>
                      <span className="mt-0.5 block text-xs font-bold text-stone-600">
                        Eigenes Design · ×{b.objects.filter((o) => o.type === 'sign' && o.sign === d.id).length} hier
                      </span>
                      <span className="mt-1 flex items-center gap-1 font-black text-[var(--red-dark)]">
                        <Coins className="h-4 w-4" /> {sandbox ? 'gratis' : fmt(35)}
                      </span>
                    </button>
                    <button type="button"
                      onClick={() => setEditor({ pixels: [...d.pixels], name: d.name, color: 'R', editId: d.id })}
                      className="pixel-btn mt-1.5 bg-[var(--panel-2)] px-2 py-1 text-xs">
                      Design bearbeiten
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Anbauten & Vorräte */}
            <h2 className="font-pixel mt-5 flex items-center gap-2 text-[0.8rem] text-[var(--cream)]">
              <Building2 className="h-5 w-5 text-[var(--gold)]" /> Anbauten &amp; Vorräte
            </h2>
            <p className="mt-1 text-sm font-semibold text-stone-300">
              Büro links, Abstellkammer rechts ans Gebäude (mit Q rauszoomen oder WASD schwenken, um sie zu sehen).
              {b.storage > 0
                ? ` Abstellkammer: ${b.supplies}/${storageCap(b)} Pakete.`
                : ' Ohne Abstellkammer keine Vorrats-Pakete!'}
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
              <button type="button" onClick={() => buyAnnex('office')}
                className={`shop-btn p-2.5 ${b.office ? 'opacity-70' : ''}`}>
                <span className="flex items-center gap-1.5 font-black leading-tight">
                  <Briefcase className="h-5 w-5 shrink-0 text-[var(--red)]" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">Büro anbauen</span>
                </span>
                <span className="mt-0.5 block text-xs font-bold text-stone-600">
                  {b.office ? 'Schon angebaut ✓ Manager arbeitet dort.' : 'Pflicht für jeden Manager. Schreibtisch, Computer, Aktenschrank.'}
                </span>
                <span className="mt-1 flex items-center gap-1 font-black text-[var(--red-dark)]">
                  <Coins className="h-4 w-4" /> {b.office ? 'fertig' : sandbox ? 'gratis' : fmt(400)}
                </span>
              </button>
              <button type="button" onClick={() => buyAnnex('storage')}
                className={`shop-btn p-2.5 ${b.storage >= 3 ? 'opacity-70' : ''}`}>
                <span className="flex items-center gap-1.5 font-black leading-tight">
                  <Package className="h-5 w-5 shrink-0 text-[var(--red)]" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">
                    {b.storage === 0 ? 'Abstellkammer anbauen' : 'Abstellkammer ausbauen'}
                  </span>
                </span>
                <span className="mt-0.5 block text-xs font-bold text-stone-600">
                  {b.storage === 0 ? 'Lagert Vorrats-Pakete (10 Plätze).'
                    : b.storage >= 3 ? `Maximal ausgebaut: ${b.supplies}/35 Pakete.`
                    : `Jetzt ${b.supplies}/${storageCap(b)} Pakete, Ausbau auf ${[0, 10, 20, 35][b.storage + 1]} Plätze.`}
                </span>
                <span className="mt-1 flex items-center gap-1 font-black text-[var(--red-dark)]">
                  <Coins className="h-4 w-4" /> {b.storage >= 3 ? 'fertig' : sandbox ? 'gratis' : fmt([300, 250, 400][b.storage])}
                </span>
              </button>
              {[
                { count: 1, cost: 40, label: 'Kleines Zutaten-Paket' },
                { count: 3, cost: 100, label: 'Mittleres Zutaten-Paket' },
                { count: 6, cost: 180, label: 'Großes Zutaten-Paket' },
              ].map((p) => (
                <button key={p.label} type="button" onClick={() => buySupplies(p.count, p.cost, p.label)}
                  className={`shop-btn p-2.5 ${b.storage === 0 ? 'opacity-60' : ''}`}>
                  <span className="flex items-center gap-1.5 font-black leading-tight">
                    <Package className="h-5 w-5 shrink-0 text-[var(--red)]" />
                    <span className="min-w-0 [overflow-wrap:anywhere]">{p.label}</span>
                  </span>
                  <span className="mt-0.5 block text-xs font-bold text-stone-600">
                    {p.count} Paket{p.count > 1 ? 'e' : ''} in die Abstellkammer
                    {b.storage === 0 ? ' (erst Kammer anbauen!)' : ` (${b.supplies}/${storageCap(b)})`}
                  </span>
                  <span className="mt-1 flex items-center gap-1 font-black text-[var(--red-dark)]">
                    <Coins className="h-4 w-4" /> {sandbox ? 'gratis' : fmt(p.cost)}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Seitenpanel */}
          <aside className="min-w-0">
            <div className="flex flex-wrap gap-1" role="tablist" aria-label="Verwaltung">
              {([
                { id: 'branches', label: 'Filialen', icon: Building2 },
                { id: 'staff', label: 'Personal', icon: Users },
                { id: 'menu', label: 'Menü', icon: UtensilsCrossed },
                { id: 'quests', label: 'Ziele', icon: Target },
                { id: 'finance', label: 'Finanzen', icon: Wallet },
                ...(coop ? [{ id: 'koop' as const, label: `${coop.mpMode === 'wettkampf' ? 'Wettkampf' : 'Koop'} (${Math.max(1, players.length)})`, icon: coop.mpMode === 'wettkampf' ? Trophy : MessageCircle }] : []),
              ] as const).map((t) => {
                const Icon = t.icon;
                const claimable = t.id === 'quests' && QUESTS.some((q) => q.value(g) >= q.target && !g.claimed.includes(q.id));
                return (
                  <button key={t.id} type="button" role="tab" aria-selected={tab === t.id}
                    onClick={() => { setTab(t.id); beep(520, 0.05); }}
                    className={`tab-btn relative flex items-center gap-1.5 px-2.5 py-2 text-sm ${tab === t.id ? 'active' : ''} ${t.id === 'staff' && tutStep === 5 ? 'outline outline-4 outline-[var(--gold)]' : ''}`}>
                    <Icon className="h-4 w-4" /> {t.label}
                    {claimable && <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-black bg-[var(--red)]" aria-label="Belohnung abholbereit" />}
                  </button>
                );
              })}
            </div>
            <div className="panel-light rounded-tl-none p-3 sm:p-4">
              {tab === 'branches' && (
                <div>
                  <p className="flex items-center gap-1.5 text-sm font-black">
                    <Crown className="h-4 w-4 text-[var(--red)]" />
                    Imperium Stufe {empireLevel(g)} · Gesamtverdienst {fmt(g.totalEarned)}
                  </p>
                  {nextUnlock && !sandbox ? (
                    <p className="mt-1 text-sm font-bold text-stone-700">
                      Nächste Freischaltung: <strong>{nextUnlock.label}</strong> ab {fmt(nextUnlock.need)} Gesamtverdienst
                      (noch {fmt(Math.max(0, nextUnlock.need - g.totalEarned))}).
                    </p>
                  ) : (
                    <p className="mt-1 text-sm font-bold text-stone-700">Alles freigeschaltet – du bist ein echter Imperiums-Boss!</p>
                  )}
                  <ul className="mt-3 max-h-[28rem] space-y-2 overflow-y-auto pr-1">
                    {g.branches.map((br) => {
                      const Icon = TYPES[br.type].icon;
                      const isActive = br.id === g.activeId;
                      return (
                        <li key={br.id} className={`rounded border-2 px-2.5 py-2 ${isActive ? 'border-[var(--red)] bg-[#ffd968]/60' : 'border-black/60 bg-white/50'}`}>
                          <div className="flex items-start gap-2">
                            <Icon className="mt-1 h-6 w-6 shrink-0 text-[var(--red)]" />
                            <span className="min-w-0 flex-1">
                              <input value={br.name} aria-label="Filialname"
                                onChange={(e) => { br.name = e.target.value.slice(0, 40); bump(); }}
                                className="w-full min-w-0 rounded border-2 border-black/40 bg-white/70 px-1.5 py-0.5 font-black" />
                              <span className="mt-0.5 block text-xs font-bold text-stone-600 [overflow-wrap:anywhere]">
                                {TYPES[br.type].name} · {sizeOf(br).name} · {sizeOf(br).floors} Etage{sizeOf(br).floors > 1 ? 'n' : ''} ·{' '}
                                {br.ratingCount ? `${branchRating(br).toFixed(1).replace('.', ',')} Sterne` : 'keine Sterne'} · Attraktivität {attractiveness(br)}
                              </span>
                              <span className="block text-xs font-bold text-stone-600">
                                Personal: {br.staff.cook} Koch, {br.staff.waiter} Kellner, {br.staff.manager} Manager, {br.staff.security || 0} Security · Einnahmen {fmt(br.earned)}
                              </span>
                              <span className="block text-xs font-bold text-stone-600">
                                {br.office ? 'Büro ✓' : 'Kein Büro'} · {br.storage > 0 ? `Abstellkammer: ${br.supplies}/${storageCap(br)} Pakete` : 'Keine Abstellkammer'}
                              </span>
                              <span className={`block text-xs font-black ${br.id !== g.activeId && br.open && br.staff.manager === 0 ? 'text-[var(--red-dark)]' : 'text-[var(--green)]'}`}>
                                {branchStatus(br)}
                              </span>
                            </span>
                          </div>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {!isActive && (
                              <button type="button" onClick={() => switchBranch(br.id)}
                                className="pixel-btn flex items-center gap-1 bg-[var(--green)] px-2.5 py-1.5 text-sm text-white">
                                <MapPin className="h-4 w-4" /> Hierhin wechseln
                              </button>
                            )}
                            {br.size < 4 && (
                              <button type="button" onClick={() => upgradeBranch(br)}
                                className="pixel-btn flex items-center gap-1 bg-[var(--gold)] px-2.5 py-1.5 text-sm text-[var(--ink)]">
                                <TrendingUp className="h-4 w-4" />
                                Ausbau: {SIZES[br.size + 1].name}
                                {sizeUnlocked(g, br.size + 1)
                                  ? ` (${sandbox ? 'gratis' : fmt(SIZES[br.size + 1].cost - SIZES[br.size].cost)})`
                                  : ` (ab ${fmt(SIZES[br.size + 1].unlock)})`}
                              </button>
                            )}
                            <button type="button"
                              onClick={() => { br.open = !br.open; setMessage(`„${br.name}“ ist jetzt ${br.open ? 'geöffnet' : 'geschlossen'}.`); bump(); }}
                              className="pixel-btn bg-[var(--panel-2)] px-2.5 py-1.5 text-sm">
                              {br.open ? 'Schließen' : 'Öffnen'}
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <h3 className="mt-4 font-black">Neue Filiale kaufen</h3>
                  <p className="text-xs font-bold text-stone-600">Typ und Größe wählen. Ohne Manager verdient sie nur, wenn du selbst dort bist!</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {TYPE_KEYS.map((t) => {
                      const Icon = TYPES[t].icon;
                      const unlocked = typeUnlocked(g, t);
                      return (
                        <button key={t} type="button" onClick={() => setBuyType(t)}
                          className={`pixel-btn flex items-center gap-1 px-2 py-1.5 text-sm ${buyType === t ? 'bg-[var(--gold)]' : 'bg-[var(--panel-2)]'} ${unlocked ? '' : 'opacity-60'}`}>
                          <Icon className="h-4 w-4" /> {TYPES[t].name}
                          {!unlocked && <span className="text-xs">ab {fmt(TYPES[t].unlock)}</span>}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {SIZES.map((sz, i) => {
                      if (i === 0) return null;
                      const unlocked = sizeUnlocked(g, i);
                      return (
                        <button key={sz.name} type="button" onClick={() => setBuySize(i)}
                          className={`pixel-btn px-2 py-1.5 text-sm ${buySize === i ? 'bg-[var(--gold)]' : 'bg-[var(--panel-2)]'} ${unlocked ? '' : 'opacity-60'}`}>
                          {sz.name}{sz.floors > 1 ? ` (${sz.floors} Etagen)` : ''}
                          {!unlocked && <span className="text-xs"> ab {fmt(sz.unlock)}</span>}
                        </button>
                      );
                    })}
                  </div>
                  <button type="button" onClick={buyBranch}
                    className="pixel-btn mt-3 flex w-full items-center justify-center gap-2 bg-[var(--green)] px-4 py-2.5 text-white">
                    <Building2 className="h-5 w-5" />
                    {TYPES[buyType].name} kaufen ({sandbox ? 'gratis' : fmt(300 + SIZES[buySize].cost + TYPES[buyType].premium)})
                  </button>
                </div>
              )}

              {tab === 'staff' && (
                <div>
                  <p className="text-sm font-bold text-stone-700">
                    Personal für „{b.name}“. Lohn wird jede Nacht für alle Filialen abgezogen.
                    {b.staff.cook === 0 && ' Ohne Koch kochst du selbst (sehr langsam).'}
                    {b.staff.waiter === 0 && ' Ohne Kellner bedienst du selbst (sehr langsam).'}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {([
                      { role: 'cook' as Role, name: 'Koch', icon: ChefHat, desc: `Kocht am ${TYPES[b.type].deviceName}. Mehr Köche = mehr Gerichte parallel.` },
                      { role: 'waiter' as Role, name: 'Kellner', icon: Users, desc: 'Holt Gäste an der Tür ab, nimmt Bestellungen auf, serviert und kassiert.' },
                      { role: 'manager' as Role, name: 'Manager', icon: Briefcase, desc: b.office ? 'Arbeitet im Büro und leitet diese Filiale mit ca. 60 % Effizienz, wenn du woanders bist. Ohne Manager: 0 €!' : 'Braucht ein Büro! Erst Büro anbauen (unter dem Bau-Shop). Leitet die Filiale, wenn du woanders bist.' },
                      { role: 'security' as Role, name: 'Security', icon: Shield, desc: 'Patrouilliert an der Eingangstür und verscheucht den Vielfraß, bevor er alle Zutaten aufisst.' },
                    ]).map((r) => {
                      const Icon = r.icon;
                      return (
                        <li key={r.role} className="rounded border-2 border-black/60 bg-white/50 px-2.5 py-2">
                          <div className="flex items-start gap-2">
                            <Icon className="mt-0.5 h-6 w-6 shrink-0 text-[var(--red)]" />
                            <span className="min-w-0 flex-1">
                              <span className="block font-black">{r.name} × {b.staff[r.role]}</span>
                              <span className="block text-xs font-bold text-stone-600 [overflow-wrap:anywhere]">{r.desc}</span>
                              <span className="block text-xs font-black text-[var(--red-dark)]">
                                Lohn {sandbox ? '0 € (Sandbox)' : `${fmt(WAGES[r.role])}/Tag`} · Einstellung {sandbox ? 'gratis' : fmt(HIRE_FEE[r.role])}
                              </span>
                            </span>
                          </div>
                          <div className="mt-2 flex gap-1.5">
                            <button type="button" onClick={() => hire(r.role)}
                              className="pixel-btn flex flex-1 items-center justify-center gap-1 bg-[var(--green)] px-2 py-1.5 text-sm text-white">
                              <Plus className="h-4 w-4" /> Anstellen
                            </button>
                            <button type="button" onClick={() => fire(r.role)} disabled={b.staff[r.role] <= 0}
                              className="pixel-btn flex flex-1 items-center justify-center gap-1 bg-[var(--panel-2)] px-2 py-1.5 text-sm">
                              <Minus className="h-4 w-4" /> Entlassen
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                  <p className="mt-3 font-black">
                    Lohn gesamt (alle Filialen): {sandbox ? '0 €' : `${fmt(totalWages)}/Tag`}
                  </p>
                </div>
              )}

              {tab === 'menu' && (
                <div>
                  <p className="text-sm font-bold text-stone-700">
                    Speisekarte der {TYPES[b.type].name} „{b.name}“. Höhere Preise = mehr Gewinn, aber weniger Gäste.
                  </p>
                  <ul className="mt-3 space-y-2">
                    {TYPES[b.type].dishes.map((d) => (
                      <li key={d.name} className="flex items-center gap-2 rounded border-2 border-black/60 bg-white/50 px-2.5 py-2">
                        <span className="h-6 w-6 shrink-0 rounded-full border-2 border-black/50" style={{ background: d.color }} aria-hidden />
                        <span className="min-w-0 flex-1">
                          <span className="block font-black leading-tight">{d.name}</span>
                          <span className="block text-xs font-bold text-stone-600 [overflow-wrap:anywhere]">{d.desc}</span>
                        </span>
                        <button type="button" aria-label={`${d.name} günstiger`}
                          onClick={() => { b.prices[d.name] = clamp((b.prices[d.name] ?? d.price) - 1, 2, 40); beep(440, 0.05); bump(); }}
                          className="pixel-btn shrink-0 bg-[var(--panel-2)] p-1.5"><Minus className="h-4 w-4" /></button>
                        <span className="w-14 shrink-0 text-center font-black">{fmt(b.prices[d.name] ?? d.price)}</span>
                        <button type="button" aria-label={`${d.name} teurer`}
                          onClick={() => { b.prices[d.name] = clamp((b.prices[d.name] ?? d.price) + 1, 2, 40); beep(660, 0.05); bump(); }}
                          className="pixel-btn shrink-0 bg-[var(--panel-2)] p-1.5"><Plus className="h-4 w-4" /></button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {tab === 'quests' && (
                <ul className="space-y-2">
                  {QUESTS.map((q) => {
                    const claimed = g.claimed.includes(q.id);
                    const done = q.value(g) >= q.target;
                    const frac = clamp(q.value(g) / q.target, 0, 1);
                    return (
                      <li key={q.id} className={`rounded border-2 border-black/60 px-2.5 py-2 ${claimed ? 'bg-stone-300/70 opacity-70' : 'bg-white/50'}`}>
                        <div className="flex items-start gap-2">
                          <Target className={`mt-0.5 h-5 w-5 shrink-0 ${done ? 'text-[var(--green)]' : 'text-[var(--red)]'}`} />
                          <span className="min-w-0 flex-1">
                            <span className="block font-black leading-tight [overflow-wrap:anywhere]">{q.label}</span>
                            <span className="block text-xs font-bold text-stone-600">{q.format(g)} · Belohnung {fmt(q.reward)}</span>
                            <span className="mt-1.5 block h-3 overflow-hidden rounded border-2 border-black bg-black/20">
                              <span className="block h-full bg-[var(--green)]" style={{ width: `${frac * 100}%` }} />
                            </span>
                          </span>
                          {claimed ? (
                            <span className="flex shrink-0 items-center gap-1 font-black text-stone-600"><Check className="h-4 w-4" /> Fertig</span>
                          ) : (
                            <button type="button" onClick={() => claimQuest(q)} disabled={!done}
                              className="pixel-btn shrink-0 bg-[var(--gold)] px-2.5 py-1.5 text-sm text-[var(--ink)]">
                              +{fmt(q.reward)}
                            </button>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}

              {tab === 'finance' && (
                <div className="space-y-2 font-bold">
                  <p className="flex items-center gap-2 font-black"><Wallet className="h-5 w-5 text-[var(--red)]" /> Finanzen</p>
                  <p>Kontostand: {sandbox ? '∞ € (Sandbox)' : fmt(g.money)}</p>
                  <p>Einnahmen heute: {fmt(g.dayIncome)}</p>
                  <p>Lohn heute Nacht: {sandbox ? '0 €' : fmt(totalWages)} · Miete: {sandbox ? '0 €' : fmt(totalRent)}</p>
                  <p className={g.dayIncome - totalWages - totalRent >= 0 ? 'text-[var(--green)]' : 'text-[var(--red-dark)]'}>
                    Gewinn heute bisher: {fmt(g.dayIncome - (sandbox ? 0 : totalWages + totalRent))}
                  </p>
                  <p className="rounded border-2 border-black/50 bg-white/50 px-2.5 py-2 text-sm [overflow-wrap:anywhere]">
                    Letzter Tag: {g.lastFinance}
                  </p>
                  <ul className="space-y-1.5">
                    {g.branches.map((br) => (
                      <li key={br.id} className="rounded border-2 border-black/50 bg-white/50 px-2.5 py-1.5 text-sm">
                        <span className="font-black [overflow-wrap:anywhere]">{br.name}</span>
                        <span className="block text-xs font-bold text-stone-600">
                          Einnahmen {fmt(br.earned)} · Lohn {fmt(wagesOf(br))}/Tag · Miete {fmt(rentOf(br))}/Tag
                        </span>
                        <span className="block text-xs font-black">{branchStatus(br)}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-stone-700">
                    Bilanz gesamt: {g.customersServed} Gäste glücklich, {g.lost} gegangen, {g.served} Gerichte serviert, {fmt(g.totalEarned)} verdient.
                  </p>
                </div>
              )}

              {tab === 'koop' && coop && (
                <div>
                  <p className="flex flex-wrap items-center gap-1.5 text-sm font-black">
                    {coop.mpMode === 'wettkampf'
                      ? <Trophy className="h-4 w-4 text-[var(--red)]" />
                      : <Users className="h-4 w-4 text-[var(--red)]" />}
                    {coop.mpMode === 'wettkampf' ? 'Wettkampf' : 'Koop'}-Raum <span className="font-pixel text-[0.8rem] text-[var(--red-dark)]">{coop.code}</span>
                    · {coop.mpMode === 'wettkampf' ? `eigenes Imperium, Ziel ${fmt(WETTKAMPF_ZIEL)}` : 'gemeinsames Imperium'}
                  </p>
                  {coop.mpMode === 'wettkampf' && (
                    <>
                      {wettkampfWinner ? (
                        <p className="mt-2 flex flex-wrap items-center gap-2 border-2 border-black bg-[#ffd968] px-2.5 py-2 font-black [overflow-wrap:anywhere]" role="status">
                          <Trophy className="h-6 w-6 shrink-0 text-[var(--red)]" />
                          {wettkampfWinner.sessionId === sessionRef.current
                            ? `Du hast gewonnen! ${fmt(WETTKAMPF_ZIEL)} erreicht!`
                            : `${wettkampfWinner.name} hat gewonnen – ${fmt(WETTKAMPF_ZIEL)} erreicht!`}
                        </p>
                      ) : (
                        <p className="mt-2 text-sm font-bold text-stone-700 [overflow-wrap:anywhere]">
                          Rangliste: sortiert nach Geld, dann servierten Gerichten.
                          {sandbox && ' Sandbox: Geld ist unendlich, die servierten Gerichte entscheiden.'}
                        </p>
                      )}
                      <ol className="mt-2 space-y-1.5">
                        {wettkampfPlayers.map((p, i) => {
                          const isSelf = p.sessionId === sessionRef.current;
                          return (
                            <li key={`${p.sessionId ?? p.profileId}-${i}`}
                              className={`border-2 px-2.5 py-1.5 ${isSelf ? 'border-[var(--red)] bg-[#ffd968]/60' : 'border-black/60 bg-white/50'}`}>
                              <div className="flex items-center gap-2">
                                <span className="flex w-8 shrink-0 items-center justify-center font-black">
                                  {i === 0 ? <Crown className="h-5 w-5 text-[var(--gold)]" /> : `${i + 1}.`}
                                </span>
                                <AvatarCanvas avatar={p.avatar} px={1} />
                                <span className="min-w-0 flex-1">
                                  <span className="block font-black leading-tight [overflow-wrap:anywhere]" style={{ color: p.color }}>
                                    {p.name}{isSelf && ' (du)'}
                                  </span>
                                  <span className="block text-xs font-bold text-stone-600 [overflow-wrap:anywhere]">
                                    {p.gameMode === 'sandbox' ? '∞ €' : fmt(p.money ?? 0)} · Tag {p.day ?? 1} · {p.served ?? 0} Gerichte · {p.branchCount ?? 1} Filiale{(p.branchCount ?? 1) === 1 ? '' : 'n'}
                                  </span>
                                </span>
                                <span className="h-3 w-3 shrink-0 border-2 border-black bg-[#4cc450]" aria-label="online" />
                              </div>
                              {p.gameMode !== 'sandbox' && (
                                <span className="mt-1.5 block h-3 overflow-hidden border-2 border-black bg-black/20" aria-hidden>
                                  <span className="block h-full bg-[var(--green)]"
                                    style={{ width: `${clamp(((p.money ?? 0) / WETTKAMPF_ZIEL) * 100, 0, 100)}%` }} />
                                </span>
                              )}
                            </li>
                          );
                        })}
                      </ol>
                      {players.length <= 1 && (
                        <p className="mt-2 text-sm font-bold text-stone-700 [overflow-wrap:anywhere]">
                          Warte auf Mitspieler … Raum-Code: {coop.code}. Freunde wählen oben Wettkampf und treten mit dem Code bei.
                        </p>
                      )}
                    </>
                  )}
                  <ul className="mt-2 space-y-1.5">
                    {coop.mpMode === 'koop' && players.length === 0 && (
                      <li className="border-2 border-black/60 bg-white/50 px-2.5 py-2 text-sm font-bold">
                        Warte auf Mitspieler … Raum-Code: {coop.code}
                      </li>
                    )}
                    {coop.mpMode === 'koop' && players.map((p, i) => (
                      <li key={`${p.profileId}-${i}`} className="flex items-center gap-2 border-2 border-black/60 bg-white/50 px-2.5 py-1.5">
                        <AvatarCanvas avatar={p.avatar} px={1} />
                        <span className="min-w-0 flex-1">
                          <span className="block font-black leading-tight [overflow-wrap:anywhere]" style={{ color: p.color }}>{p.name}</span>
                          <span className="block text-xs font-bold text-stone-600 [overflow-wrap:anywhere]">
                            in „{p.branchName}“{p.floor > 0 ? `, ${p.floor}. Obergeschoss` : ''}
                          </span>
                        </span>
                        <span className="h-3 w-3 shrink-0 border-2 border-black bg-[#4cc450]" aria-label="online" />
                      </li>
                    ))}
                  </ul>
                  <h3 className="mt-4 flex items-center gap-1.5 font-black">
                    <MessageCircle className="h-5 w-5 text-[var(--red)]" /> Chat
                  </h3>
                  <div className="mt-2 max-h-56 space-y-1.5 overflow-y-auto border-2 border-black/60 bg-[#2a1710] p-2">
                    {chat.length === 0 && <p className="text-sm font-bold text-stone-400">Noch keine Nachrichten. Sag Hallo!</p>}
                    {chat.map((m) => (
                      <p key={m.id} className="text-sm font-bold text-[var(--cream)] [overflow-wrap:anywhere]">
                        <span style={{ color: m.color }}>{m.name}: </span>
                        {m.emote === 'wave' && <Hand className="inline h-5 w-5 align-[-4px]" />}
                        {m.emote === 'heart' && <Heart className="inline h-5 w-5 align-[-4px]" />}
                        {m.emote === 'thumb' && <ThumbsUp className="inline h-5 w-5 align-[-4px]" />}
                        {m.text}
                      </p>
                    ))}
                  </div>
                  <div className="mt-2 flex gap-1.5">
                    <input value={chatInput} maxLength={140} placeholder="Nachricht schreiben …" aria-label="Chat-Nachricht"
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') void sendChat(chatInput); }}
                      className="min-w-0 flex-1 border-2 border-black/50 bg-white/70 px-2 py-1.5 font-bold" />
                    <button type="button" onClick={() => void sendChat(chatInput)}
                      className="pixel-btn shrink-0 bg-[var(--green)] px-3 py-1.5 text-sm text-white">Senden</button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <button type="button" onClick={() => void sendChat(' winkt!', 'wave')}
                      className="pixel-btn flex items-center gap-1 bg-[var(--panel-2)] px-2.5 py-1.5 text-sm">
                      <Hand className="h-5 w-5" /> Winken
                    </button>
                    <button type="button" onClick={() => void sendChat('', 'heart')}
                      className="pixel-btn flex items-center gap-1 bg-[var(--panel-2)] px-2.5 py-1.5 text-sm">
                      <Heart className="h-5 w-5" /> Herz
                    </button>
                    <button type="button" onClick={() => void sendChat('', 'thumb')}
                      className="pixel-btn flex items-center gap-1 bg-[var(--panel-2)] px-2.5 py-1.5 text-sm">
                      <ThumbsUp className="h-5 w-5" /> Daumen hoch
                    </button>
                  </div>
                  <p className="mt-3 text-xs font-bold text-stone-600 [overflow-wrap:anywhere]">
                    {coop.mpMode === 'wettkampf'
                      ? 'Jeder spielt sein eigenes Imperium – nur Rangliste, Anwesenheit und Chat werden alle paar Sekunden abgeglichen. Speichern speichert dein eigenes Spiel für dein Profil.'
                      : 'Bauen, Anstellen und Kaufen wird alle paar Sekunden abgeglichen. Farbige Namens-Fahnen in der Filiale zeigen, wo Mitspieler gerade gucken.'}
                  </p>
                  <button type="button"
                    onClick={() => { leaveCoop(); setPaused(false); setMenuView('main'); setScreen('menu'); void loadSaves(); }}
                    className="pixel-btn mt-3 w-full bg-[#7e5a4a] px-4 py-2.5 text-white">
                    {coop.mpMode === 'wettkampf' ? 'Wettkampf-Raum verlassen' : 'Koop-Raum verlassen'}
                  </button>
                </div>
              )}
            </div>

            <div className="panel mt-4 p-3 sm:p-4">
              <h2 className="font-pixel text-[0.75rem] [overflow-wrap:anywhere]">{coop
                ? coop.mpMode === 'wettkampf'
                  ? `Wettkampf-Raum ${coop.code} · eigenes Spiel`
                  : `Koop-Raum ${coop.code}`
                : `Spielstand (${sandbox ? 'Sandbox' : 'Kampagne'})`}</h2>
              {coop?.mpMode === 'wettkampf' && (
                <p className="mt-2 text-sm font-bold text-stone-300 [overflow-wrap:anywhere]">
                  Speichern speichert dein eigenes Wettkampf-Spiel für dein Profil – der Raum wird nicht überschrieben.
                </p>
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" onClick={() => void saveGame()} disabled={saving}
                  className="pixel-btn flex items-center gap-1.5 bg-[var(--green)] px-3 py-2 text-sm text-white">
                  <Save className="h-4 w-4" /> {saving ? 'Speichert …' : 'Speichern'}
                </button>
                <button type="button" onClick={() => setPaused(true)}
                  className="pixel-btn flex items-center gap-1.5 bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--cream)]">
                  <Pause className="h-4 w-4" /> Pause-Menü
                </button>
              </div>
              {saveStatus && <p className="mt-2 text-sm font-bold text-stone-300 [overflow-wrap:anywhere]">{saveStatus}</p>}
            </div>
          </aside>
        </main>
      </div>

      {/* Notfall-Popup */}
      {rt.event && (
        <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3">
          <div className="panel-light mx-auto w-full max-w-xl border-[var(--red)] p-4" role="alertdialog" aria-label="Notfall">
            <p className="flex items-center gap-2 font-black text-[var(--red-dark)]">
              <TriangleAlert className="h-6 w-6 shrink-0" />
              Notfall: {rt.event.title}
              {rt.event.state === 'repairing' && <span className="text-[var(--green)]">– {rt.event.firm} arbeitet … noch {Math.ceil(rt.event.t)} s</span>}
              {rt.event.state === 'ignored' && <span>– ignoriert, noch {Math.ceil(rt.event.t)} s Schaden</span>}
            </p>
            <p className="mt-1 font-semibold [overflow-wrap:anywhere]">{rt.event.desc}</p>
            {rt.event.state === 'open' && (
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" onClick={() => resolveEvent(true)}
                  className="pixel-btn flex flex-1 items-center justify-center gap-2 bg-[var(--green)] px-3 py-2.5 text-white">
                  <Wrench className="h-5 w-5" /> {rt.event.firm} beauftragen ({sandbox ? 'gratis' : fmt(rt.event.cost)}, ca. {rt.event.dur} s)
                </button>
                <button type="button" onClick={() => resolveEvent(false)}
                  className="pixel-btn bg-[var(--panel-2)] px-3 py-2.5">
                  Ignorieren (Sterne sinken!)
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Filialwechsel-Animation */}
      {travel && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]"
          onClick={() => finishTravel()} role="dialog" aria-label="Wechsel zur nächsten Filiale">
          <div className="flex min-h-full items-center justify-center">
            <div className="w-full max-w-4xl">
              <p className="font-pixel mb-3 text-center text-[clamp(0.7rem,3vw,1rem)] leading-relaxed text-[var(--cream)] [overflow-wrap:anywhere]">
                Wechsel zu „{travel.name}“ …
              </p>
              <div className="pixel-frame overflow-hidden bg-black">
                <canvas ref={travelCanvasRef} width={960} height={560}
                  className="pixel-canvas block h-auto w-full bg-black" aria-label="Kamera zoomt raus, fliegt über die Stadtkarte und zoomt in die neue Filiale" />
              </div>
              <p className="mt-3 text-center font-bold text-stone-300">Klicken oder Taste drücken zum Überspringen</p>
            </div>
          </div>
        </div>
      )}

      {/* Schild bemalen: Pixel-Editor */}
      {editor && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]">
          <div className="flex min-h-full items-center justify-center">
            <div className="panel-light w-full max-w-2xl p-4 sm:p-6" role="dialog" aria-modal="true" aria-label="Schild bemalen">
              <div className="flex items-start gap-3">
                <h2 className="font-pixel flex-1 text-[0.85rem] leading-relaxed">Schild bemalen</h2>
                <button type="button" aria-label="Editor schließen" onClick={() => setEditor(null)}
                  className="pixel-btn shrink-0 bg-[var(--red)] p-1.5 text-white"><X className="h-5 w-5" /></button>
              </div>
              <p className="mt-2 text-sm font-bold text-stone-700">
                Male dein eigenes Schild (32×16 Pixel). Danach klickst du in der Filiale auf ein Feld, um es aufzustellen
                ({sandbox ? 'gratis' : fmt(35)} pro Schild). Das Design bleibt im Spielstand gespeichert.
              </p>
              <label className="mt-3 block font-black">
                Name des Schilds
                <input value={editor.name} maxLength={30}
                  onChange={(e) => setEditor({ ...editor, name: e.target.value })}
                  className="mt-1 w-full rounded border-2 border-black/50 bg-white/70 px-2 py-1.5 font-black" />
              </label>
              <div className="mt-3 grid touch-none grid-cols-[repeat(32,minmax(0,1fr))] border-[3px] border-black bg-[#f7ead0]"
                onPointerUp={() => { paintRef.current = false; }}
                onPointerLeave={() => { paintRef.current = false; }}>
                {editor.pixels.map((row, yy) => row.split('').map((ch, xx) => (
                  <button key={`${xx}-${yy}`} type="button" aria-label={`Pixel ${xx + 1}, ${yy + 1}`}
                    className="aspect-square border border-black/10"
                    style={{ background: PIX_PALETTE[ch] ?? 'transparent' }}
                    onPointerDown={(e) => {
                      e.preventDefault();
                      paintRef.current = true;
                      setEditor((ed) => {
                        if (!ed) return ed;
                        const pixels = ed.pixels.map((r, j) => j === yy
                          ? r.slice(0, xx) + ed.color + r.slice(xx + 1) : r);
                        return { ...ed, pixels };
                      });
                    }}
                    onPointerEnter={() => {
                      if (!paintRef.current) return;
                      setEditor((ed) => {
                        if (!ed) return ed;
                        const pixels = ed.pixels.map((r, j) => j === yy
                          ? r.slice(0, xx) + ed.color + r.slice(xx + 1) : r);
                        return { ...ed, pixels };
                      });
                    }} />
                )))}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {['K', 'R', 'G', 'Y', 'W', 'B', 'P', 'U', 'O', 'X', 'T', 'V'].map((ch) => (
                  <button key={ch} type="button" aria-label={`Farbe ${ch}`}
                    onClick={() => setEditor({ ...editor, color: ch })}
                    className={`h-9 w-9 border-[3px] ${editor.color === ch ? 'border-[var(--red)] outline outline-2 outline-black' : 'border-black'}`}
                    style={{ background: PIX_PALETTE[ch] }} />
                ))}
                <button type="button" onClick={() => setEditor({ ...editor, color: '.' })}
                  className={`pixel-btn px-2.5 py-1.5 text-sm ${editor.color === '.' ? 'bg-[var(--gold)]' : 'bg-[var(--panel-2)]'}`}>
                  Radierer
                </button>
                <button type="button"
                  onClick={() => setEditor({ ...editor, pixels: Array.from({ length: 16 }, () => '.'.repeat(32)) })}
                  className="pixel-btn bg-[var(--panel-2)] px-2.5 py-1.5 text-sm">
                  Alles löschen
                </button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button"
                  onClick={() => {
                    const name = editor.name.trim() || 'Mein Schild';
                    let id = editor.editId;
                    if (id) {
                      const d = g.signDesigns.find((x) => x.id === id);
                      if (d) { d.name = name; d.pixels = [...editor.pixels]; }
                    } else {
                      id = `eigen-${Date.now()}`;
                      g.signDesigns.push({ id, name, pixels: [...editor.pixels] });
                    }
                    setEditor(null);
                    setTool({ kind: 'build', item: 'sign', sign: id });
                    beep(660, 0.08); beep(880, 0.1, 0.08);
                    setMessage(`Schild „${name}“ gespeichert! Klicke jetzt auf ein freies Feld in der Filiale, um es aufzustellen.`);
                    bump();
                  }}
                  className="pixel-btn flex flex-1 items-center justify-center gap-2 bg-[var(--green)] px-4 py-2.5 text-white">
                  <Save className="h-5 w-5" /> Design speichern &amp; aufstellen
                </button>
                <button type="button" onClick={() => setEditor(null)}
                  className="pixel-btn bg-[var(--panel-2)] px-4 py-2.5">
                  Abbrechen
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pause-Menü */}
      {paused && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]">
          <div className="flex min-h-full items-center justify-center">
            <div className="panel-light w-full max-w-lg p-4 sm:p-6" role="dialog" aria-modal="true" aria-label="Pause-Menü">
              <div className="flex items-start gap-3">
                <h2 className="font-pixel flex-1 text-[0.9rem] leading-relaxed">
                  {pauseView === 'main' ? 'Pause' : pauseView === 'settings' ? 'Einstellungen' : 'Anleitung'}
                </h2>
                <button type="button" aria-label="Pause-Menü schließen" onClick={() => setPaused(false)}
                  className="pixel-btn shrink-0 bg-[var(--red)] p-1.5 text-white"><X className="h-5 w-5" /></button>
              </div>
              {pauseView === 'main' && (
                <div className="mt-4 space-y-2.5">
                  <button type="button" onClick={() => setPaused(false)}
                    className="pixel-btn flex w-full items-center gap-2 bg-[var(--green)] px-4 py-3 text-left text-white">
                    <Play className="h-5 w-5" /> Weiter spielen
                  </button>
                  <button type="button" onClick={() => void saveGame()} disabled={saving}
                    className="pixel-btn flex w-full items-center gap-2 bg-[var(--panel-2)] px-4 py-3 text-left">
                    <Save className="h-5 w-5" /> {saving ? 'Speichert …' : coop?.mpMode === 'wettkampf'
                      ? `Eigenes Wettkampf-Spiel speichern (${sandbox ? 'Sandbox' : 'Kampagne'})`
                      : coop?.mpMode === 'koop'
                        ? `Koop-Raum ${coop.code} synchronisieren`
                        : `Speichern (${sandbox ? 'Sandbox' : 'Kampagne'})`}
                  </button>
                  <button type="button" onClick={() => setPauseView('settings')}
                    className="pixel-btn flex w-full items-center gap-2 bg-[var(--panel-2)] px-4 py-3 text-left">
                    <Settings className="h-5 w-5" /> Einstellungen
                  </button>
                  <button type="button" onClick={() => setPauseView('help')}
                    className="pixel-btn flex w-full items-center gap-2 bg-[var(--panel-2)] px-4 py-3 text-left">
                    <HelpCircle className="h-5 w-5" /> Anleitung
                  </button>
                  {!sandbox && (
                    <button type="button"
                      onClick={() => {
                        g.tutorialDone = false; g.tutorialStep = 0; setTutorialReplay(true);
                        setPaused(false);
                        setMessage('Tutorial erneut – Schritt für Schritt durch die Garage.');
                      }}
                      className="pixel-btn flex w-full items-center gap-2 bg-[var(--panel-2)] px-4 py-3 text-left">
                      <GraduationCap className="h-5 w-5" /> Tutorial erneut ansehen
                    </button>
                  )}
                  <button type="button"
                    onClick={() => { setPaused(false); setMenuView('main'); setScreen('menu'); void loadSaves(); }}
                    className="pixel-btn flex w-full items-center gap-2 bg-[var(--panel-2)] px-4 py-3 text-left">
                    <Home className="h-5 w-5" /> Zum Hauptmenü
                  </button>
                  <button type="button"
                    onClick={() => {
                      if (!confirmRestart) { setConfirmRestart(true); return; }
                      setConfirmRestart(false);
                      startGame(sandbox ? newSandbox() : newCampaign(),
                        sandbox ? 'Neue Sandbox – komplett leere Filiale, baue alles selbst!' : 'Neue Kampagne! Willkommen in deiner Garage.');
                    }}
                    className={`pixel-btn flex w-full items-center gap-2 px-4 py-3 text-left text-white ${confirmRestart ? 'bg-[var(--red)]' : 'bg-[#7e5a4a]'}`}>
                    <RotateCcw className="h-5 w-5" />
                    {confirmRestart ? 'Wirklich neu starten? Fortschritt geht verloren!' : sandbox ? 'Sandbox neu starten' : 'Kampagne neu starten'}
                  </button>
                  {saveStatus && <p className="text-sm font-bold text-stone-600 [overflow-wrap:anywhere]">{saveStatus}</p>}
                  <p className="text-sm font-bold text-stone-600">Das Spiel ist pausiert, solange dieses Menü offen ist.</p>
                </div>
              )}
              {pauseView === 'settings' && (
                <div>
                  {settingsContent}
                  <button type="button" onClick={() => setPauseView('main')}
                    className="pixel-btn mt-4 w-full bg-[var(--green)] px-4 py-2.5 text-white">Zurück</button>
                </div>
              )}
              {pauseView === 'help' && (
                <div>
                  {helpContent}
                  <button type="button" onClick={() => setPauseView('main')}
                    className="pixel-btn mt-4 w-full bg-[var(--green)] px-4 py-2.5 text-white">Zurück</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      </>)}
    </div>
  );
}
