/* Atelier: modella originale disegnata in SVG, guardaroba da comprare con i crediti */
const AT_CATS=[['foto','Modella'],['capelli','Capelli'],['vestito','Vestiti'],['scarpe','Scarpe'],['gioielli','Gioielli'],['testa','In testa'],['borsa','Borse'],['sfondo','Sfondi']];
const HAIR={
 chignon:c=>[`<circle cx="150" cy="62" r="20" fill="${c}"/>`,`<path d="M117 108c-10-64 76-64 66 0-4-22-14-34-33-36s-29 14-33 36z" fill="${c}"/><path d="M132 70q18-10 36 0" stroke="#ff5c9a" stroke-width="5" fill="none"/>`],
 caschetto:c=>[`<path d="M108 98c-8-62 92-62 84 0l4 44q-12 10-24 4V88h-44v58q-12 6-24-4z" fill="${c}"/>`,`<path d="M122 92q4-30 40-30 22 4 20 26-26 4-34-14-8 16-26 18z" fill="${c}"/>`],
 onde:c=>[`<path d="M108 96c-10-64 94-64 84 0 2 30 20 44 4 66 14 20-2 46-22 40l-6-30h-36l-6 30c-20 6-36-20-22-40-16-22 2-36 4-66z" fill="${c}"/>`,`<path d="M121 96q0-36 40-34 22 6 20 30-30 2-36-18-6 18-24 22z" fill="${c}"/>`],
 coda:c=>[`<path d="M182 74c40-8 34 52 26 72-4 18 8 24 12 32-30 4-38-30-28-58 6-20-2-28-14-28z" fill="${c}"/><circle cx="182" cy="78" r="8" fill="#ff5c9a"/>`,`<path d="M120 100c-6-52 66-54 62 0-8-18-16-24-32-28-6 14-16 22-30 28z" fill="${c}"/>`],
 trecce:c=>[[118,182].map(x=>[112,128,144,160,176].map((y,i)=>`<ellipse cx="${x+(x<150?-i:i)}" cy="${y}" rx="${11-i}" ry="11" fill="${c}"/>`).join('')+`<circle cx="${x+(x<150?-5:5)}" cy="188" r="6" fill="#ff5c9a"/>`).join(''),`<path d="M119 102c-8-56 70-56 62 0-6-20-18-28-31-28s-25 8-31 28z" fill="${c}"/>`]};
const dress=(c,d,extra='')=>`<path d="M129 160q21 14 42 0l5 52 30 100q-56 22-112 0l30-100z" fill="${c}"/><path d="M123 212h54v10h-54z" fill="${d}"/>${extra}`;
const AT_ITEMS=[
 {id:'m1',cat:'foto',nome:'Abito fragola',p:1000,img:'looks/fragola.jpg'},
 {id:'h0',cat:'capelli',nome:'Chignon da ballerina',p:0,h:['chignon','#6b3f2a']},
 {id:'h1',cat:'capelli',nome:'Caschetto castano',p:0,h:['caschetto','#6b3f2a']},
 {id:'h2',cat:'capelli',nome:'Onde bionde',p:300,h:['onde','#e8b857']},
 {id:'h3',cat:'capelli',nome:'Coda rossa',p:400,h:['coda','#b9472b']},
 {id:'h4',cat:'capelli',nome:'Trecce nere',p:400,h:['trecce','#2c1f2b']},
 {id:'h5',cat:'capelli',nome:'Onde lilla',p:900,h:['onde','#a983d6']},
 {id:'v0',cat:'vestito',nome:'Body da danza',p:0,d:`<path d="M129 160q21 14 42 0l5 56-12 34-14 6-14-6-12-34z" fill="#c9a3e8"/><path d="M126 214h48v7h-48z" fill="#8e5fc0"/>`},
 {id:'d1',cat:'vestito',nome:'Tutù rosa',p:600,d:`<path d="M129 160q21 14 42 0l5 56q-26 18-52 0z" fill="#f48fc1"/><path d="M126 214q24 10 48 0l52 40q-12-4-19 8-12-9-21 5-13-9-21 4-10-11-19 2-11-11-22-1-10-12-23-1-7-12-22-7z" fill="#fbc6e0" stroke="#e0699f" stroke-width="2" opacity=".94"/><path d="M127 214q23 9 46 0" stroke="#e0699f" stroke-width="5" fill="none"/>`},
 {id:'d2',cat:'vestito',nome:'Tutù del cigno',p:1800,d:`<path d="M129 160q21 14 42 0l5 56q-26 18-52 0z" fill="#ffffff"/><path d="M126 214q24 10 48 0l52 40q-12-4-19 8-12-9-21 5-13-9-21 4-10-11-19 2-11-11-22-1-10-12-23-1-7-12-22-7z" fill="#eef6ff" stroke="#9fb8d8" stroke-width="2" opacity=".94"/><path d="M127 214q23 9 46 0" stroke="#9fb8d8" stroke-width="5" fill="none"/>`},
 {id:'d3',cat:'vestito',nome:'Tutù stellato',p:2200,d:`<path d="M129 160q21 14 42 0l5 56q-26 18-52 0z" fill="#3b2a75"/><path d="M126 214q24 10 48 0l52 40q-12-4-19 8-12-9-21 5-13-9-21 4-10-11-19 2-11-11-22-1-10-12-23-1-7-12-22-7z" fill="#6d5bb8" stroke="#ffd23f" stroke-width="2" opacity=".94"/><path d="M127 214q23 9 46 0" stroke="#ffd23f" stroke-width="5" fill="none"/>`},
 {id:'v1',cat:'vestito',nome:'Abito fragola',p:200,d:dress('#ff6f91','#c93d66',[[132,250],[165,262],[145,285],[116,300],[182,298],[158,308]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#fff"/>`).join(''))},
 {id:'v2',cat:'vestito',nome:'Jeans e maglietta',p:400,d:`<path d="M129 160q21 14 42 0l18 14-8 22-9-6 4 42h-52l4-42-9 6-8-22z" fill="#ffd166"/><path d="M123 230h54l4 40-6 118h-20l-5-112-5 112h-20l-6-118z" fill="#4f7fc4"/><text x="150" y="204" text-anchor="middle" font-size="22" fill="#e0527f">♥</text>`},
 {id:'v3',cat:'vestito',nome:'Gonna a pieghe',p:700,d:`<path d="M129 160q21 14 42 0l18 14-8 22-9-6 2 36h-48l2-36-9 6-8-22z" fill="#b7e4d8"/><path d="M125 224h50l22 70q-47 14-94 0z" fill="#6d5bb8"/><path d="M138 228l-12 70M150 228v72M162 228l12 70" stroke="#4f3f94" stroke-width="3"/>`},
 {id:'v4',cat:'vestito',nome:'Abito da sera blu',p:1500,d:`<path d="M129 162q21 14 42 0l4 50 38 176q-63 20-126 0l38-176z" fill="#27346f"/>`+[[140,250],[165,285],[128,320],[180,350],[150,370],[118,372],[160,230]].map(([x,y])=>`<text x="${x}" y="${y}" font-size="13" fill="#ffe9a8">✦</text>`).join('')},
 {id:'v5',cat:'vestito',nome:'Abito principessa',p:2500,d:`<circle cx="124" cy="172" r="14" fill="#f7a8d0"/><circle cx="176" cy="172" r="14" fill="#f7a8d0"/><path d="M129 160q21 14 42 0l5 56c46 40 62 110 72 164q-98 34-196 0c10-54 26-124 72-164z" fill="#f48fc1"/><path d="M124 214q26 12 52 0c4 60 22 130 30 180q-56 10-112 0c8-50 26-120 30-180z" fill="#fbc6e0"/><path d="M123 214h54v10h-54z" fill="#e8b33a"/>`},
 {id:'s0',cat:'scarpe',nome:'Mezze punte',p:0,c:'#f3b6a6',k:'b'},
 {id:'sp',cat:'scarpe',nome:'Punte di raso',p:1200,c:'#ff9dbf',k:'p'},
 {id:'s1',cat:'scarpe',nome:'Ballerine rosa',p:200,c:'#ff5c9a',k:'b'},
 {id:'s2',cat:'scarpe',nome:'Sneakers turchesi',p:500,c:'#2bbfb3',k:'s'},
 {id:'s3',cat:'scarpe',nome:'Stivaletti viola',p:800,c:'#7a4fb0',k:'t'},
 {id:'g1',cat:'gioielli',nome:'Collana di perle',p:300,d:[0,1,2,3,4,5,6].map(i=>`<circle cx="${135+i*5}" cy="${160+Math.sin(i/6*Math.PI)*12}" r="3.2" fill="#fff" stroke="#c9a9b8"/>`).join('')},
 {id:'g2',cat:'gioielli',nome:'Ciondolo a cuore',p:600,d:`<path d="M134 156q16 24 32 0" fill="none" stroke="#d9a21b" stroke-width="2"/><text x="150" y="181" text-anchor="middle" font-size="18" fill="#e63966">♥</text>`},
 {id:'g3',cat:'gioielli',nome:'Orecchini a stella',p:700,d:`<g font-size="17" fill="#f2b705" text-anchor="middle"><text x="119" y="128">★</text><text x="181" y="128">★</text></g>`},
 {id:'t1',cat:'testa',nome:'Fiocco rosso',p:300,d:`<path d="M168 66l-22-12v26zm0 0 22-12v26z" fill="#e63950"/><circle cx="168" cy="67" r="6" fill="#b51f36"/>`},
 {id:'t2',cat:'testa',nome:'Cappello di paglia',p:600,d:`<ellipse cx="150" cy="72" rx="66" ry="13" fill="#e9c46a"/><path d="M118 70q2-40 32-40t32 40z" fill="#f4d58d"/><path d="M119 62h62v9h-62z" fill="#ff6f91"/>`},
 {id:'t3',cat:'testa',nome:'Coroncina',p:2000,d:`<path d="M124 64l-3-30 16 16 13-24 13 24 16-16-3 30q-26-8-52 0z" fill="#ffd23f" stroke="#c99a06" stroke-width="2"/><circle cx="150" cy="50" r="4" fill="#e63966"/>`},
 {id:'b1',cat:'borsa',nome:'Borsetta rosa',p:400,d:`<path d="M200 262q12-24 24 0" fill="none" stroke="#c93d66" stroke-width="4"/><rect x="193" y="260" width="38" height="30" rx="8" fill="#ff7aa8"/><circle cx="212" cy="272" r="4" fill="#fff"/>`},
 {id:'b2',cat:'borsa',nome:'Zainetto-coniglio',p:900,d:`<path d="M204 264q8-26 14 0" fill="none" stroke="#8a6ac0" stroke-width="3"/><ellipse cx="204" cy="262" rx="5" ry="14" fill="#cdb4f0"/><ellipse cx="220" cy="262" rx="5" ry="14" fill="#cdb4f0"/><circle cx="212" cy="284" r="19" fill="#cdb4f0"/><circle cx="206" cy="282" r="2.5" fill="#3a2a55"/><circle cx="218" cy="282" r="2.5" fill="#3a2a55"/>`},
 {id:'f0',cat:'sfondo',nome:'Sala di danza',p:0,bg:['#fdeef4','#f8d3e2'],d:`<g fill="#fff" opacity=".6"><rect x="18" y="40" width="80" height="300" rx="6"/><rect x="202" y="40" width="80" height="300" rx="6"/></g><path d="M0 262h300" stroke="#b9875f" stroke-width="7"/><path d="M0 400h300v50H0z" fill="#e3bd94"/>`},
 {id:'f3',cat:'sfondo',nome:'Palcoscenico',p:1500,bg:['#2b1240','#6d2a62'],d:`<path d="M150 0L60 410h180z" fill="#fff6c9" opacity=".18"/><path d="M0 0h52q-8 220 14 420H0zM300 0h-52q8 220-14 420h66z" fill="#a3163f"/><path d="M0 392h300v58H0z" fill="#8a5a3c"/>`},
 {id:'f1',cat:'sfondo',nome:'Passerella',p:1000,bg:['#4b2a66','#c2477f'],d:`<path d="M95 370h110l55 80H40z" fill="#fde7f0"/><g fill="#fff6c9">${[30,80,220,270].map(x=>`<circle cx="${x}" cy="40" r="9"/>`).join('')}</g>`},
 {id:'f2',cat:'sfondo',nome:'Giardino',p:1000,bg:['#bfe8ff','#e9fbff'],d:`<path d="M0 380q80-30 150 0t150-8v78H0z" fill="#8fd18a"/>`+[[30,400],[70,425],[240,405],[270,432],[210,438]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#ff7aa8"/><circle cx="${x}" cy="${y}" r="3" fill="#ffe066"/>`).join('')}
];
const AT_DEF={capelli:'h0',vestito:'v0',scarpe:'s0',sfondo:'f0'};
const atItem=id=>AT_ITEMS.find(i=>i.id===id);
function atSVG(worn){const w={...AT_DEF,...worn};const ph=w.foto&&atItem(w.foto);if(ph)return `<img src="${ph.img}" alt="${ph.nome}" style="width:100%;height:auto;display:block;border-radius:18px">`;const g=c=>atItem(w[c]);const [back,front]=(()=>{const h=g('capelli').h;return HAIR[h[0]](h[1])})();const bg=g('sfondo'),sh=g('scarpe'),skin='#f6c9a8';
 const shoe=x=>sh.k==='p'?`<path d="M${x-8} 388h16l-3 16h-10z" fill="${sh.c}" stroke="#d96b95"/><path d="M${x-6} 370l12 18M${x+6} 370l-12 18" stroke="${sh.c}" stroke-width="3"/>`:sh.k==='t'?`<path d="M${x-8} 364h16v24q12 3 11 12h-28z" fill="${sh.c}"/>`:sh.k==='s'?`<path d="M${x-10} 384h19q12 4 12 16h-32z" fill="${sh.c}"/><path d="M${x-11} 397h32v5h-32z" fill="#fff"/>`:`<path d="M${x-10} 390q10 8 20 0l4 8q-12 8-28 0z" fill="${sh.c}" stroke="#c9a9b8"/>`;
 return `<svg viewBox="0 0 300 450" role="img" aria-label="La tua modella" style="width:100%;height:auto;display:block;border-radius:18px">
<defs><linearGradient id="atbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg.bg[0]}"/><stop offset="1" stop-color="${bg.bg[1]}"/></linearGradient></defs><rect width="300" height="450" fill="url(#atbg)"/>${bg.d}
<ellipse cx="150" cy="404" rx="62" ry="9" fill="#000" opacity=".12"/>${back}
<path d="M135 250h13l-2 144h-10zM152 250h13l-1 144h-10z" fill="${skin}"/>
<path d="M130 166q-14 6-20 48l-12 62q6 8 12 1l18-60 10-30zM170 166q14 6 20 48l12 62q-6 8-12 1l-18-60-10-30z" fill="${skin}"/>
<rect x="141" y="140" width="18" height="24" rx="8" fill="${skin}"/><path d="M129 160q21 14 42 0l6 74h-54z" fill="${skin}"/>
<ellipse cx="150" cy="108" rx="33" ry="40" fill="${skin}"/>
<g fill="#3a2630"><ellipse cx="137" cy="112" rx="4.5" ry="6"/><ellipse cx="163" cy="112" rx="4.5" ry="6"/></g><g fill="#fff"><circle cx="138.5" cy="110" r="1.7"/><circle cx="164.5" cy="110" r="1.7"/></g>
<g fill="#ff8fa8" opacity=".5"><circle cx="129" cy="124" r="6"/><circle cx="171" cy="124" r="6"/></g><path d="M141 130q9 8 18 0" fill="none" stroke="#b4485c" stroke-width="3" stroke-linecap="round"/>
${shoe(141)}${shoe(159)}${g('vestito').d}${front}${g('gioielli')?.d||''}${g('testa')?.d||''}${g('borsa')?.d||''}</svg>`}
