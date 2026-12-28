// すべての絵をSVGで描く。INK=輪郭線の色
const INK = '#2b2350';
const S = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;

// 図鑑に集まる住人。line は英語のひとこと、ja はその訳
const CRITTERS = [
 ['Mimi','パン職人のネコ','cat','#ffb867','#e8453c','chef','I bake bread every morning.','毎朝パンを焼くよ。'],
 ['Duke','郵便屋の犬','dog','#d99a5b','#2f7fd1','cap','I have a letter for you.','あなたに手紙があります。'],
 ['Luna','歌手のウサギ','rabbit','#fff2f5','#d94f8f','bow','I can sing very well.','とてもじょうずに歌えるよ。'],
 ['Bruno','大工のクマ','bear','#a9683f','#f2a51f','helmet','I will build your house.','あなたの家を建てるよ。'],
 ['Pan','のんびりパンダ','panda','#ffffff','#3aa655','none','I am always sleepy.','ぼくはいつもねむい。'],
 ['Felix','探偵のキツネ','fox','#f58a3c','#5a4a8c','hat','I know the answer.','答えを知っている。'],
 ['Kero','泳ぎの先生カエル','frog','#7acb5a','#2aa7c9','goggles','Can you swim fast?','速く泳げる？'],
 ['Penny','アイス屋ペンギン','penguin','#33406b','#ff8fae','ribbon','Do you want ice cream?','アイスほしい？'],
 ['Boo','料理好きのブタ','pig','#ffb3c1','#3f9e8f','chef','This soup is delicious.','このスープはとてもおいしい。'],
 ['Coco','読書家のコアラ','koala','#a9b4c4','#8c5fb8','glasses','I read two books a day.','1日に2冊本を読むの。'],
 ['Professor Hoo','物知りフクロウ','owl','#a8794d','#33406b','glasses','I have studied for 100 years.','100年間勉強しておる。'],
 ['Leo','俳優のライオン','lion','#ffc95c','#c23b3b','none','I am a famous actor.','ぼくは有名な俳優だ。'],
 ['Tama','宇宙飛行士のネコ','cat','#c9cfdd','#f0f3fa','space','I want to go to the moon.','月に行きたいニャ。'],
 ['Max','サッカー選手の犬','dog','#f6ead8','#e8453c','band','We won the game!','試合に勝ったぞ！'],
 ['Snow','お医者さんウサギ','rabbit','#ffffff','#7ecbe8','glasses','You should take a rest.','休んだほうがいいですよ。'],
 ['Honey','養蜂家のクマ','bear','#d6a05c','#ffd23f','straw','Honey is good for your health.','ハチミツは健康にいいよ。'],
 ['Rin','写真家のパンダ','panda','#ffffff','#e0703a','beret','May I take a picture?','写真をとってもいい？'],
 ['Ren','ダンサーのキツネ','fox','#e8674a','#2bb5a0','headphone','Let’s dance together!','いっしょに踊ろう！'],
 ['Gero','DJカエル','frog','#4fb07a','#ff8f2e','headphone','What music do you like?','どんな音楽が好き？'],
 ['Emperor','旅するペンギン','penguin','#2c5c7a','#f2c230','scarf','I have been to 30 countries.','30か国に行ったことがあるよ。'],
 // ここから4人はリベンジ限定
 ['Shadow','リベンジ限定・黒ネコ','cat','#4a4266','#e8453c','scarf','You didn’t give up.','きみは、あきらめなかったね。'],
 ['Rex','リベンジ限定・炎の獅子','lion','#ff8b3d','#7a1f2b','crown','You are stronger than before.','きみは前より強い。'],
 ['Iron','リベンジ限定・鉄の犬','dog','#8fa0b8','#33406b','helmet','Practice makes perfect.','練習すれば完ぺきになる。'],
 ['King Hoo','リベンジ限定・王様フクロウ','owl','#7a5bb0','#f2c230','crown','Mistakes are your teachers.','まちがいは、きみの先生じゃ。']
].map(([name, title, sp, fur, cloth, hat, line, ja], i) => ({ i, name, title, sp, fur, cloth, hat, line, ja, rv: i >= 20 }));

function critter(c, mood = 'normal') {
  const f = c.fur, dark = 'rgba(43,35,80,.16)';
  const inner = { rabbit:'#ffb8c9', cat:'#ffd9d0', dog:'#8a5a34', fox:'#fff', pig:'#ff8ea3', koala:'#ffd3dc', bear:'#f3cfa3', lion:'#fff0cf' }[c.sp] || '#fff';
  const E = {
    cat:`<path d="M48 78 44 24 88 48M152 78 156 24 112 48" fill="${f}" ${S}/><path d="M56 56 54 38 70 47M144 56 146 38 130 47" fill="${inner}"/>`,
    fox:`<path d="M46 80 38 18 90 48M154 80 162 18 110 48" fill="${f}" ${S}/><path d="M53 54 48 34 68 46M147 54 152 34 132 46" fill="${INK}"/>`,
    rabbit:`<g fill="${f}" ${S}><ellipse cx="74" cy="28" rx="15" ry="38" transform="rotate(-9 74 28)"/><ellipse cx="126" cy="28" rx="15" ry="38" transform="rotate(9 126 28)"/></g><g fill="${inner}"><ellipse cx="74" cy="30" rx="6" ry="24" transform="rotate(-9 74 30)"/><ellipse cx="126" cy="30" rx="6" ry="24" transform="rotate(9 126 30)"/></g>`,
    bear:`<g fill="${f}" ${S}><circle cx="52" cy="52" r="20"/><circle cx="148" cy="52" r="20"/></g><g fill="${inner}"><circle cx="52" cy="52" r="9"/><circle cx="148" cy="52" r="9"/></g>`,
    panda:`<g fill="${INK}" ${S}><circle cx="52" cy="52" r="19"/><circle cx="148" cy="52" r="19"/></g>`,
    koala:`<g fill="${f}" ${S}><circle cx="42" cy="70" r="29"/><circle cx="158" cy="70" r="29"/></g><g fill="${inner}"><circle cx="42" cy="70" r="15"/><circle cx="158" cy="70" r="15"/></g>`,
    pig:`<path d="M52 68 50 34 84 50M148 68 150 34 116 50" fill="${inner}" ${S}/>`,
    frog:`<g fill="${f}" ${S}><circle cx="66" cy="50" r="22"/><circle cx="134" cy="50" r="22"/></g>`,
    lion:`<path d="M100 22q14-10 24 4 18-6 24 12 18 2 17 21 14 10 5 26 9 16-6 26 0 18-19 20-8 16-25 9-10 13-20 3-10 10-20-3-17 7-25-9-19-2-19-20-15-10-6-26-9-16 5-26-1-19 17-21 6-18 24-12 10-14 24-4z" fill="#b85c2e" ${S}/>`,
    owl:`<path d="M46 74 42 30 82 48M154 74 158 30 118 48" fill="${f}" ${S}/>`, dog:'', penguin:'' }[c.sp];
  const ink = INK, eyeL = 76, eyeR = 124, ey = c.sp === 'frog' ? 52 : 90;
  const ex = c.sp === 'frog' ? [66, 134] : [eyeL, eyeR];
  const patch = c.sp === 'panda' ? `<g fill="${ink}"><ellipse cx="74" cy="92" rx="17" ry="20" transform="rotate(25 74 92)"/><ellipse cx="126" cy="92" rx="17" ry="20" transform="rotate(-25 126 92)"/></g>`
    : c.sp === 'penguin' ? `<path d="M100 66q-14-16-32-6-18 14-9 42 10 30 41 30t41-30q9-28-9-42-18-10-32 6z" fill="#fff"/>`
    : c.sp === 'owl' ? `<circle cx="76" cy="90" r="24" fill="#fff3da"/><circle cx="124" cy="90" r="24" fill="#fff3da"/>`
    : c.sp === 'fox' ? `<path d="M42 100q30 0 58 12 28-12 58-12-4 44-58 46-54-2-58-46z" fill="#fff"/>` : '';
  const white = c.sp === 'panda' ? '#fff' : ink;
  const bg = c.sp === 'frog' ? `<g fill="#fff"><circle cx="66" cy="52" r="14"/><circle cx="134" cy="52" r="14"/></g>` : '';
  let eyes;
  if (mood === 'happy') eyes = ex.map(x => `<path d="M${x - 10} ${ey + 3}q10-14 20 0" fill="none" stroke="${white}" stroke-width="5" stroke-linecap="round"/>`).join('');
  else {
    eyes = ex.map(x => `<ellipse cx="${x}" cy="${ey}" rx="7.5" ry="${mood === 'sad' ? 8 : 9.5}" fill="${white}"/><circle cx="${x + 2.5}" cy="${ey - 4}" r="2.8" fill="${c.sp === 'panda' ? ink : '#fff'}"/>`).join('');
    if (mood === 'angry') eyes += `<path d="M${ex[0] - 14} ${ey - 20}l24 9M${ex[1] + 14} ${ey - 20}l-24 9" ${S} stroke-width="6"/>`;
    if (mood === 'sad') eyes += `<path d="M${ex[0] - 12} ${ey - 13}l20-7M${ex[1] + 12} ${ey - 13}l-20-7" ${S}/><path d="M${ex[1] + 9} ${ey + 13}q8 11 0 15-8-4 0-15z" fill="#6cc7f0"/>`;
  }
  const my = 118, mouth = mood === 'happy' ? `<path d="M84 ${my}q16 5 32 0-1 21-16 21t-16-21z" fill="#b5283b" ${S}/><path d="M92 134q8-6 16 0-8 6-16 0z" fill="#ff8f9d"/>`
    : mood === 'angry' ? `<path d="M84 ${my + 10}q16-13 32 0" fill="none" ${S}/>` : mood === 'sad' ? `<path d="M88 ${my + 8}q12-8 24 0" fill="none" ${S}/>`
    : `<path d="M88 ${my}q6 8 12 0 6 8 12 0" fill="none" ${S}/>`;
  const nose = c.sp === 'pig' ? `<ellipse cx="100" cy="106" rx="17" ry="12" fill="#ff8ea3" ${S}/><circle cx="94" cy="106" r="3" fill="${ink}"/><circle cx="106" cy="106" r="3" fill="${ink}"/>`
    : c.sp === 'koala' ? `<rect x="90" y="88" width="20" height="28" rx="10" fill="${ink}"/>`
    : c.sp === 'penguin' || c.sp === 'owl' ? `<path d="M88 101h24l-12 14z" fill="#ff9c2b" ${S}/>` : c.sp === 'frog' ? ''
    : `<path d="M92 104h16l-8 9z" fill="${ink}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
  const muzzle = ['bear','lion','dog'].includes(c.sp) ? `<ellipse cx="100" cy="117" rx="29" ry="22" fill="${c.sp === 'dog' ? '#fff' : inner}"/>` : '';
  const dogEar = c.sp === 'dog' ? `<path d="M52 58q-30 0-26 44 4 22 18 14 14-14 16-42zM148 58q30 0 26 44-4 22-18 14-14-14-16-42z" fill="${inner}" ${S}/>` : '';
  const H = {
    chef:`<path d="M68 48q-22-6-14-26 9-17 28-9 18-17 36 0 21-8 28 9 7 20-14 26v13H68z" fill="#fff" ${S}/><path d="M68 49h64" ${S}/>`,
    cap:`<path d="M56 56q4-34 44-34t44 34z" fill="${c.cloth}" ${S}/><path d="M50 57h100q-8 13-50 13T50 57z" fill="${INK}"/><circle cx="100" cy="42" r="8" fill="#ffd23f"/>`,
    bow:`<path d="M124 46q26-23 30 0-4 23-30 0-22 21-28 0 6-23 28 0z" fill="${c.cloth}" ${S}/>`,
    ribbon:`<path d="M130 44q26-23 30 0-4 23-30 0-22 21-28 0 6-23 28 0z" fill="${c.cloth}" ${S}/>`,
    helmet:`<path d="M52 60q0-42 48-42t48 42z" fill="#ffd23f" ${S}/><path d="M42 60h116" ${S} stroke-width="8"/><path d="M88 20v36M112 20v36" ${S}/>`,
    hat:`<path d="M64 50q4-34 36-32 32-2 36 32z" fill="${c.cloth}" ${S}/><path d="M36 54q64-15 128 0-64 18-128 0z" fill="${c.cloth}" ${S}/>`,
    goggles:`<path d="M42 78h116" ${S} stroke-width="8"/><g fill="#bfeaff" ${S}><circle cx="78" cy="76" r="0"/></g>`,
    glasses:`<g fill="rgba(255,255,255,.25)" ${S}><circle cx="75" cy="90" r="19"/><circle cx="125" cy="90" r="19"/><path d="M94 88q6-5 12 0"/></g>`,
    space:`<circle cx="100" cy="84" r="76" fill="rgba(170,225,255,.28)" ${S}/><path d="M52 50q12-20 32-26" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,
    band:`<path d="M42 72q58-22 116 0l-2 13q-56-20-112 0z" fill="${c.cloth}" ${S}/>`,
    straw:`<path d="M62 48q4-32 38-32t38 32z" fill="#f5dc8c" ${S}/><path d="M28 52q72-17 144 0-72 20-144 0z" fill="#f5dc8c" ${S}/><path d="M62 47q38-11 76 0" fill="none" stroke="#e8453c" stroke-width="8"/>`,
    beret:`<path d="M52 50q2-34 52-32 46 2 46 27-46-9-98 5z" fill="${c.cloth}" ${S}/><path d="M104 18v-9" ${S}/>`,
    headphone:`<path d="M40 88Q38 26 100 26t60 62" fill="none" ${S} stroke-width="9"/><g fill="${c.cloth}" ${S}><rect x="28" y="78" width="22" height="34" rx="10"/><rect x="150" y="78" width="22" height="34" rx="10"/></g>`,
    crown:`<path d="M62 52 56 14 80 32 100 6 120 32 144 14 138 52z" fill="#ffd23f" ${S}/><circle cx="100" cy="38" r="6" fill="#e8453c"/>`,
    scarf:'', none:'' }[c.hat] || '';
  const scarf = c.hat === 'scarf' ? `<path d="M58 140q42 22 84 0l4 17q-46 22-92 0z" fill="#e8453c" ${S}/><path d="M124 158l8 34 18-6-8-32z" fill="#e8453c" ${S}/>` : '';
  const arm = mood === 'happy' ? `<path d="M56 172Q26 158 24 130M144 172q30-14 32-42" fill="none" stroke="${INK}" stroke-width="25" stroke-linecap="round"/><path d="M56 172Q26 158 24 130M144 172q30-14 32-42" fill="none" stroke="${c.cloth}" stroke-width="17" stroke-linecap="round"/>`
    : `<path d="M58 170q-20 14-17 34M142 170q20 14 17 34" fill="none" stroke="${INK}" stroke-width="25" stroke-linecap="round"/><path d="M58 170q-20 14-17 34M142 170q20 14 17 34" fill="none" stroke="${c.cloth}" stroke-width="17" stroke-linecap="round"/>`;
  return `<g>${arm}<path d="M54 238q-4-94 46-96 50 2 46 96z" fill="${c.cloth}" ${S}/><path d="M118 147q28 14 28 91h-20q6-54-8-91z" fill="${dark}"/><circle cx="100" cy="178" r="4" fill="${INK}"/><circle cx="100" cy="200" r="4" fill="${INK}"/>${E}
  <ellipse cx="100" cy="92" rx="62" ry="54" fill="${f}" ${S}/>${patch}${muzzle}${dogEar}<ellipse cx="56" cy="112" rx="10" ry="6.5" fill="#ff6f7d" opacity=".5"/><ellipse cx="144" cy="112" rx="10" ry="6.5" fill="#ff6f7d" opacity=".5"/>${bg}${eyes}${nose}${mouth}${scarf}${H}</g>`;
}
const sprite = (c, mood, cls = '') => `<svg class="sprite ${cls}" viewBox="-2 -12 204 254" aria-hidden="true">${critter(c, mood)}</svg>`;
// 店長ミケ（案内役）
const BOSS = { sp:'cat', fur:'#fff6ea', cloth:'#e8453c', hat:'none' };
const boss = (mood = 'normal') => `<svg class="sprite" viewBox="-2 -2 204 244" aria-hidden="true">${critter(BOSS, mood)}<path d="M50 62Q58 42 84 40q2 24-20 36z" fill="#f2a04a"/><path d="M150 62q-6-18-28-22 0 20 18 32z" fill="#5a4a5c"/><path d="M66 238v-54h68v54z" fill="#fff" ${S}/><path d="M66 184 74 150M134 184 126 150" ${S}/><path d="M100 226q-24-16-14-26 8-6 14 4 6-10 14-4 10 10-14 26z" fill="#e8453c"/></svg>`;

// 街の建物。xy は街の絵の中の位置
const BUILDINGS = [
 ['bakery','パン屋','#ffe2ad','#e8453c',80],['flower shop','花屋','#ffd0de','#3aa655',120],['bookstore','本屋','#bfe0f5','#2f5fb3',180],
 ['cafe','カフェ','#e9cfb2','#7a4a2c',250],['library','図書館','#f3e6c8','#8a5a34',330],['station','駅','#ffd9a8','#c2503a',420],
 ['hospital','病院','#ffffff','#3aa0c9',520],['movie theater','映画館','#6a5acd','#ffd23f',620],['museum','博物館','#f7f1e2','#8d99ae',740],
 ['aquarium','水族館','#a5e3ee','#1f86b5',860],['clock tower','時計台','#f2b48a','#a13d3d',1000],['amusement park','遊園地','#ffe0ec','#d94f8f',1200]
].map(([en, ja, wall, roof, cost], i) => ({ i, en, ja, wall, roof, cost, x: 150 + (i % 6) * 180, y: i < 6 ? 540 : 318, s: i < 6 ? 1.12 : .92 }));

const GLYPH = {
 bakery:'<path d="M-15 6q-6-20 15-20T15 6z" fill="#e09a42"/><path d="M-6-8l3 9M4-9l3 9" stroke="#fff" stroke-width="3"/>',
 'flower shop':'<g fill="#ff6f9a"><circle cy="-8" r="6"/><circle cx="8" cy="-2" r="6"/><circle cx="5" cy="7" r="6"/><circle cx="-5" cy="7" r="6"/><circle cx="-8" cy="-2" r="6"/></g><circle r="5" fill="#ffd23f"/>',
 bookstore:'<path d="M0-8Q-8-14-16-9V9q8-4 16 1 8-5 16-1V-9Q8-14 0-8z" fill="#2f5fb3"/><path d="M0-8V9" stroke="#fff" stroke-width="2.5"/>',
 cafe:'<path d="M-12-6H8V4q-2 8-10 8T-12 4zM8-3q8 0 7 6-2 5-8 4" fill="#7a4a2c"/><path d="M-6-10q-3-4 0-7M2-10q-3-4 0-7" fill="none" stroke="#7a4a2c" stroke-width="2.5"/>',
 library:'<path d="M-14 9V-9h7V9M-5 9v-22h7V9M4 9V-7h8V9z" fill="#8a5a34"/>',
 hospital:'<path d="M-5-14H5v9h9V5H5v9H-5V5h-9V-5h9z" fill="#e8453c"/>',
 'movie theater':'<path d="M-14-4h28v15h-28zM-15-7l27-7 1 5-27 7z" fill="#2b2350"/><path d="M-3-1v9l8-4z" fill="#ffd23f"/>',
 aquarium:'<path d="M-10 0Q0-13 12 0 0 13-10 0L-17-7V7z" fill="#ff8f2e"/><circle cx="6" cy="-2" r="2.3" fill="#2b2350"/>' };

function building(b, lv) {
  const T = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`, h = 74 + (lv - 1) * 46, W = 70;
  const win = (x, y) => `<rect x="${x}" y="${y}" width="24" height="26" rx="4" fill="#fff3b8" ${T}/><path d="M${x + 12} ${y}v26" ${T}/>`;
  const floors = Array.from({ length: lv - 1 }, (_, i) => win(-46, -112 - i * 46) + win(-12, -112 - i * 46) + win(22, -112 - i * 46)).join('');
  const awn = Array.from({ length: 7 }, (_, i) => `<path d="M${-77 + i * 22}-74h22v18a11 11 0 0 1-22 0z" fill="${i % 2 ? '#fff' : b.roof}" ${T}/>`).join('');
  const sign = GLYPH[b.en] ? `<g transform="translate(0 ${-h - 10})"><circle r="25" fill="#fff" ${T}/>${GLYPH[b.en]}</g>` : '';
  const flags = lv > 2 ? `<path d="M-62 ${-h}v-34M62 ${-h}v-34" ${T}/><path d="M-62 ${-h - 34}l22 8-22 8zM62 ${-h - 34}l-22 8 22 8z" fill="#ffd23f" ${T}/>` : '';
  const shade = `<path d="M44 0V${-h}h26V0z" fill="rgba(43,35,80,.13)"/>`;
  const door = `<path d="M-14 0v-40h28V0z" fill="${b.roof}" ${T}/><circle cx="8" cy="-19" r="2.6" fill="#ffd23f"/>`;
  const shopWin = `<rect x="-60" y="-46" width="38" height="30" rx="4" fill="#d6f3ff" ${T}/><rect x="22" y="-46" width="38" height="30" rx="4" fill="#d6f3ff" ${T}/><path d="M-54-22l12-18M28-22l12-18" stroke="#fff" stroke-width="4"/>`;
  if (b.en === 'clock tower') { const H = 130 + lv * 26; return `<path d="M-34 0V${-H}h68V0z" fill="${b.wall}" ${T}/><path d="M14 0V${-H}h20V0z" fill="rgba(43,35,80,.13)"/><path d="M-44 ${-H}h88L0 ${-H - 52}z" fill="${b.roof}" ${T}/><circle cy="${-H + 36}" r="25" fill="#fff" ${T}/><path d="M0 ${-H + 36}v-15M0 ${-H + 36}l10 6" ${T}/>${door}${lv > 1 ? win(-12, -92) : ''}${lv > 2 ? `<path d="M0 ${-H - 52}v-22" ${T}/><path d="M0 ${-H - 74}l24 8-24 8z" fill="#ffd23f" ${T}/>` : ''}`; }
  if (b.en === 'amusement park') { const r = 56 + lv * 10, cy = -r - 26, a = [...Array(8)].map((_, i) => i * Math.PI / 4), col = ['#e8453c','#ffd23f','#3aa655','#2f7fd1'];
    return `<path d="M-46 0 0 ${cy} 46 0" fill="none" ${T} stroke-width="8"/><g class="wheel" style="transform-origin:0 ${cy}px"><circle cy="${cy}" r="${r}" fill="none" ${T} stroke-width="6"/>${a.map(t => `<path d="M0 ${cy}L${Math.cos(t) * r} ${cy + Math.sin(t) * r}" ${T}/>`).join('')}${a.map((t, i) => `<circle cx="${Math.cos(t) * r}" cy="${cy + Math.sin(t) * r}" r="12" fill="${col[i % 4]}" ${T}/>`).join('')}</g><circle cy="${cy}" r="9" fill="${b.roof}" ${T}/><path d="M-60 0v-14H60V0z" fill="${b.wall}" ${T}/>`; }
  if (b.en === 'museum') { const H = 84 + lv * 16; return `<path d="M-74 0v-12H74V0z" fill="#d9d3c2" ${T}/><path d="M-64-12V${-H}H64V-12z" fill="${b.wall}" ${T}/>${[-54, -26, 12, 40].map(x => `<rect x="${x}" y="${-H}" width="14" height="${H - 12}" fill="#fff" ${T}/>`).join('')}<path d="M-6-12v-36H6v36z" fill="${b.roof}" ${T}/><path d="M-78 ${-H}H78L0 ${-H - 44}z" fill="${b.roof}" ${T}/><circle cy="${-H - 17}" r="8" fill="#ffd23f" ${T}/>${lv > 2 ? `<path d="M0 ${-H - 44}v-26" ${T}/><path d="M0 ${-H - 70}l24 8-24 8z" fill="#ffd23f" ${T}/>` : ''}`; }
  if (b.en === 'station') return `<path d="M-${W} 0V${-h}H${W}V0z" fill="${b.wall}" ${T}/>${shade}${floors}<path d="M-80 ${-h}h160l-22-28H-58z" fill="${b.roof}" ${T}/><circle cy="${-h - 22}" r="20" fill="#fff" ${T}/><path d="M0 ${-h - 22}v-12M0 ${-h - 22}h8" ${T}/><path d="M-56 0v-40a18 18 0 0 1 36 0V0zM20 0v-40a18 18 0 0 1 36 0V0z" fill="#5a4a5c" ${T}/><rect x="-14" y="-46" width="28" height="22" rx="4" fill="#d6f3ff" ${T}/>${flags}`;
  if (b.en === 'aquarium') return `<path d="M-${W} 0V${-h}H${W}V0z" fill="${b.wall}" ${T}/><path d="M-56 ${-h}a56 48 0 0 1 112 0z" fill="#7fd6ec" ${T}/><path d="M-34 ${-h - 14}q4-18 20-22" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${shade}${floors}${shopWin}${door}<g transform="translate(6 ${-h - 18})">${GLYPH.aquarium}</g>${flags}`;
  const roof = ['bakery','flower shop','library'].includes(b.en) ? `<path d="M-80 ${-h}H80L54 ${-h - 34}H-54z" fill="${b.roof}" ${T}/>` : `<rect x="-76" y="${-h - 10}" width="152" height="14" rx="4" fill="${b.roof}" ${T}/>`;
  return `<path d="M-${W} 0V${-h}H${W}V0z" fill="${b.wall}" ${T}/>${shade}${floors}${shopWin}${door}${roof}${awn}${flags}${sign}`;
}
const buildingIcon = (b, lv) => `<svg viewBox="-92 -250 184 258" aria-hidden="true">${building(b, lv)}</svg>`;

// 時間帯: 開店した回数で 朝→昼→夕→夜 と進む
const SKIES = [['#ffd9b0','#8fd6f0'],['#c9f0fa','#46b4e6'],['#ffc27a','#f0726a'],['#5a5fb0','#252a63']];
function townScene(st, phase) {
  const [lo, hi] = SKIES[phase], night = phase === 3;
  const hill = night ? ['#4a5a94','#3a6b72','#2f7f5f'] : phase === 2 ? ['#e79a86','#9aa86a','#74a552'] : ['#a9dcc9','#86cf83','#6abf5d'];
  const lots = BUILDINGS.map(b => { const lv = st.town[b.i] || 0;
    return `<g class="lot" data-lot="${b.i}" tabindex="0" role="button" aria-label="${b.ja}" transform="translate(${b.x} ${b.y}) scale(${b.s})">${lv ? `<ellipse rx="88" ry="10" fill="rgba(43,35,80,.18)"/><g class="bld">${building(b, lv)}</g>`
      : `<path d="M-70 2q70-16 140 0-70 16-140 0z" fill="rgba(43,35,80,.12)"/><path d="M0 0v-30" stroke="${INK}" stroke-width="5"/><rect x="-44" y="-66" width="88" height="40" rx="6" fill="#fff" stroke="${INK}" stroke-width="3"/><text y="-48" text-anchor="middle" font-size="14" font-weight="800" fill="${INK}">${b.ja}</text><text y="-32" text-anchor="middle" font-size="13" font-weight="800" fill="#b3361f">${b.cost}コイン</text>`}</g>`; });
  const folk = [...st.zukan].slice(-9).map((i, k) => `<g class="walker" style="--d:${26 + k * 5}s;--o:${-k * 11}s"><g transform="translate(0 ${588 + (k % 3) * 13}) scale(.3)">${critter(CRITTERS[i], k % 2 ? 'happy' : 'normal')}</g></g>`).join('');
  return `<svg class="town" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${hi}"/><stop offset="1" stop-color="${lo}"/></linearGradient></defs>
  <rect y="-500" width="1200" height="501" fill="${hi}"/><rect width="1200" height="420" fill="url(#sky)"/>
  ${night ? `<circle cx="860" cy="100" r="38" fill="#fff3c4"/>${[[90,80],[210,150],[340,60],[500,120],[640,50],[760,170],[980,60],[1100,150]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#fff"/>`).join('')}` : `<circle cx="${[250,620,930][phase]}" cy="${[170,80,190][phase]}" r="44" fill="#fff0a8"/>`}
  <g fill="#fff" opacity="${night ? .22 : .85}"><path d="M110 130q6-28 34-22 16-28 44-8 32-4 32 30zM700 150q6-24 30-20 14-24 40-6 28-4 28 26zM1010 100q5-20 25-16 12-20 34-6 24-3 24 22z"/></g>
  <path d="M0 260q170-90 340-20 190-100 400-10 200-80 460 20v200H0z" fill="${hill[0]}"/><path d="M0 310q260-70 560-20 320-60 640 6v150H0z" fill="${hill[1]}"/>
  <path d="M0 316h1200v40H0z" fill="${night ? '#7b7fa8' : '#f3dfc0'}"/><path d="M0 352q600-14 1200 0v200H0z" fill="${hill[2]}"/>
  ${lots.slice(6).join('')}
  <path d="M0 538h1200v90H0z" fill="${night ? '#8a8db8' : '#f7e4c6'}"/><path d="M0 628h1200v72H0z" fill="${night ? '#3b3f66' : '#6d6f8a'}"/><path d="M0 628h1200" stroke="${INK}" stroke-width="4"/><path d="M20 666h1160" stroke="#fff" stroke-width="6" stroke-dasharray="46 34" opacity=".7"/>
  ${lots.slice(0, 6).join('')}${folk}</svg>`;
}
const ICON = {
 coin:`<svg class="ic" viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="#ffd23f" stroke="#b57a08" stroke-width="2.5"/><path d="M16 8l2.4 5 5.4.7-4 3.7 1 5.4-4.8-2.7-4.8 2.7 1-5.4-4-3.7 5.4-.7z" fill="#fff6c9" stroke="#b57a08" stroke-width="1.4"/></svg>`,
 map:`<svg class="ic" viewBox="0 0 32 32"><g fill="currentColor"><rect x="4" y="17" width="6" height="11" rx="2"/><rect x="13" y="10" width="6" height="18" rx="2"/><rect x="22" y="4" width="6" height="24" rx="2"/></g></svg>`,
 abc:`<svg class="ic" viewBox="0 0 32 32"><g fill="currentColor"><rect x="2" y="4" width="17" height="7" rx="3"/><rect x="22" y="4" width="8" height="7" rx="3"/><rect x="2" y="13" width="8" height="7" rx="3"/><rect x="13" y="13" width="17" height="7" rx="3"/><rect x="2" y="22" width="14" height="7" rx="3"/><rect x="19" y="22" width="11" height="7" rx="3"/></g></svg>`,
 book:`<svg class="ic" viewBox="0 0 32 32"><path d="M16 8Q9 3 3 6v19q7-3 13 2 6-5 13-2V6q-6-3-13 2z" fill="currentColor"/><path d="M16 8v18" stroke="#fff" stroke-width="2"/></svg>`,
 gear:`<svg class="ic" viewBox="0 0 32 32"><path d="M13 3h6l1 4 4 2 4-1 3 5-3 3v0l3 3-3 5-4-1-4 2-1 4h-6l-1-4-4-2-4 1-3-5 3-3-3-3 3-5 4 1 4-2z" fill="currentColor"/><circle cx="16" cy="16" r="4.5" fill="#fff"/></svg>`,
 say:`<svg class="ic" viewBox="0 0 32 32"><path d="M4 12h6l8-7v22l-8-7H4z" fill="currentColor"/><path d="M22 11q4 5 0 10M25 7q8 9 0 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
 fire:`<svg class="ic" viewBox="0 0 32 32"><path d="M17 2q1 7 6 11 5 5 3 11-3 7-10 7T6 23q-1-6 4-10 1 4 3 4 5-6 4-15z" fill="#ff6a2b"/><path d="M16 18q5 5 4 8-1 4-4 4t-4-4q0-3 4-8z" fill="#ffd23f"/></svg>`,
 star:`<svg class="ic" viewBox="0 0 32 32"><path d="M16 2l4.2 9 9.8 1.2-7.2 6.7 1.9 9.7L16 23.800l-8.700 4.800 1.900-9.700L2 12.200 11.800 11z" fill="currentColor"/></svg>`,
 lock:`<svg class="ic" viewBox="0 0 32 32"><rect x="6" y="14" width="20" height="15" rx="4" fill="currentColor"/><path d="M10 14v-4a6 6 0 0 1 12 0v4" fill="none" stroke="currentColor" stroke-width="3.500"/></svg>` };
