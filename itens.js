/* BrasHist — ilustrações detalhadas dos itens históricos (v2) */
(function(){
const K='#2b1c10';
const S=`stroke="${K}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
const F=`stroke="${K}" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"`;
const T=`stroke="${K}" stroke-width=".8" stroke-linejoin="round" stroke-linecap="round"`;
const sombra=(rx=32,cy=92)=>`<ellipse cx="50" cy="${cy}" rx="${rx}" ry="4.6" fill="#000" opacity=".32"/>`;
const brilho=(x,y,s=4,o=1)=>`<path d="M${x} ${y-s}Q${x+s*.18} ${y-s*.18} ${x+s} ${y}Q${x+s*.18} ${y+s*.18} ${x} ${y+s}Q${x-s*.18} ${y+s*.18} ${x-s} ${y}Q${x-s*.18} ${y-s*.18} ${x} ${y-s}Z" fill="#fff" opacity="${o}"/>`;
const gema=(x,y,r,c1,c2)=>`<g><path d="M${x} ${y-r}L${x+r} ${y}L${x} ${y+r}L${x-r} ${y}Z" fill="${c2}" ${T}/><path d="M${x} ${y-r}L${x+r} ${y}L${x} ${y}Z" fill="${c1}"/><path d="M${x-r} ${y}L${x} ${y+r}L${x} ${y}Z" fill="${c1}" opacity=".6"/><path d="M${x-r*.35} ${y-r*.35}l${r*.25} -${r*.25}" stroke="#fff" stroke-width="${r*.22}" stroke-linecap="round" opacity=".85"/></g>`;
const perola=(x,y,r=1.6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fffaf0" ${T}/><circle cx="${x-r*.35}" cy="${y-r*.35}" r="${r*.35}" fill="#fff"/>`;
const escrita=(x,y,w,n,g=5.2,c="#5b4126")=>Array.from({length:n},(_,i)=>{const L=i%4===3?w*.55:w;let d=`M${x} ${y+i*g}`;for(let k=0;k<L;k+=4)d+=`q1 -${1.2+(k%3)*.4} 2 0t2 0`;return `<path d="${d}" fill="none" stroke="${c}" stroke-width=".9" stroke-linecap="round" opacity=".85"/>`}).join("");
const manchas=(l)=>l.map(([x,y,r,o])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.7}" fill="#a0783e" opacity="${o||.18}"/>`).join("");
const grao=(x,y,w,h,n=5,c="#5a3416")=>Array.from({length:n},(_,i)=>{const yy=y+(i+.5)*h/n;return `<path d="M${x+2} ${yy}q${w*.25} -2 ${w*.5} 0t${w*.5-4} 0" fill="none" stroke="${c}" stroke-width=".7" opacity=".55"/>`}).join("");
const selo=(x,y,r=7,f="url(#ia-verm)",emb="cruz")=>`<g><path d="M${x-3} ${y+r-2}l-3.5 ${r+3} 4.2-2 2.2 4.2 1.8-${r+3}M${x+3} ${y+r-2}l3.5 ${r+3}-4.2-2-2.2 4.2-1.8-${r+3}" fill="${f}" ${F}/><path d="M${x} ${y-r-1}q${r*.6} .8 ${r*.75} ${r*.35}q${r*.55} ${r*.45} ${r*.3} ${r*.95}q.3 ${r*.6} -.4 ${r*.9}q-${r*.4} ${r*.55} -${r} ${r*.6}q-${r*.6} -.1 -${r*.9} -${r*.55}q-${r*.5} -${r*.45} -${r*.3} -${r}q-.2 -${r*.6} ${r*.35} -${r*.95}q${r*.35} -${r*.3} ${r*.95} -.35Z" fill="${f}" ${S}/><circle cx="${x}" cy="${y}" r="${r*.62}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="1"/>${emb==="cruz"?`<path d="M${x} ${y-r*.42}v${r*.84}M${x-r*.42} ${y}h${r*.84}" stroke="#fff" stroke-opacity=".55" stroke-width="${r*.22}" stroke-linecap="round"/>`:`<circle cx="${x}" cy="${y}" r="${r*.25}" fill="#fff" opacity=".5"/>`}<path d="M${x-r*.55} ${y-r*.5}q${r*.3} -${r*.3} ${r*.6} -${r*.35}" stroke="#fff" stroke-width="1" opacity=".7" fill="none" stroke-linecap="round"/></g>`;
const fio=(d,w=4)=>`<path d="${d}" fill="none" stroke="${K}" stroke-width="${w+2}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="url(#ia-ouro)" stroke-width="${w}" stroke-linecap="round"/>`;
const mastro=`<path d="M22 14V92" stroke="${K}" stroke-width="5.4" stroke-linecap="round"/><path d="M22 14V92" stroke="url(#ia-madH)" stroke-width="3.4" stroke-linecap="round"/><path d="M22 3l3.2 6-3.2 4-3.2-4Z" fill="url(#ia-ouro)" ${F}/><circle cx="22" cy="13.5" r="2.6" fill="url(#ia-ouro)" ${F}/>`;
/* bandeira ondulada com sombreamento e franja */
const bandeira=(corpo,id)=>`${sombra(24)}${mastro}<clipPath id="ia-cl${id}"><path d="M24 16C36 10 46 22 58 16S78 11 86 15V55C76 51 68 60 56 56S36 50 24 57Z"/></clipPath>
<g clip-path="url(#ia-cl${id})">${corpo}<path d="M24 10C36 4 46 16 58 10S78 5 86 9V62H24Z" fill="url(#ia-dobra)"/></g>
<path d="M24 16C36 10 46 22 58 16S78 11 86 15V55C76 51 68 60 56 56S36 50 24 57Z" fill="none" ${S}/>
<path d="M86 15V55" stroke="url(#ia-ouro)" stroke-width="3" stroke-dasharray="1.2 1.3"/><path d="M24 18v2M24 26v2" stroke="${K}" stroke-width="1"/>
<path d="M22 22q4 14 -1 24q-2 4 1 8" fill="none" stroke="url(#ia-ouro)" stroke-width="1.6"/><path d="M21 54l-2 6h4Z" fill="url(#ia-ouro)" ${T}/>`;
const DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="ia-ouro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c2"/><stop offset=".35" stop-color="#ffd84a"/><stop offset=".7" stop-color="#e0a415"/><stop offset="1" stop-color="#8f5d06"/></linearGradient>
<linearGradient id="ia-ouroH" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1a0"/><stop offset=".3" stop-color="#f6c832"/><stop offset=".55" stop-color="#ffe680"/><stop offset=".8" stop-color="#d99a12"/><stop offset="1" stop-color="#8a5806"/></linearGradient>
<linearGradient id="ia-prata" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#c9d2dc"/><stop offset=".7" stop-color="#eef2f6"/><stop offset="1" stop-color="#7d8895"/></linearGradient>
<linearGradient id="ia-perg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6dc"/><stop offset=".6" stop-color="#f1dcaa"/><stop offset="1" stop-color="#d6b273"/></linearGradient>
<radialGradient id="ia-pergR" cx=".5" cy=".45" r=".7"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#7a5320" stop-opacity=".35"/></radialGradient>
<linearGradient id="ia-rolo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9b77a"/><stop offset=".35" stop-color="#fff4d6"/><stop offset=".6" stop-color="#ead1a0"/><stop offset="1" stop-color="#a77c3e"/></linearGradient>
<linearGradient id="ia-verm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a55"/><stop offset=".5" stop-color="#d0261c"/><stop offset="1" stop-color="#7a0f0b"/></linearGradient>
<radialGradient id="ia-veludo" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#ff5a4a"/><stop offset=".55" stop-color="#b3141a"/><stop offset="1" stop-color="#5c060a"/></radialGradient>
<linearGradient id="ia-pedra" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3ede0"/><stop offset=".6" stop-color="#cbbfa6"/><stop offset="1" stop-color="#93866c"/></linearGradient>
<linearGradient id="ia-rocha" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e0b183"/><stop offset=".55" stop-color="#a87346"/><stop offset="1" stop-color="#5e3b1d"/></linearGradient>
<linearGradient id="ia-mad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c88a50"/><stop offset=".5" stop-color="#9a5f2c"/><stop offset="1" stop-color="#5c3616"/></linearGradient>
<linearGradient id="ia-madH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6e4421"/><stop offset=".45" stop-color="#c88a50"/><stop offset="1" stop-color="#5c3616"/></linearGradient>
<linearGradient id="ia-aco" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7b8693"/><stop offset=".42" stop-color="#ffffff"/><stop offset=".55" stop-color="#d7dee6"/><stop offset="1" stop-color="#6b7683"/></linearGradient>
<linearGradient id="ia-ferro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b6bec7"/><stop offset=".5" stop-color="#6d757e"/><stop offset="1" stop-color="#3b4148"/></linearGradient>
<linearGradient id="ia-azul" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a7ee0"/><stop offset=".5" stop-color="#1f4aa8"/><stop offset="1" stop-color="#0f2458"/></linearGradient>
<linearGradient id="ia-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fbef5"/><stop offset=".7" stop-color="#cfeaff"/><stop offset="1" stop-color="#fff3d6"/></linearGradient>
<linearGradient id="ia-mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5cc3ee"/><stop offset="1" stop-color="#155c93"/></linearGradient>
<linearGradient id="ia-verde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5d96a"/><stop offset=".6" stop-color="#5f9a2e"/><stop offset="1" stop-color="#3a6517"/></linearGradient>
<linearGradient id="ia-creme" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3dc"/><stop offset=".6" stop-color="#ead2a6"/><stop offset="1" stop-color="#bf9a66"/></linearGradient>
<linearGradient id="ia-cobre" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a3a12"/><stop offset=".45" stop-color="#e5915a"/><stop offset="1" stop-color="#6b300d"/></linearGradient>
<linearGradient id="ia-couro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a6bd0"/><stop offset=".55" stop-color="#173c8f"/><stop offset="1" stop-color="#0a1d4a"/></linearGradient>
<linearGradient id="ia-vidro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3f8f86"/><stop offset=".4" stop-color="#bff3e8"/><stop offset="1" stop-color="#2e6e66"/></linearGradient>
<linearGradient id="ia-dobra" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".18" stop-color="#fff" stop-opacity=".22"/><stop offset=".34" stop-color="#000" stop-opacity=".16"/><stop offset=".55" stop-color="#fff" stop-opacity=".2"/><stop offset=".75" stop-color="#000" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/></linearGradient>
<radialGradient id="ia-luz" cx=".35" cy=".3" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<pattern id="ia-telha" width="4" height="3" patternUnits="userSpaceOnUse"><path d="M0 3q2-3 4 0" fill="none" stroke="#7a3a18" stroke-width=".6"/></pattern>
<pattern id="ia-calc" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".7" fill="#000" opacity=".15"/></pattern>
</defs></svg>`;
const A={
/* Bahia — Carta de Pero Vaz de Caminha */
BA:`${sombra(34)}<path d="M23 20h54v60H23Z" fill="url(#ia-perg)" ${S}/><path d="M23 20h54v60H23Z" fill="url(#ia-pergR)"/>${manchas([[34,60,5],[66,34,4,.12],[58,72,3]])}
<text x="50" y="29.5" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="5.2" fill="#5b3a17">Senhor,</text>${escrita(28,35,42,8)}<path d="M50 76q6-5 11-1t9-3" fill="none" stroke="#5b3a17" stroke-width="1"/>
<rect x="16" y="11" width="68" height="12" rx="6" fill="url(#ia-rolo)" ${S}/><rect x="16" y="77" width="68" height="12" rx="6" fill="url(#ia-rolo)" ${S}/>
<g ${F} fill="url(#ia-ouro)"><ellipse cx="16" cy="17" rx="3.4" ry="6"/><ellipse cx="84" cy="17" rx="3.4" ry="6"/><ellipse cx="16" cy="83" rx="3.4" ry="6"/><ellipse cx="84" cy="83" rx="3.4" ry="6"/></g><g fill="#8f5d06"><circle cx="16" cy="17" r="1.3"/><circle cx="84" cy="17" r="1.3"/><circle cx="16" cy="83" r="1.3"/><circle cx="84" cy="83" r="1.3"/></g>
<path d="M20 15h60M20 81h60" stroke="#fff" stroke-opacity=".55" stroke-width="1.2"/>
${selo(35,68,7.5)}
<g transform="translate(22 -2) rotate(28 40 52)"><path d="M38 20q9 14 4 46l-2 1q-6-30 -2-47Z" fill="#fbfbfb" ${F}/><path d="M39 22q5 14 2.5 44" fill="none" stroke="#9aa" stroke-width=".7"/><path d="M40 28l-4 3M40.5 34l-4.5 3M41 40l-4.5 3M41 46l-4 3M41.3 52l-3.5 3M40 28l3.6 1M40.5 34l3.6 1M41 40l3.4 1" stroke="#c6ccd2" stroke-width=".6"/><path d="M40 66l.6 8-1.6-1Z" fill="#2b1c10"/></g>${brilho(80,10,3.2)}`,
/* Sergipe — Praça São Francisco */
SE:`${sombra(38)}<path d="M10 86h80l-4 7H14Z" fill="url(#ia-mad)" ${S}/>${grao(12,86,76,7,2)}<rect x="40" y="88" width="20" height="3.6" rx="1" fill="url(#ia-ouro)" ${T}/>
<path d="M12 86V82h76v4Z" fill="url(#ia-pedra)" ${F}/><rect x="13" y="82" width="74" height="4" fill="url(#ia-calc)"/>
<path d="M20 82V46h46v36Z" fill="#f7f2e6" ${S}/><path d="M66 82V40h14v42Z" fill="#efe7d6" ${S}/>
<path d="M17 47l26-17 26 17Z" fill="#f7f2e6" ${S}/><path d="M22 46l21-13.5L64 46Z" fill="none" stroke="#cfc3a8" stroke-width="1"/>
<path d="M18 47h50" stroke="${K}" stroke-width="1.6"/><circle cx="43" cy="41" r="4" fill="#e9dfc8" ${F}/><path d="M43 37.5v7M39.5 41h7" stroke="#b9a27a" stroke-width=".8"/>
<path d="M17 47q-3-4 1-6M69 47q3-4-1-6" fill="none" stroke="${K}" stroke-width="1.2"/>
<path d="M43 30V20M39 23.5h8" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/>
<path d="M64 40l9-9 9 9Z" fill="url(#ia-mad)" ${S}/><rect x="64" y="40" width="18" height="3" fill="url(#ia-telha)"/><path d="M73 31v-7M70.5 26h5" stroke="${K}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M69 51a4 4 0 0 1 8 0v7h-8Z" fill="#3a2a1c" ${F}/><path d="M73 52v3" stroke="url(#ia-ouro)" stroke-width="2"/><path d="M71.5 55.5h3" stroke="url(#ia-ouro)" stroke-width="2.2" stroke-linecap="round"/>
<path d="M35 82V69a8 8 0 0 1 16 0V82Z" fill="url(#ia-mad)" ${S}/><path d="M43 61V82M37 72h4M45 72h4" stroke="#4a2b10" stroke-width="1"/>
<g fill="#3d6fc8" ${F}><path d="M25 57a3 3 0 0 1 6 0v7h-6Z"/><path d="M55 57a3 3 0 0 1 6 0v7h-6Z"/><path d="M70 64a3 3 0 0 1 6 0v6h-6Z"/></g><path d="M26 59h4M56 59h4M71 66h4" stroke="#fff" stroke-opacity=".5" stroke-width=".8"/>
<path d="M20 62h46M20 50h46" stroke="#d9ccb0" stroke-width=".8"/>
<g><path d="M10 82q2-14 1-22" stroke="#6e4421" stroke-width="1.8" fill="none"/><path d="M11 60q-6-1-9 3M11 60q5-3 9 0M11 60q-4-5-8-5M11 60q2-6 7-6" fill="none" stroke="#3f7d22" stroke-width="2.2" stroke-linecap="round"/></g>${brilho(86,22,3)}`,
/* Alagoas — Mapa da Serra da Barriga */
AL:`${sombra(36)}<path d="M12 21l3 2 2-2 3 2L38 17l24 6 24-5-1 3 2 2-1 3V80l-24 5-24-6-24 5 1-3-2-2 1-3Z" fill="url(#ia-perg)" ${S}/><path d="M12 21L38 17l24 6 24-5V80l-24 5-24-6-24 5Z" fill="url(#ia-pergR)"/>
<path d="M38 17V79M62 23V85" stroke="#c39a5a" stroke-width="1.2"/><path d="M38 17V79" stroke="#fff" stroke-opacity=".5" stroke-width=".8" transform="translate(1 0)"/>
<path d="M70 30q6 20 -4 34t-2 18" fill="none" stroke="#3d7fc0" stroke-width="2.4" stroke-linecap="round"/><path d="M70 30q6 20 -4 34" fill="none" stroke="#bfe3ff" stroke-width=".7"/>
<path d="M18 70L32 46l6 8 9-17 10 14 6-6 9 25Z" fill="url(#ia-verde)" ${F}/><path d="M44 42l3-5 3 5-3 1Z" fill="#f4f8ea"/><path d="M29 51l3-5 3 4" fill="none" stroke="#f4f8ea" stroke-width="1"/>
<g stroke="#2f5216" stroke-width=".7"><path d="M24 64l4-6M30 66l5-8M38 64l5-9M48 63l4-7M56 66l4-6M62 68l3-5"/></g>
<g fill="#2f6e1e" ${T}><path d="M20 78l2.5-5 2.5 5Z"/><path d="M26 80l2.5-5 2.5 5Z"/><path d="M52 76l2.5-5 2.5 5Z"/><path d="M58 79l2.5-5 2.5 5Z"/></g>
<path d="M16 81C26 79 34 72 41 62" fill="none" stroke="#a3201b" stroke-width="1.6" stroke-dasharray="2.4 2"/>
<path d="M43 52l6 6M49 52l-6 6" stroke="#c0281f" stroke-width="2.8" stroke-linecap="round"/><path d="M43 52l6 6M49 52l-6 6" stroke="#ff8a7a" stroke-width=".9" stroke-linecap="round"/>
<rect x="17" y="24" width="18" height="7" rx="1" fill="#f7e8c6" ${T}/><text x="26" y="29.3" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="3.6" fill="#6e4421">PALMARES</text>
<g transform="translate(75 31)"><circle r="7.5" fill="#f7e8c6" ${F}/><circle r="5.6" fill="none" stroke="#b48d4c" stroke-width=".6"/><path d="M0-7L1.6-1.6 0 0-1.6-1.6Z" fill="#a3201b"/><path d="M0 7L1.6 1.6 0 0-1.6 1.6Z" fill="#5b4126"/><path d="M7 0L1.6 1.6 0 0 1.6-1.6ZM-7 0L-1.6-1.6 0 0-1.6 1.6Z" fill="#5b4126"/><path d="M4.4-4.4L1 0 0 0 0-1ZM-4.4 4.4L-1 0 0 0 0 1ZM4.4 4.4L0 1 0 0 1 0ZM-4.4-4.4L0-1 0 0-1 0Z" fill="#b48d4c"/><text y="-8.6" text-anchor="middle" font-family="Georgia,serif" font-size="3" font-weight="700" fill="#5b4126">N</text></g>
<path d="M14 40q6 2 4 8M14 52q4 3 2 8" fill="none" stroke="#5aa0d8" stroke-width="1" opacity=".8"/>${manchas([[56,32,4],[30,40,3,.12]])}`,
/* Pernambuco — Moedas obsidionais */
PE:`${sombra(32)}<g transform="rotate(-14 62 44)"><path d="M48 24h30l4 4v30l-4 4H48l-4-4V28Z" fill="url(#ia-prata)" ${S}/><path d="M51 29h24v28H51Z" fill="none" stroke="#7d8895" stroke-width="1" stroke-dasharray="1 1.4"/><text x="63" y="45" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="10" fill="#5d6773">GWC</text><text x="63" y="54" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="6.5" fill="#5d6773">XII</text></g>
<path d="M18 34h38l5 5v38l-5 5H18l-5-5V39Z" fill="url(#ia-ouroH)" ${S}/><path d="M16 38l2-2h38l3 3v36" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.2"/>
<g fill="#9a6a0a">${Array.from({length:11},(_,i)=>`<circle cx="${20+i*3.4}" cy="38.6" r=".9"/><circle cx="${20+i*3.4}" cy="77.4" r=".9"/>`).join("")}${Array.from({length:11},(_,i)=>`<circle cx="17.6" cy="${41+i*3.4}" r=".9"/><circle cx="56.4" cy="${41+i*3.4}" r=".9"/>`).join("")}</g>
<path d="M21 42h32v32H21Z" fill="none" stroke="#9a6a0a" stroke-width="1"/>
<text x="37" y="57" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="12.5" fill="#6b4300">GWC</text><text x="37" y="57" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="12.5" fill="none" stroke="#ffe680" stroke-width=".35" transform="translate(-.5 -.5)">GWC</text>
<text x="37" y="68.5" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="8.5" fill="#6b4300">1645</text>
<path d="M27 47l2-2h16l2 2" fill="none" stroke="#6b4300" stroke-width=".8"/><path d="M33 71h8" stroke="#6b4300" stroke-width=".8"/>
${brilho(22,40,4)}${brilho(70,26,3,.9)}${brilho(52,78,2.5,.8)}`,
/* Paraíba — Bandeira do NEGO */
PB:bandeira(`<rect x="20" y="8" width="70" height="56" fill="#121212"/><path d="M20 8h24v56H20Z" fill="#d1121b"/><path d="M44 8v56" stroke="#000" stroke-opacity=".3" stroke-width="1"/>
<g transform="rotate(-5 64 36)"><text x="64" y="40" text-anchor="middle" font-family="Arial Black,Impact,Arial,sans-serif" font-weight="900" font-size="13" fill="#000" opacity=".4" transform="translate(.8 .8)">NEGO</text><text x="64" y="40" text-anchor="middle" font-family="Arial Black,Impact,Arial,sans-serif" font-weight="900" font-size="13" fill="#fff">NEGO</text></g>`,"pb"),
/* Rio Grande do Norte — Marco de Touros */
RN:`${sombra(30)}<path d="M20 92q4-6 12-6h36q8 0 12 6Z" fill="#e8cf96" ${F}/><g stroke="#6a8f2c" stroke-width="1.4" stroke-linecap="round"><path d="M24 88l-2-4M26 88l1-5M74 88l2-5M77 89l3-3"/></g>
<rect x="27" y="80" width="46" height="9" rx="2" fill="url(#ia-pedra)" ${S}/><path d="M29 83h42" stroke="#fff" stroke-opacity=".6" stroke-width="1"/>
<path d="M36 80V34h28v46Z" fill="url(#ia-pedra)" ${S}/><path d="M60 36v42" stroke="#fff" stroke-opacity=".45" stroke-width="2.2"/><path d="M38 36v42" stroke="#000" stroke-opacity=".08" stroke-width="2.4"/>
<path d="M34 34h32v-4H34Z" fill="url(#ia-pedra)" ${F}/>
<path d="M45.5 30V8h9v22M38 14h24v8H38Z" fill="url(#ia-pedra)" ${S}/><path d="M50 10v18M41 18h18" stroke="#a3201b" stroke-width="2.6" stroke-linecap="round"/><path d="M50 10v18M41 18h18" stroke="#ff8a7a" stroke-width=".7"/>
<path d="M41 40h18v14q0 8-9 11-9-3-9-11Z" fill="#d1121b" ${F}/><path d="M43.5 42.5h13v11.5q0 6-6.5 8.5-6.5-2.5-6.5-8.5Z" fill="#f7f4ec" ${T}/>
<g fill="#1f4fa0">${[[50,46],[46,51],[54,51],[50,51],[50,56]].map(([x,y])=>`<rect x="${x-1.6}" y="${y-2}" width="3.2" height="4" rx=".6"/>`).join("")}</g>
<g fill="#ffd84a">${[[42,44],[58,44],[42,52],[58,52],[50,63]].map(([x,y])=>`<rect x="${x-1}" y="${y-1}" width="2" height="2"/>`).join("")}</g>
<path d="M42 70h16M44 74h12" stroke="#8e826b" stroke-width="1.4" stroke-linecap="round"/><path d="M40 60q-2 6 1 10M62 48l-3 3 1 4" fill="none" stroke="#8e826b" stroke-width=".8"/>
<path d="M36 78q4-3 7 0t6 0" fill="#6f9a33" ${T}/><path d="M57 34q3 3 7 1" fill="#6f9a33" ${T}/>${brilho(66,12,3)}`,
/* Ceará — Ata da Abolição */
CE:`${sombra(36)}<path d="M26 10h38l9 9v58H26Z" fill="url(#ia-perg)" ${S}/><path d="M26 10h38l9 9v58H26Z" fill="url(#ia-pergR)"/><path d="M64 10v9h9" fill="#dcbc80" ${F}/>
<path d="M33 17h24" stroke="#a3201b" stroke-width=".8"/><text x="49" y="24" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="7" fill="#5b3a17">Liberdade</text><path d="M35 27h28" stroke="#a3201b" stroke-width=".8"/><circle cx="49" cy="27" r="1" fill="#a3201b"/>
${escrita(31,33,36,6,5)}<path d="M33 66q4-4 8 0t6-2M52 66q3-3 6 0t5-1" fill="none" stroke="#3b2a1a" stroke-width=".9"/>
${selo(64,62,6)}
<g transform="translate(12 64)"><path d="M0 8h12v5H0Z" fill="url(#ia-cobre)" ${F}/><path d="M2 8q4-6 8 0" fill="#1c1c24" ${F}/><path d="M8 0l-4 9" stroke="#fafafa" stroke-width="2.4" stroke-linecap="round"/><path d="M8 0l-4 9" stroke="#999" stroke-width=".6"/></g>
<g fill="none" stroke-linecap="round"><g stroke="${K}" stroke-width="5.2"><ellipse cx="30" cy="84" rx="6" ry="4"/><ellipse cx="40" cy="84" rx="4" ry="2.4"/><ellipse cx="62" cy="84" rx="4" ry="2.4"/><ellipse cx="72" cy="84" rx="6" ry="4"/></g><g stroke="url(#ia-ferro)" stroke-width="3.2"><ellipse cx="30" cy="84" rx="6" ry="4"/><ellipse cx="40" cy="84" rx="4" ry="2.4"/><ellipse cx="62" cy="84" rx="4" ry="2.4"/><ellipse cx="72" cy="84" rx="6" ry="4"/></g><path d="M43 83l3-1M59 83l-3-1" stroke="url(#ia-ferro)" stroke-width="3"/></g>
<g stroke="#ffd23f" stroke-width="1.6" stroke-linecap="round"><path d="M51 80v-6M47 81l-3-4M55 81l3-4M51 88v4"/></g>${brilho(51,84,3.4)}`,
/* Piauí — Espada da Batalha do Jenipapo */
PI:`${sombra(34)}<g transform="rotate(-38 50 52)"><path d="M41 18h18v58H41Z" fill="url(#ia-couro)" ${S} transform="translate(8 6)" opacity=".95"/><rect x="49" y="22" width="18" height="6" fill="url(#ia-ouro)" ${F}/><rect x="49" y="72" width="18" height="10" rx="2" fill="url(#ia-ouro)" ${F}/>
<path d="M50 4l6 11v53H44V15Z" fill="url(#ia-aco)" ${S}/><path d="M50 10v56" stroke="#7d8894" stroke-width="1.6"/><path d="M50 10v56" stroke="#fff" stroke-width=".5"/>
<path d="M46.5 30q3.5 3 0 6t0 6 0 6" fill="none" stroke="#9aa6b2" stroke-width=".6"/><path d="M53.5 30q-3.5 3 0 6t0 6 0 6" fill="none" stroke="#9aa6b2" stroke-width=".6"/>
<path d="M30 66q6-4 20-3t20 3q2 4-3 5-9-2-17-2t-17 2q-5-1-3-5Z" fill="url(#ia-ouro)" ${S}/><circle cx="29" cy="68" r="3" fill="url(#ia-ouro)" ${F}/><circle cx="71" cy="68" r="3" fill="url(#ia-ouro)" ${F}/>${gema(50,67,3,"#ff8a7a","#b3141a")}
<rect x="45" y="71" width="10" height="17" rx="2.5" fill="url(#ia-mad)" ${S}/><path d="M45 74l10 2M45 77.5l10 2M45 81l10 2M45 84.5l10 2" stroke="url(#ia-ouro)" stroke-width="1.1"/>
<path d="M50 88q-7 0-6 5 1 4 6 4t6-4q1-5-6-5Z" fill="url(#ia-ouro)" ${S}/><circle cx="50" cy="92.5" r="1.8" fill="#b3141a" ${T}/></g>${brilho(26,20,4)}${brilho(36,30,2.4,.8)}`,
/* Maranhão — Azulejo */
MA:`${sombra(34)}<path d="M18 18h66l-2 2v64l-2 2H18Z" fill="#c9d4e6" ${F}/><rect x="14" y="14" width="68" height="68" rx="3" fill="#f8f5ee" ${S}/>
<rect x="18" y="18" width="60" height="60" fill="none" stroke="#1d4a9a" stroke-width="2.2"/><rect x="20.5" y="20.5" width="55" height="55" fill="none" stroke="#1d4a9a" stroke-width=".7"/>
<g fill="#1d4a9a">${[[18,18,0],[78,18,90],[78,78,180],[18,78,270]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0h15a15 15 0 0 1-15 15Z"/><path d="M3 3h7a7 7 0 0 1-7 7Z" fill="#f8f5ee"/><circle cx="4.6" cy="4.6" r="1.6"/><path d="M15 0q2 5 -3 9M0 15q5 2 9-3" fill="none" stroke="#1d4a9a" stroke-width="1.2"/></g>`).join("")}</g>
<g transform="translate(48 48)">${[0,45,90,135,180,225,270,315].map(r=>`<path transform="rotate(${r})" d="M0-3q-4-6 0-15 4 9 0 15Z" fill="${r%90?"#5d86cf":"#1d4a9a"}" ${T}/>`).join("")}<circle r="5" fill="#f8f5ee" stroke="#1d4a9a" stroke-width="1.4"/><circle r="2.6" fill="#e3a71c" ${T}/>${[0,90,180,270].map(r=>`<circle transform="rotate(${r})" cy="-23" r="1.6" fill="#1d4a9a"/><path transform="rotate(${r+45})" d="M0-22l2 3-2 3-2-3Z" fill="#e3a71c"/>`).join("")}</g>
<path d="M60 22l4 6-2 4M24 66l5 2" fill="none" stroke="#9aa5b6" stroke-width=".5"/>
<path d="M17 17h30q-20 6-28 26Z" fill="#fff" opacity=".35"/>${brilho(26,22,3.5)}`,
/* Pará — Urna marajoara */
PA:`${sombra(30)}<path d="M37 12h26l-1.5 9q17 9 16 32-1 25-27 31-26-6-27-31-1-23 16-32Z" fill="url(#ia-creme)" ${S}/><path d="M37 12h26" stroke="${K}" stroke-width="2"/><path d="M38 21h24" stroke="${K}" stroke-width="1.4"/>
<path d="M30 30q20 8 40 0" fill="none" stroke="#2b1c10" stroke-width="1.6"/><path d="M24 58q26 9 52 0" fill="none" stroke="#2b1c10" stroke-width="1.6"/><path d="M27 70q23 8 46 0" fill="none" stroke="#9b3b1c" stroke-width="2"/>
<g fill="#9b3b1c" ${T}><path d="M42 34q8-3 16 0v4q-8-2-16 0Z"/></g>
<g><path d="M40 38q-4 2-2 7 3 2 6 0 2-5-4-7Z" fill="#9b3b1c"/><path d="M60 38q4 2 2 7-3 2-6 0-2-5 4-7Z" fill="#9b3b1c"/><circle cx="41" cy="42" r="1.6" fill="#f7ead2"/><circle cx="59" cy="42" r="1.6" fill="#f7ead2"/></g>
<path d="M50 41v7l-2 2h4" fill="none" stroke="#9b3b1c" stroke-width="1.4"/><path d="M46 52q4 2 8 0" fill="none" stroke="#2b1c10" stroke-width="1.2"/>
<path d="M30 40q-6 4-4 12M70 40q6 4 4 12" fill="none" stroke="#9b3b1c" stroke-width="2.2"/><path d="M34 46q-3 3-1 7M66 46q3 3 1 7" fill="none" stroke="#2b1c10" stroke-width="1"/>
<path d="M26 63l4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4" fill="none" stroke="#9b3b1c" stroke-width="1.6"/>
<g fill="none" stroke="#2b1c10" stroke-width="1"><path d="M34 75q0-4 4-4t4 4-4 4"/><path d="M48 77q0-4 4-4t4 4-4 4"/><path d="M62 75q0-4-4-4"/></g>
<path d="M22 46q-5 0-5 5t5 5M78 46q5 0 5 5t-5 5" fill="url(#ia-creme)" ${F}/>
<path d="M33 26q-4 18 2 46" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" stroke-linecap="round"/><path d="M58 64l3 5-2 4" fill="none" stroke="#8a6a46" stroke-width=".6"/>${brilho(38,24,2.6,.9)}`,
/* Amapá — Fortaleza de São José */
AP:`${sombra(40,93)}<ellipse cx="50" cy="56" rx="46" ry="34" fill="url(#ia-mar)" ${F}/><g stroke="#e9f8ff" stroke-width=".9" fill="none" opacity=".7"><path d="M10 64q4-2 8 0M80 46q4-2 8 0M76 78q4-2 8 0M14 44q3-2 6 0"/></g>
<path d="M50 20l10 13h13v12l14 11-14 11v12H60l-10 13-10-13H27V67L13 56l14-11V33h13Z" fill="#8f8371" ${F} transform="translate(0 3)"/>
<path d="M50 20l10 13h13v12l14 11-14 11v12H60l-10 13-10-13H27V67L13 56l14-11V33h13Z" fill="url(#ia-pedra)" ${S}/>
<path d="M50 25l8 10h11v10l11 11-11 11v10H58l-8 10-8-10H31V67L20 56l11-11V35h11Z" fill="none" stroke="#a69a82" stroke-width=".8"/>
<rect x="36" y="42" width="28" height="28" fill="url(#ia-verde)" ${F}/><rect x="36" y="42" width="28" height="28" fill="url(#ia-calc)"/>
<g ${F}><rect x="39" y="45" width="11" height="7" fill="#f7f2e6"/><rect x="52" y="59" width="10" height="8" fill="#f7f2e6"/><rect x="39" y="60" width="9" height="7" fill="#f7f2e6"/></g><g fill="url(#ia-telha)"><rect x="39" y="45" width="11" height="2.4"/><rect x="52" y="59" width="10" height="2.4"/><rect x="39" y="60" width="9" height="2.4"/></g><path d="M39 45h11M52 59h10M39 60h9" stroke="#b5532e" stroke-width="2.4"/>
<g fill="#2b2b2b">${[[50,24,0],[84,56,90],[50,88,180],[16,56,270]].map(([x,y,r])=>`<rect x="${x-1}" y="${y}" width="2" height="5" rx=".8" transform="rotate(${r} ${x} ${y})"/>`).join("")}</g>
<path d="M50 50V32" stroke="${K}" stroke-width="1.2"/><path d="M50 32q5-2 9 0v6q-4-2-9 0Z" fill="#1d4a9a" ${T}/><circle cx="54.5" cy="35" r="1.3" fill="#fff"/>
<g ${T}><path d="M78 78q3 2 7 0l-1 2h-5Z" fill="url(#ia-mad)"/><path d="M81 78v-5l3 3Z" fill="#fff"/></g>${brilho(84,24,3)}`,
/* Roraima — Pedra Pintada */
RR:`${sombra(40)}<path d="M10 86Q6 54 24 38 42 20 66 24 90 32 92 86Z" fill="url(#ia-rocha)" ${S}/><path d="M14 70q20-6 40 0t36-4M12 58q18-4 34 0M60 40q14 0 24 8" fill="none" stroke="#6e4421" stroke-width=".8" opacity=".6"/>
<path d="M22 44q14-16 34-18" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3.2" stroke-linecap="round"/>
<path d="M66 72q6-8 14-2l1 16H64Z" fill="#3a2414" ${F}/>
<g fill="none" stroke="#a3201b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="48" r="5.5"/><path d="M32 41v-3M32 58v-3M25 48h-3M42 48h-3M27 43l-2-2M37 53l2 2M37 43l2-2M27 53l-2 2"/>
<path d="M52 42v13M46 47l6-3 6 3M52 55l-4 7M52 55l4 7"/><circle cx="52" cy="39" r="2.2" fill="#a3201b"/>
<path d="M60 44v11M56 48l4-2 4 2M60 55l-3 6M60 55l3 6"/><circle cx="60" cy="41.5" r="1.9" fill="#a3201b"/>
<path d="M70 46c0-7 11-7 11 0s-8 6-8 1 4-3 4 0"/><path d="M22 66h12M40 70l4-4 4 4 4-4 4 4 4-4 4 4"/>
<path d="M24 74q4-3 8 0l4-2v4M38 78q6-4 12 0"/></g><circle cx="46" cy="60" r="1.2" fill="#a3201b"/><circle cx="49" cy="60" r="1.2" fill="#a3201b"/>
<g stroke="#5f9a2e" stroke-width="1.8" stroke-linecap="round" fill="none"><path d="M12 86q-2-8 2-12M15 86q2-7 6-9M88 86q2-8-2-12M85 86q-1-6-5-8"/></g>${brilho(70,22,3)}`,
/* Amazonas — Ingresso do Teatro Amazonas */
AM:`${sombra(40)}<path d="M8 26h58a4 4 0 0 0 8 0h18v48H74a4 4 0 0 0-8 0H8Z" fill="#f6e7c4" ${S}/><path d="M8 26h58a4 4 0 0 0 8 0h18v48H74a4 4 0 0 0-8 0H8Z" fill="url(#ia-pergR)"/>
<path d="M12 30h52v40H12Z" fill="none" stroke="#a3201b" stroke-width="1"/><path d="M14 32h48v36H14Z" fill="none" stroke="#c9a15a" stroke-width=".6" stroke-dasharray="1 1"/>
<g fill="url(#ia-ouro)" ${T}>${[[12,30],[64,30],[12,70],[64,70]].map(([x,y])=>`<path d="M${x} ${y-3}l3 3-3 3-3-3Z"/>`).join("")}</g>
<path d="M70 30v40" stroke="#b48d4c" stroke-width="1.2" stroke-dasharray="2 2"/>
<rect x="20" y="52" width="36" height="12" fill="#f4dbd0" ${F}/><path d="M20 52h36" stroke="${K}" stroke-width="1.4"/>
<g fill="#fff" ${T}>${[23,29,35,41,47,53].map(x=>`<rect x="${x-1}" y="54" width="2" height="9"/>`).join("")}</g><path d="M18 64h40" stroke="${K}" stroke-width="1.4"/>
<path d="M24 52a14 15 0 0 1 28 0Z" fill="#f2c300" ${F}/><path d="M30 52a8 15 0 0 1 16 0Z" fill="#1e8a3a" ${T}/><path d="M35.5 52a2.5 15 0 0 1 5 0Z" fill="#0b5fb4" ${T}/>
<g stroke="#fff" stroke-width=".5" opacity=".7"><path d="M27 46h22M25 49h26M30 42h16"/></g><path d="M38 37v-4M36 34h4" stroke="${K}" stroke-width="1.2"/><circle cx="38" cy="36.6" r="1.4" fill="url(#ia-ouro)" ${T}/>
<text x="38" y="35" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="0" fill="#000">.</text>
<text x="38" y="69.5" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="4" textLength="36" lengthAdjust="spacingAndGlyphs" fill="#7a1a12">TEATRO AMAZONAS</text>
<text x="82" y="52" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="8.5" fill="#8e1410" transform="rotate(-90 82 50)">1896</text><text x="86.5" y="52" text-anchor="middle" font-family="Georgia,serif" font-size="3.4" fill="#6e4421" transform="rotate(-90 86.5 50)">Nº 0001</text>
<g transform="rotate(-18 58 38)"><circle cx="58" cy="38" r="6.5" fill="none" stroke="#3d6fc8" stroke-width="1" opacity=".75"/><text x="58" y="39.4" text-anchor="middle" font-family="Arial" font-weight="900" font-size="3.4" fill="#3d6fc8" opacity=".8">PAGO</text></g>${brilho(14,22,3)}`,
/* Acre — Tratado de Petrópolis */
AC:`${sombra(38)}<path d="M14 18h34v66H14Z" fill="url(#ia-perg)" ${S}/><path d="M52 18h34v66H52Z" fill="url(#ia-perg)" ${S}/><path d="M48 18q2 2 4 0v66q-2-2-4 0Z" fill="#c9a15a" ${F}/><path d="M14 18h72v66H14Z" fill="url(#ia-pergR)"/>
<text x="31" y="27" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="4.4" textLength="22" lengthAdjust="spacingAndGlyphs" fill="#5b3a17">TRATADO DE</text><text x="31" y="33" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="4.4" textLength="24" lengthAdjust="spacingAndGlyphs" fill="#5b3a17">PETRÓPOLIS</text><path d="M20 36h22" stroke="#a3201b" stroke-width=".7"/>
${escrita(18,41,26,7,4.8)}${escrita(56,26,26,9,4.8)}<path d="M57 70q4-5 8-1t6-2M71 74q3-4 7-1" fill="none" stroke="#1c2a5a" stroke-width="1"/>
<path d="M50 52L50 92" stroke="#007a3d" stroke-width="2.2"/><path d="M48 52v38" stroke="#f2c300" stroke-width="2.2"/><path d="M46 52v36" stroke="#d1121b" stroke-width="2.2"/><path d="M52 52v40" stroke="#1d9f4a" stroke-width="2"/><path d="M54 52v36" stroke="#f2c300" stroke-width="2"/>
${selo(50,54,7.5,"url(#ia-ouro)","ponto")}${selo(30,72,5.5)}
<g transform="rotate(-30 72 80)"><rect x="60" y="78" width="26" height="4.4" rx="2.2" fill="#1a1a1a" ${T}/><rect x="70" y="78" width="3" height="4.4" fill="url(#ia-ouro)"/><path d="M86 78.2l5 2-5 2Z" fill="url(#ia-ouro)" ${T}/></g>${brilho(84,14,3)}`,
/* Rondônia — Locomotiva da Madeira-Mamoré */
RO:`${sombra(40)}<g ${F}><path d="M6 86L18 76h64l12 10Z" fill="url(#ia-mad)"/></g><path d="M14 82h72M20 79h60" stroke="#4a2b10" stroke-width=".8"/>
<path d="M30 76l-6 11M70 76l6 11" stroke="${K}" stroke-width="3.4"/><path d="M30 76l-6 11M70 76l6 11" stroke="url(#ia-aco)" stroke-width="2"/>
<path d="M22 72h56l6 6H16Z" fill="#c0281f" ${S}/><path d="M26 72l-6 8M74 72l6 8M32 72l-4 8M68 72l4 8M38 72l-2 8M62 72l2 8M44 72v8M56 72v8" stroke="${K}" stroke-width="1"/>
<rect x="24" y="30" width="52" height="42" rx="4" fill="#1d2a24" ${S}/><rect x="24" y="30" width="52" height="6" fill="#34463d"/>
<circle cx="50" cy="52" r="18" fill="url(#ia-ferro)" ${S}/><circle cx="50" cy="52" r="13.5" fill="#2a3530" ${F}/><g fill="url(#ia-ouro)" ${T}>${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<circle cx="${(50+16*Math.cos(a)).toFixed(1)}" cy="${(52+16*Math.sin(a)).toFixed(1)}" r="1.1"/>`}).join("")}</g>
<circle cx="50" cy="52" r="8" fill="#fff3b0" ${F}/><circle cx="50" cy="52" r="5" fill="#fffbe6"/><circle cx="47.5" cy="49.5" r="2" fill="#fff"/>
<rect x="40" y="10" width="20" height="20" rx="2" fill="#1d2a24" ${S}/><path d="M36 10h28v-4H36Z" fill="url(#ia-ouro)" ${F}/><path d="M40 16h20" stroke="url(#ia-ouro)" stroke-width="1.6"/>
<path d="M28 36h6v8h-6ZM66 36h6v8h-6Z" fill="#ffd84a" ${F}/><rect x="42" y="64" width="16" height="6" rx="1" fill="url(#ia-ouro)" ${F}/><text x="50" y="68.6" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="4.4" fill="#5b3a17">1912</text>
<g fill="#e8eef0" opacity=".85"><circle cx="46" cy="4" r="4"/><circle cx="54" cy="2" r="3.4"/><circle cx="60" cy="5" r="2.6"/></g>${brilho(30,24,3)}`,
/* Mato Grosso — Telégrafo da Comissão Rondon */
MT:`${sombra(40)}<path d="M8 66h84l-4 16H12Z" fill="url(#ia-mad)" ${S}/>${grao(12,68,76,12,3)}<path d="M10 66h80" stroke="#e2ad74" stroke-width="1.2"/>
<g fill="url(#ia-ouro)" ${T}><circle cx="14" cy="74" r="1.6"/><circle cx="86" cy="74" r="1.6"/></g>
<g ${S}><rect x="15" y="44" width="12" height="22" rx="3" fill="url(#ia-cobre)"/><rect x="29" y="44" width="12" height="22" rx="3" fill="url(#ia-cobre)"/></g><g stroke="#5a2408" stroke-width=".6">${Array.from({length:8},(_,i)=>`<path d="M15 ${47+i*2.4}h12M29 ${47+i*2.4}h12"/>`).join("")}</g><rect x="13" y="41" width="30" height="4" rx="1" fill="url(#ia-ferro)" ${F}/>
<rect x="56" y="50" width="7" height="16" fill="url(#ia-ouro)" ${F}/><path d="M48 49L85 42l1.2 5.5L49 55Z" fill="url(#ia-ouro)" ${S}/><path d="M50 51l34-6.4" stroke="#fff" stroke-opacity=".6" stroke-width=".9"/>
<path d="M78 46v14" stroke="url(#ia-ouro)" stroke-width="2.4"/><circle cx="78" cy="61" r="2.6" fill="url(#ia-ouro)" ${F}/>
<ellipse cx="86" cy="42" rx="6.5" ry="4" fill="#161616" ${S}/><ellipse cx="86" cy="40.6" rx="6.5" ry="3.4" fill="#2c2c2c" ${F}/><ellipse cx="84" cy="39.6" rx="2.4" ry="1" fill="#fff" opacity=".4"/>
<path d="M44 58h10" stroke="url(#ia-ouro)" stroke-width="2" stroke-linecap="round"/>
<path d="M8 72C2 70 2 56 8 52S6 34 14 30" fill="none" stroke="${K}" stroke-width="1.6"/>
<g transform="translate(14 22)"><path d="M0 8V-2" stroke="${K}" stroke-width="1.2"/><path d="M-4 0q4-6 8 0v3h-8Z" fill="url(#ia-vidro)" ${F}/></g>
<g fill="#ffd23f"><rect x="54" y="30" width="2.6" height="2.6" rx="1.3"/><rect x="59" y="30" width="7" height="2.6" rx="1.3"/><rect x="69" y="30" width="2.6" height="2.6" rx="1.3"/><rect x="74" y="30" width="7" height="2.6" rx="1.3"/></g>${brilho(90,30,3)}`,
/* Mato Grosso do Sul — Medalha */
MS:`${sombra(26)}<path d="M34 6h32l-6 34H40Z" fill="#1e8a3a" ${S}/><path d="M45 6h10l-1.5 34h-7Z" fill="#f2c300"/><path d="M41 6h3l1 34h-2.5ZM56 6h3l-2.5 34H55Z" fill="#fff" opacity=".8"/><path d="M34 6h32l-6 34H40Z" fill="url(#ia-dobra)"/><path d="M34 6h32l-6 34H40Z" fill="none" ${S}/>
<rect x="36" y="36" width="28" height="7" rx="2.5" fill="url(#ia-ouro)" ${S}/><text x="50" y="41.3" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="3.8" fill="#5b3a17">LAGUNA</text>
<path d="M48 43h4v4h-4Z" fill="url(#ia-ouro)" ${F}/>
<circle cx="50" cy="68" r="21" fill="url(#ia-ouroH)" ${S}/><g fill="#9a6a0a">${Array.from({length:28},(_,i)=>{const a=i*Math.PI/14;return `<circle cx="${(50+18.6*Math.cos(a)).toFixed(1)}" cy="${(68+18.6*Math.sin(a)).toFixed(1)}" r=".75"/>`}).join("")}</g>
<circle cx="50" cy="68" r="15.5" fill="url(#ia-ouro)" ${F}/>
<g fill="#4f8a1e" ${T}>${Array.from({length:6},(_,i)=>`<ellipse cx="${37+i*.6}" cy="${78-i*3.4}" rx="1.4" ry="2.6" transform="rotate(${-40+i*10} ${37+i*.6} ${78-i*3.4})"/><ellipse cx="${63-i*.6}" cy="${78-i*3.4}" rx="1.4" ry="2.6" transform="rotate(${40-i*10} ${63-i*.6} ${78-i*3.4})"/>`).join("")}</g>
<path d="M50 56l3.4 7 7.7 1-5.6 5.3 1.4 7.6L50 73.2l-6.9 3.7 1.4-7.6-5.6-5.3 7.7-1Z" fill="#fff3b0" ${F}/><path d="M50 60l1.6 3.4" stroke="#fff" stroke-width="1"/>
<path d="M36 58a16 16 0 0 1 9-7" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>${brilho(66,56,3.6)}${brilho(30,22,2.6,.8)}`,
/* Goiás — Bateia com ouro */
GO:`${sombra(40)}<path d="M8 44Q50 100 92 44Z" fill="url(#ia-mad)" ${S}/><path d="M20 58q30 24 60 0M30 68q20 14 40 0" fill="none" stroke="#5a3416" stroke-width=".9" opacity=".6"/>
<ellipse cx="50" cy="44" rx="42" ry="13.5" fill="#a8703c" ${S}/><ellipse cx="50" cy="44" rx="38" ry="11" fill="none" stroke="#d6a06a" stroke-width="1"/>
<ellipse cx="50" cy="46" rx="34" ry="9" fill="#6e4421"/><ellipse cx="50" cy="47" rx="24" ry="6" fill="#4fa3cc" opacity=".55"/><ellipse cx="46" cy="46" rx="10" ry="2" fill="#fff" opacity=".35"/>
<g ${T} fill="url(#ia-ouroH)"><path d="M42 46l3-3.4 4.6 1 1 3.4-4.4 2.4Z"/><path d="M54 43.4l3.4-1.2 2.4 3-3.4 2.4Z"/><path d="M48 49l2.4-2 2.6 1-1 2.6-3 .2Z"/><circle cx="38" cy="48" r="1.6"/><circle cx="61" cy="48.4" r="1.3"/><circle cx="57" cy="50" r="1"/><circle cx="44" cy="50.6" r="1"/></g>
${brilho(46,44,2.4)}${brilho(57,43,2)}${brilho(39,47,1.6)}
<g transform="translate(76 66)"><path d="M-8 6q0-9 8-10 8 1 8 10 0 6-8 6t-8-6Z" fill="#c8a46a" ${S}/><path d="M-5-3q5 3 10 0" fill="none" stroke="#7a5320" stroke-width="1.6"/><path d="M-6-4h12" stroke="#7a5320" stroke-width="1.4"/><path d="M-6 2q2 6 6 7" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.4"/><g fill="url(#ia-ouro)" ${T}><circle cx="-11" cy="12" r="1.6"/><circle cx="-14" cy="10" r="1.1"/></g></g>${brilho(18,30,3)}`,
/* Tocantins — Constituição de 1988 */
TO:`${sombra(30)}<path d="M28 13h48v72H28Z" fill="#f7f3e6" ${S}/><g stroke="#cfc6ae" stroke-width=".6">${Array.from({length:9},(_,i)=>`<path d="M74 ${18+i*7.4}h3"/>`).join("")}</g>
<path d="M22 10h50v72H22Z" fill="url(#ia-couro)" ${S}/><rect x="22" y="10" width="7" height="72" fill="#0a1d4a" ${F}/><path d="M24 16h3M24 76h3" stroke="url(#ia-ouro)" stroke-width="1.6"/>
<rect x="33" y="15" width="35" height="62" rx="2" fill="none" stroke="url(#ia-ouro)" stroke-width="1.4"/><rect x="35" y="17" width="31" height="58" rx="1" fill="none" stroke="url(#ia-ouro)" stroke-width=".6"/>
<g fill="url(#ia-ouro)">${[[35,17],[66,17],[35,75],[66,75]].map(([x,y])=>`<path d="M${x} ${y-2.5}l2.5 2.5-2.5 2.5-2.5-2.5Z"/>`).join("")}</g>
<g transform="translate(50.5 37)"><circle r="11" fill="none" stroke="url(#ia-ouro)" stroke-width="2"/><circle r="7" fill="#123a8a" stroke="url(#ia-ouro)" stroke-width="1"/><path d="M0-9.5l2.7 5.7 6.2.9-4.5 4.3 1.1 6.2L0 4.6-5.5 7.6l1.1-6.2-4.5-4.3 6.2-.9Z" fill="url(#ia-ouro)"/><g fill="#fff">${[[0,-3],[2,0],[-2,0],[0,2.5],[1,-1.4],[-1.2,1.2]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".55"/>`).join("")}</g>
${Array.from({length:7},(_,i)=>`<ellipse cx="${-12+i*.2}" cy="${8-i*2.6}" rx=".9" ry="1.8" fill="#4f8a1e" transform="rotate(${-30+i*8} ${-12+i*.2} ${8-i*2.6})"/><ellipse cx="${12-i*.2}" cy="${8-i*2.6}" rx=".9" ry="1.8" fill="#c99a2a" transform="rotate(${30-i*8} ${12-i*.2} ${8-i*2.6})"/>`).join("")}</g>
<text x="50.5" y="58" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="4.4" textLength="28" lengthAdjust="spacingAndGlyphs" fill="#ffd84a">CONSTITUIÇÃO</text><text x="50.5" y="63" text-anchor="middle" font-family="Georgia,serif" font-size="2.8" textLength="24" lengthAdjust="spacingAndGlyphs" fill="#ffd84a">DA REPÚBLICA FEDERATIVA</text><text x="50.5" y="71.5" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="7" fill="#ffd84a">1988</text>
<path d="M60 82v10l3-3 3 3V82" fill="#d1121b" ${F}/><path d="M30 12q20 2 40 0" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>${brilho(70,8,3)}`,
/* Distrito Federal — Croqui do Plano Piloto */
DF:`${sombra(40)}<g transform="rotate(-4 50 50)"><rect x="10" y="14" width="78" height="68" rx="1.5" fill="#fbf8f0" ${S}/><path d="M10 14h78v68H10Z" fill="url(#ia-pergR)" opacity=".6"/>
<g stroke="#d8e4f4" stroke-width=".4">${Array.from({length:12},(_,i)=>`<path d="M${14+i*6} 16v64"/>`).join("")}${Array.from({length:10},(_,i)=>`<path d="M12 ${20+i*6.4}h74"/>`).join("")}</g>
<path d="M16 54Q34 70 52 78T86 68" fill="#bfe0f5" opacity=".7"/><path d="M16 54Q34 70 52 78T86 68" fill="none" stroke="#3d7fc0" stroke-width="1" stroke-dasharray="2 1.4"/>
<path d="M18 46Q48 26 80 46" fill="none" stroke="#1d4a9a" stroke-width="2.6" stroke-linecap="round"/><path d="M49 22V70" stroke="#1d4a9a" stroke-width="2.6" stroke-linecap="round"/><path d="M44 70l5-6 5 6Z" fill="#1d4a9a"/>
<g fill="#1d4a9a" opacity=".75">${[24,30,36,42,56,62,68,74].map((x,i)=>`<rect x="${x-2}" y="${44-Math.abs(i<4?3-i:i-4)*2.4}" width="3.4" height="2.4"/>`).join("")}</g><circle cx="49" cy="40" r="2.2" fill="none" stroke="#1d4a9a" stroke-width="1"/>
<text x="15" y="22" font-family="Georgia,serif" font-style="italic" font-size="4.6" fill="#1d4a9a">plano piloto</text><text x="62" y="22" font-family="Georgia,serif" font-style="italic" font-size="3.2" fill="#1d4a9a">L. Costa · 1957</text>
<g transform="translate(78 30)"><circle r="4" fill="none" stroke="#1d4a9a" stroke-width=".6"/><path d="M0-5L1 0 0 5-1 0Z" fill="#1d4a9a"/><text y="-6" text-anchor="middle" font-size="2.6" fill="#1d4a9a">N</text></g>
<circle cx="26" cy="74" r="6" fill="none" stroke="#8a5a2a" stroke-width="1.4" opacity=".35"/></g>
<g transform="rotate(32 66 72)"><rect x="50" y="69" width="36" height="6" rx="1" fill="#f6c21a" ${F}/><path d="M50 69h36" stroke="#fff" stroke-opacity=".5" stroke-width="1"/><path d="M86 69l8 3-8 3Z" fill="#f1d2a8" ${F}/><path d="M92 71.4l2 .6-2 .6Z" fill="#333"/><rect x="45" y="69" width="5" height="6" fill="url(#ia-prata)" ${F}/><rect x="41" y="69" width="4.6" height="6" rx="1.4" fill="#ef8a8a" ${F}/></g>
<g transform="rotate(-8 26 86)"><rect x="8" y="83" width="40" height="5" fill="#e6edf3" ${F}/><g stroke="${K}" stroke-width=".5">${Array.from({length:13},(_,i)=>`<path d="M${10+i*3} 83v${i%2?1.6:2.6}"/>`).join("")}</g></g>`,
/* Minas Gerais — Bandeira da Inconfidência */
MG:bandeira(`<rect x="20" y="8" width="70" height="56" fill="#fbfbf7"/><path d="M55 22L67 43H43Z" fill="#d1121b" ${F}/><path d="M55 26l7.5 13h-15Z" fill="#ff5a4a" opacity=".45"/>
<path id="ia-mgarc" d="M28 42Q55 64 84 42" fill="none"/><text font-family="Georgia,serif" font-size="4" font-weight="900" fill="#1e8a3a"><textPath href="#ia-mgarc" startOffset="50%" text-anchor="middle">LIBERTAS QUÆ SERA TAMEN</textPath></text>`,"mg"),
/* Espírito Santo — Convento da Penha */
ES:`${sombra(42)}<ellipse cx="74" cy="18" rx="9" ry="4" fill="#fff" opacity=".85"/><ellipse cx="66" cy="20" rx="6" ry="3" fill="#fff" opacity=".85"/>
<path d="M6 90Q20 60 40 50 50 46 60 50 80 60 94 90Z" fill="url(#ia-verde)" ${S}/><path d="M30 62q-4 8-10 12M70 62q6 10 12 14" fill="none" stroke="#3f6d1e" stroke-width="1"/>
<path d="M34 56q16-12 32 0l-3 14q-13-4-26 0Z" fill="url(#ia-pedra)" ${S}/><path d="M40 60l2 6M58 58l-2 7M48 58v6" stroke="#8e826b" stroke-width=".8"/>
<path d="M42 66q-6 8-2 20M58 66q4 8 2 20" fill="none" stroke="#e8dcc0" stroke-width="2" stroke-dasharray="2 1.2"/>
<rect x="34" y="34" width="32" height="20" fill="#f7f2e6" ${S}/><path d="M31 35l19-11 19 11Z" fill="url(#ia-mad)" ${S}/><path d="M33 34h34" stroke="${K}" stroke-width="1"/><rect x="33" y="31" width="34" height="3" fill="url(#ia-telha)" opacity=".7"/>
<rect x="58" y="18" width="10" height="17" fill="#f7f2e6" ${S}/><path d="M57 19l6-6 6 6Z" fill="url(#ia-mad)" ${F}/><path d="M63 13V8M61 10h4" stroke="${K}" stroke-width="1.4" stroke-linecap="round"/><path d="M61 22a2 2 0 0 1 4 0v4h-4Z" fill="#3a2a1c"/><circle cx="63" cy="24" r="1" fill="url(#ia-ouro)"/>
<g fill="#3d6fc8" ${T}><path d="M37 40a2.4 2.4 0 0 1 4.8 0v6h-4.8Z"/><path d="M45 40a2.4 2.4 0 0 1 4.8 0v6h-4.8Z"/><path d="M53 40a2.4 2.4 0 0 1 4.8 0v6h-4.8Z"/></g><path d="M47 54v-5a3 3 0 0 1 6 0v5" fill="#6e4421" ${T}/>
<g><path d="M16 84q1-12 -1-18" stroke="#6e4421" stroke-width="1.6" fill="none"/><path d="M15 66q-6 0-8 4M15 66q5-2 8 1M15 66q-3-5-7-4M15 66q2-5 6-5" fill="none" stroke="#2f6e1e" stroke-width="2" stroke-linecap="round"/><path d="M84 84q-1-10 1-15" stroke="#6e4421" stroke-width="1.4" fill="none"/><path d="M85 69q-5 0-7 3M85 69q4-2 7 1M85 69q-2-4-6-4M85 69q2-4 5-4" fill="none" stroke="#2f6e1e" stroke-width="1.8" stroke-linecap="round"/></g>${brilho(30,22,3)}`,
/* Rio de Janeiro — Coroa de D. Pedro II */
RJ:`${sombra(32)}<path d="M18 80h64l-3 8H21Z" fill="#f7f7f2" ${S}/><g fill="#1a1a1a">${[24,32,40,48,56,64,72].map((x,i)=>`<path d="M${x} ${82+(i%2)*2}l1 2-1 1-1-1Z"/>`).join("")}</g>
<path d="M23 64Q20 34 50 25 80 34 77 64Z" fill="url(#ia-veludo)" ${S}/><path d="M30 58q-2-18 14-26" fill="none" stroke="#ff8a7a" stroke-width="1.6" opacity=".5" stroke-linecap="round"/>
${fio("M50 25V64",4.2)}${fio("M25 63Q28 36 50 26",3.6)}${fio("M75 63Q72 36 50 26",3.6)}${fio("M37 64Q37 40 50 26",2.4)}${fio("M63 64Q63 40 50 26",2.4)}
${[[30,48],[33,40],[39,33],[61,33],[67,40],[70,48],[50,36],[50,46],[50,56],[39,50],[61,50]].map(([x,y])=>perola(x,y,1.5)).join("")}
<rect x="18" y="62" width="64" height="18" rx="4" fill="url(#ia-ouro)" ${S}/><path d="M20 65h60M20 77h60" stroke="#8f5d06" stroke-width=".8"/>
${Array.from({length:15},(_,i)=>perola(21+i*4.2,64.2,1.05)).join("")}
${gema(29,71,4,"#7df0a8","#0f7a3e")}${gema(50,71,5,"#ff9a8a","#b3141a")}${gema(71,71,4,"#9ac8ff","#1d4a9a")}${gema(39.5,71,2.4,"#fff","#a9c4d8")}${gema(60.5,71,2.4,"#fff","#a9c4d8")}
<circle cx="50" cy="20" r="6" fill="url(#ia-ouroH)" ${S}/><path d="M44.5 20h11M50 14v12" stroke="#8f5d06" stroke-width=".8"/>
<path d="M50 14V4M45.5 7.6h9" stroke="${K}" stroke-width="4" stroke-linecap="round"/><path d="M50 14V4M45.5 7.6h9" stroke="url(#ia-ouro)" stroke-width="2.2" stroke-linecap="round"/>${gema(50,7.6,1.6,"#fff","#a9c4d8")}
${brilho(80,28,4)}${brilho(22,40,2.8,.85)}${brilho(46,17,2,.9)}`,
/* São Paulo — Quadro Independência ou Morte */
SP:`${sombra(42)}<rect x="6" y="16" width="88" height="68" rx="3" fill="url(#ia-ouroH)" ${S}/><rect x="10" y="20" width="80" height="60" fill="none" stroke="#8f5d06" stroke-width="1"/>
<g fill="url(#ia-ouro)" ${F}>${[[6,16],[94,16],[6,84],[94,84]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/>`).join("")}<path d="M44 16q6-8 12 0ZM44 84q6 8 12 0Z"/></g><g fill="#8f5d06">${[[6,16],[94,16],[6,84],[94,84]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8"/>`).join("")}</g>
<g stroke="#ffe680" stroke-width=".7" opacity=".8">${Array.from({length:10},(_,i)=>`<path d="M${14+i*8} 17.6q2 1 4 0M${14+i*8} 82.4q2-1 4 0"/>`).join("")}</g>
<rect x="14" y="24" width="72" height="52" fill="url(#ia-ceu)" ${F}/>
<path d="M14 54q18-12 34-6t38-6V76H14Z" fill="#8cb85a"/><path d="M14 62q34-8 72 2V76H14Z" fill="#5c8a33"/><path d="M14 70q36-4 72 1V76H14Z" fill="#3f6d1e"/>
<rect x="70" y="44" width="10" height="8" fill="#f7f2e6" ${T}/><path d="M69 44l6-4 6 4Z" fill="#b5532e" ${T}/>
<g fill="#3d2a1a">${[[22,64,.9],[34,62,1],[58,64,1],[66,66,.9]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0c0-4 3-6 6-6l3-4 1.5 3h3l2 3-2 1v5h-2l-1-3h-4.5l-1 3h-2l1-3Z"/><rect x="5" y="-11" width="3" height="5" rx="1"/></g>`).join("")}</g>
<g transform="translate(45 60)"><path d="M0 0c0-5 4-7 7-7l4-4 1.6 3h3.6l2.4 3.6-2.4 1v6h-2.4l-1-3.6h-5.4l-1.2 3.6h-2.4l1.2-3.6Z" fill="#f2f2ee" ${T}/><rect x="6" y="-14" width="3.4" height="6" rx="1" fill="#1d4a9a"/><circle cx="7.7" cy="-15.6" r="1.6" fill="#f1c9a0"/><path d="M9 -13l7-9" stroke="#e9e9e9" stroke-width="1.2" stroke-linecap="round"/></g>
<path d="M14 26h72" stroke="#fff" stroke-opacity=".5" stroke-width="1"/>${brilho(10,20,3.6)}${brilho(88,78,2.6,.9)}`,
/* Paraná — Bilhete da Ferrovia */
PR:`${sombra(40)}<path d="M8 26h58a4 4 0 0 0 8 0h18v48H74a4 4 0 0 0-8 0H8Z" fill="#e3f0dc" ${S}/><path d="M8 26h58a4 4 0 0 0 8 0h18v48H74a4 4 0 0 0-8 0H8Z" fill="url(#ia-pergR)" opacity=".6"/>
<path d="M12 30h52v40H12Z" fill="none" stroke="#2f5a2a" stroke-width="1"/><path d="M70 30v40" stroke="#6a9a62" stroke-width="1.2" stroke-dasharray="2 2"/>
<rect x="15" y="36" width="46" height="24" fill="url(#ia-ceu)" ${T}/><path d="M15 54l8-12 6 6 8-11 8 9 6-6 10 14v4H15Z" fill="#4d7d24"/><path d="M15 56l10-6 10 4 10-6 16 8v4H15Z" fill="#2f5a2a"/>
<path d="M22 52h32" stroke="${K}" stroke-width="1"/><g stroke="${K}" stroke-width=".7">${[24,28,32,36,40,44,48,52].map(x=>`<path d="M${x} 52l1 6M${x} 52l-1 6"/>`).join("")}</g>
<g fill="#1d1d1d"><rect x="27" y="45" width="15" height="6" rx="1"/><rect x="37" y="41" width="5" height="5"/><rect x="29" y="42" width="2.4" height="4"/><rect x="43" y="46" width="7" height="5" rx="1" fill="#7a3a18"/></g><g fill="#888"><circle cx="30" cy="51.6" r="1.6"/><circle cx="35" cy="51.6" r="1.6"/><circle cx="40" cy="51.6" r="1.6"/></g>
<path d="M30 42q-2-4 2-5t2-5" fill="none" stroke="#c9d2dc" stroke-width="2" stroke-linecap="round"/>
<text x="38" y="34.2" text-anchor="middle" font-family="Georgia,serif" font-size="3.8" font-weight="900" textLength="44" lengthAdjust="spacingAndGlyphs" fill="#2f5a2a">PARANAGUÁ · CURITIBA</text>
<text x="38" y="66.5" text-anchor="middle" font-family="Georgia,serif" font-size="3.6" font-weight="700" fill="#2f5a2a">1ª CLASSE · IDA E VOLTA</text>
<text x="82" y="52" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="8.5" fill="#2f5a2a" transform="rotate(-90 82 50)">1885</text>
<circle cx="82" cy="34" r="2.2" fill="#2a2a2a"/>${brilho(14,22,3)}`,
/* Santa Catarina — Fortaleza de Anhatomirim */
SC:`${sombra(42)}<path d="M4 72q24-6 46 0t46 0V90H4Z" fill="url(#ia-mar)" ${F}/><g stroke="#e9f8ff" stroke-width=".9" fill="none" opacity=".8"><path d="M10 80q4-2 8 0M30 86q4-2 8 0M66 84q4-2 8 0M82 78q4-2 8 0"/></g>
<path d="M12 76Q20 56 50 52 80 56 88 76Z" fill="url(#ia-verde)" ${S}/><path d="M14 74q4-4 10-2M76 70q6 0 10 4" fill="none" stroke="#8e826b" stroke-width="2"/>
<path d="M22 64V44h56v20Z" fill="url(#ia-pedra)" ${S}/><rect x="22" y="44" width="56" height="20" fill="url(#ia-calc)"/><path d="M22 52h56" stroke="#a69a82" stroke-width=".7"/>
<g fill="url(#ia-pedra)" ${F}>${[22,30,38,56,64,72].map(x=>`<rect x="${x}" y="39" width="6" height="6"/>`).join("")}</g>
<path d="M44 64V55a6 6 0 0 1 12 0v9" fill="#3a2414" ${F}/><path d="M50 49v4" stroke="${K}" stroke-width="1"/>
<rect x="38" y="26" width="24" height="16" fill="#f7f2e6" ${S}/><path d="M35 27l15-9 15 9Z" fill="url(#ia-mad)" ${S}/><rect x="37" y="24" width="26" height="3" fill="url(#ia-telha)" opacity=".7"/>
<g fill="#3d6fc8" ${T}><rect x="41" y="31" width="4" height="6" rx="1"/><rect x="48" y="31" width="4" height="6" rx="1"/><rect x="55" y="31" width="4" height="6" rx="1"/></g>
<path d="M50 18V6" stroke="${K}" stroke-width="1.2"/><path d="M50 6q5-2 10 0v6q-5-2-10 0Z" fill="#1d4a9a" ${T}/><circle cx="55" cy="9" r="1.4" fill="url(#ia-ouro)"/>
<g fill="#2b2b2b"><rect x="24" y="47" width="5" height="2" rx=".8"/><rect x="71" y="47" width="5" height="2" rx=".8"/></g>
<g><path d="M84 72q-1-10 2-15" stroke="#6e4421" stroke-width="1.4" fill="none"/><path d="M86 57q-5 0-7 3M86 57q4-2 7 1M86 57q-2-4-6-4" fill="none" stroke="#2f6e1e" stroke-width="1.8" stroke-linecap="round"/></g>
<g ${T}><path d="M14 84q3 2 7 0l-1 2h-5Z" fill="url(#ia-mad)"/><path d="M17 84v-5l3 3Z" fill="#fff"/></g>${brilho(86,22,3)}`,
/* Rio Grande do Sul — Bandeira Rio-Grandense */
RS:bandeira(`<rect x="20" y="8" width="70" height="56" fill="#f2c300"/><path d="M20 8h70L20 46Z" fill="#1e8a3a"/><path d="M20 46L90 8v16L20 62Z" fill="#d1121b"/>
<g transform="translate(55 35)"><ellipse rx="8" ry="9.5" fill="#f7f4ec" ${F}/><ellipse rx="5.6" ry="7" fill="#1d4a9a"/><path d="M0-4l1.2 2.6 2.8.3-2 2 .6 2.8L0 2.3-2.6 3.7l.6-2.8-2-2 2.8-.3Z" fill="#ffd84a"/><path d="M-7 6q7 6 14 0" fill="none" stroke="#2f6e1e" stroke-width="1.6"/><path d="M-3 -9.5h6v-2h-6Z" fill="url(#ia-ouro)" ${T}/></g>`,"rs")
};
/* raridade: 0 comum, 1 raro, 2 épico, 3 lendário */
const RAR={BA:3,RJ:3,MG:3,PE:3,AL:2,CE:2,AC:2,DF:2,TO:2,RS:2,SP:2,PA:1,AM:1,AP:1,RN:1,PB:1,PI:1,RO:1,MT:1,SE:0,MA:0,RR:0,MS:0,GO:0,ES:0,PR:0,SC:0};
window.RARIDADES=[["COMUM","#a9b7c9","#3a4658"],["RARO","#47a6ff","#123d6e"],["ÉPICO","#bc6cff","#3e1868"],["LENDÁRIO","#ffbf2e","#6b4200"]];
window.ITEM_RAR=RAR;
let uid=0;
window.itemArte=(uf,cls="")=>{if(!A[uf])return"";uid++;const s=A[uf].replace(/ia-(cl\w+|mgarc)/g,m=>m+"_"+uid);return `<svg class="ia ${cls}" viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`};
const pore=()=>{if(!document.getElementById("ia-ouro"))document.body.insertAdjacentHTML("afterbegin",DEFS)};
if(document.body)pore();else document.addEventListener("DOMContentLoaded",pore);
})();
