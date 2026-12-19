/* BrasHist — música e efeitos sonoros gerados na hora (Web Audio, sem arquivos). */
const SOM=(()=>{
  const L=k=>{try{return localStorage.getItem(k)}catch(e){return null}},G=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
  let ctx=null,mestre,busM,busE,rev,ruido,ligM=L("bnt_musica")!=="0",ligE=L("bnt_efeitos")!=="0";
  let modo=null,tocando=null,passo=0,proxT=0,timer=null,bar=0,ultTique=-1;
  const mf=m=>440*Math.pow(2,(m-69)/12);
  function init(){if(ctx)return ctx;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
    try{ctx=new AC()}catch(e){return null}
    mestre=ctx.createDynamicsCompressor();mestre.threshold.value=-14;mestre.ratio.value=4;mestre.connect(ctx.destination);
    busM=ctx.createGain();busM.gain.value=0;busM.connect(mestre);busE=ctx.createGain();busE.gain.value=ligE?.85:0;busE.connect(mestre);
    const n=ctx.sampleRate;ruido=ctx.createBuffer(1,n,n);const d=ruido.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
    rev=ctx.createConvolver();const ir=ctx.createBuffer(2,n*1.8|0,n);for(let c=0;c<2;c++){const x=ir.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,3)}
    rev.buffer=ir;const rg=ctx.createGain();rg.gain.value=.22;rev.connect(rg);rg.connect(busM);
    document.addEventListener("visibilitychange",()=>{if(!ctx)return;document.hidden?ctx.suspend():ctx.resume()});
    return ctx}
  /* ---------- instrumentos ---------- */
  function env(g,t,a,pico,dec,fim){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(pico,t+a);g.gain.exponentialRampToValueAtTime(fim||0.0001,t+a+dec)}
  function osc(tipo,f,t,dur,dest,vol,a,lp){const o=ctx.createOscillator(),g=ctx.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);env(g,t,a||.005,vol,dur);
    if(lp){const fl=ctx.createBiquadFilter();fl.type="lowpass";fl.frequency.setValueAtTime(lp,t);fl.frequency.exponentialRampToValueAtTime(Math.max(200,lp/5),t+dur);o.connect(fl);fl.connect(g)}else o.connect(g);
    g.connect(dest);o.start(t);o.stop(t+(a||.005)+dur+.05);return o}
  function barulho(t,dur,dest,vol,tipo,f,q){const s=ctx.createBufferSource(),fl=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=ruido;fl.type=tipo||"bandpass";fl.frequency.value=f||6000;fl.Q.value=q||1;
    env(g,t,.002,vol,dur);s.connect(fl);fl.connect(g);g.connect(dest);s.start(t,Math.random()*.5);s.stop(t+dur+.05)}
  function violao(m,t,v){const f=mf(m);[["triangle",1,.5],["sawtooth",1.003,.18]].forEach(([tp,k,vv])=>{const o=osc(tp,f*k,t,1.1,busM,v*vv,.004,2600);});
    const s=ctx.createGain();s.gain.value=.25;osc("triangle",f,t,.9,rev,v*.3,.004,2000)}
  function baixo(m,t,dur){osc("sine",mf(m),t,dur,busM,.32,.01);osc("triangle",mf(m),t,dur*.6,busM,.06,.01,900)}
  function ganza(t,v){barulho(t,.045,busM,.06*v,"highpass",7000,.7)}
  function aro(t){barulho(t,.03,busM,.11,"bandpass",2600,4);osc("sine",1750,t,.03,busM,.05)}
  function surdo(t,v){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(52,t+.25);env(g,t,.004,.42*v,.42);o.connect(g);g.connect(busM);o.start(t);o.stop(t+.5)}
  function tamborim(t,v){osc("square",720,t,.05,busM,.035*v,.002,3000);barulho(t,.03,busM,.05*v,"bandpass",4200,3)}
  function flauta(m,t,dur,v){const o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain(),lfo=ctx.createOscillator(),lg=ctx.createGain();
    o.type="sine";o.frequency.value=mf(m);o2.type="triangle";o2.frequency.value=mf(m)*2;lfo.frequency.value=5.2;lg.gain.value=mf(m)*.006;lfo.connect(lg);lg.connect(o.frequency);
    const g2=ctx.createGain();g2.gain.value=.12;o2.connect(g2);g2.connect(g);o.connect(g);
    g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.07);g.gain.setValueAtTime(v,t+dur*.7);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    g.connect(busM);g.connect(rev);[o,o2,lfo].forEach(x=>{x.start(t);x.stop(t+dur+.05)})}
  function pad(notas,t,dur,v){notas.forEach(m=>{const o=ctx.createOscillator(),g=ctx.createGain(),fl=ctx.createBiquadFilter();o.type="sawtooth";o.frequency.value=mf(m);o.detune.value=(Math.random()-.5)*12;
    fl.type="lowpass";fl.frequency.value=700;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+dur*.35);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.connect(fl);fl.connect(g);g.connect(busM);g.connect(rev);o.start(t);o.stop(t+dur+.05)})}
  /* ---------- músicas ---------- */
  const PROG={maior:[{c:[50,57,60,64,65],b:[38,45]},{c:[43,53,59,64],b:[43,38]},{c:[48,52,55,59,62],b:[36,43]},{c:[45,55,61,65],b:[45,40]}],
    menor:[{c:[45,52,55,60,64],b:[45,40]},{c:[50,54,57,60,64],b:[38,45]},{c:[41,52,57,60,64],b:[41,48]},{c:[40,50,56,59,62],b:[40,47]}]};
  const ESC={maior:[62,64,67,69,72,74,76,79],menor:[64,67,69,71,72,76,79]};
  const ESTILO={menu:{bpm:116,prog:"maior",vol:.5,mel:true},jogo:{bpm:92,prog:"maior",vol:.32,calmo:true},duelo:{bpm:128,prog:"menor",vol:.42,samba:true}};
  let frase=[];
  function agendaPasso(t,st){const E=ESTILO[tocando];if(!E)return;const s16=passo%32,acorde=PROG[E.prog][Math.floor(passo/16)%4],dur16=60/E.bpm/4;
    if(passo%16===0){bar++;if(E.mel&&bar%2===0&&Math.random()<.7){const esc=ESC[E.prog];frase=[];let i=Math.floor(Math.random()*esc.length);for(let k=0;k<4;k++){i=Math.max(0,Math.min(esc.length-1,i+Math.floor(Math.random()*5)-2));frase.push([k*4+(Math.random()<.4?2:0),esc[i]])}}else frase=[]}
    if(E.calmo){if(passo%16===0)pad(acorde.c.slice(1),t,dur16*16,.035);if([0,6,10].includes(passo%16))acorde.c.slice(1).forEach((m,i)=>violao(m,t+i*.018,.09));if(passo%16===0)baixo(acorde.b[0],t,dur16*8);if(passo%4===2)ganza(t,.5);return}
    if([0,3,6,10,13].includes(passo%16)){const v=passo%16===0?.17:.13;acorde.c.slice(1).forEach((m,i)=>violao(m,t+i*.012,v))}
    if([0,6].includes(passo%16))baixo(acorde.b[0],t,dur16*5);if([8,14].includes(passo%16))baixo(acorde.b[1],t,dur16*4);
    ganza(t,s16%4===2?1:.55);if([0,6,12,20,26].includes(s16))aro(t);
    if(E.samba){if(passo%8===0)surdo(t,passo%16===0?.7:1);if([0,3,6,8,11,14].includes(passo%16))tamborim(t,passo%16===0?1:.7)}
    frase.forEach(([p,m])=>{if(p===passo%16)flauta(m,t,dur16*3.6,.07)})}
  function loop(){if(!ctx||!tocando)return;const E=ESTILO[tocando],d=60/E.bpm/4;while(proxT<ctx.currentTime+.18){agendaPasso(proxT,passo);proxT+=d*(passo%2===0?1.04:.96);passo++}}
  function aplicaMusica(){if(!ctx)return;const alvo=ligM?modo:null,t=ctx.currentTime;
    if(alvo===tocando){busM.gain.cancelScheduledValues(t);busM.gain.setTargetAtTime(alvo?ESTILO[alvo].vol*.5:0,t,.3);return}
    busM.gain.cancelScheduledValues(t);busM.gain.setTargetAtTime(0,t,.15);
    setTimeout(()=>{tocando=alvo;passo=0;bar=0;frase=[];proxT=ctx.currentTime+.08;if(!timer)timer=setInterval(loop,40);
      if(alvo)busM.gain.setTargetAtTime(ESTILO[alvo].vol*.5,ctx.currentTime,.4)},450)}
  function destrava(){if(!init())return;if(ctx.state!=="running")ctx.resume();aplicaMusica()}
  ["pointerdown","keydown","touchstart"].forEach(ev=>document.addEventListener(ev,destrava,{capture:true,passive:true}));
  document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("button,.mnCartao,[data-key]");if(b)fx.clique()},true);
  /* ---------- efeitos ---------- */
  const ok=()=>ctx&&ligE&&ctx.state==="running";
  const fx={
    clique(){if(!ok())return;const t=ctx.currentTime;osc("sine",880,t,.05,busE,.12,.002);osc("triangle",1320,t,.03,busE,.04,.002)},
    pino(){if(!ok())return;const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(320,t);o.frequency.exponentialRampToValueAtTime(950,t+.09);env(g,t,.004,.25,.18);o.connect(g);g.connect(busE);o.start(t);o.stop(t+.25);barulho(t+.08,.05,busE,.12,"bandpass",3000,2)},
    confirmar(){if(!ok())return;const t=ctx.currentTime;[72,79].forEach((m,i)=>{osc("triangle",mf(m),t+i*.09,.35,busE,.18,.004);osc("sine",mf(m)*2,t+i*.09,.25,busE,.05,.004)})},
    revelar(p){if(!ok())return;const t=ctx.currentTime+.15,seq=p>=150?[72,76,79,84,88]:p>=80?[72,76,79]:p>=30?[69,72]:[67,63];
      seq.forEach((m,i)=>{osc("triangle",mf(m),t+i*.09,.5,busE,.16,.004);osc("sine",mf(m+12),t+i*.09,.3,busE,.05,.004)});if(p>=150)for(let i=0;i<6;i++)osc("sine",mf(96+Math.floor(Math.random()*8)),t+.45+i*.05,.15,busE,.04,.002)},
    contagem(n){if(!ok())return;const t=ctx.currentTime;if(n>0){osc("square",660,t,.12,busE,.08,.003,3000);osc("sine",660,t,.18,busE,.12,.003)}
      else{osc("square",990,t,.35,busE,.09,.003,4000);osc("sine",1320,t,.4,busE,.1,.003);barulho(t,.35,busE,.12,"highpass",1500,.5)}},
    tique(s){if(!ok()||s===ultTique)return;ultTique=s;const t=ctx.currentTime;osc("sine",s<=3?1500:1200,t,.04,busE,.18,.001);barulho(t,.02,busE,.08,"bandpass",5000,5)},
    dano(){if(!ok())return;const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(170,t);o.frequency.exponentialRampToValueAtTime(45,t+.3);env(g,t,.003,.55,.35);o.connect(g);g.connect(busE);o.start(t);o.stop(t+.4);
      barulho(t,.18,busE,.35,"lowpass",1800,.7);osc("sawtooth",220,t,.12,busE,.08,.002,1500)},
    ko(){if(!ok())return;const t=ctx.currentTime;fx.dano();const o=ctx.createOscillator(),g=ctx.createGain(),fl=ctx.createBiquadFilter();o.type="sawtooth";o.frequency.setValueAtTime(440,t+.15);o.frequency.exponentialRampToValueAtTime(70,t+1.1);
      fl.type="lowpass";fl.frequency.value=1400;env(g,t+.15,.01,.22,1);o.connect(fl);fl.connect(g);g.connect(busE);o.start(t+.15);o.stop(t+1.3);barulho(t+.1,1.2,busE,.12,"lowpass",600,.5)},
    mult(){if(!ok())return;const t=ctx.currentTime;[76,79,84].forEach((m,i)=>osc("square",mf(m),t+i*.06,.12,busE,.05,.002,5000))},
    moeda(){if(!ok())return;const t=ctx.currentTime;osc("square",988,t,.08,busE,.09,.002,6000);osc("square",1319,t+.08,.35,busE,.09,.002,6000);osc("sine",2637,t+.08,.3,busE,.04,.002)},
    encontrado(){if(!ok())return;const t=ctx.currentTime;barulho(t,.4,busE,.15,"bandpass",1200,.6);[60,64,67,72].forEach(m=>osc("sawtooth",mf(m),t+.25,.6,busE,.05,.01,2200))},
    fim(tipo){if(!ok())return;const t=ctx.currentTime+.2;
      const S=tipo==="vitoria"?[[60,0],[64,.14],[67,.28],[72,.42],[72,.7]]:tipo==="derrota"?[[67,0],[66,.25],[65,.5],[64,.75]]:tipo==="empate"?[[67,0],[67,.25],[72,.5]]:[[67,0],[72,.15],[76,.3],[79,.45]];
      S.forEach(([m,d],i)=>{const dur=i===S.length-1?1.1:.3;osc("sawtooth",mf(m),t+d,dur,busE,.08,.01,tipo==="derrota"?1200:2600);osc("triangle",mf(m),t+d,dur,busE,.12,.01)});
      if(tipo==="vitoria")[48,55,60].forEach(m=>osc("sawtooth",mf(m),t+.7,1.2,busE,.05,.02,1500))}};
  return{...fx,
    musica(m){modo=m;if(ctx&&ctx.state==="running")aplicaMusica()},
    ligarMusica(v){ligM=v;G("bnt_musica",v?"1":"0");if(ctx)aplicaMusica()},
    ligarEfeitos(v){ligE=v;G("bnt_efeitos",v?"1":"0");if(ctx)busE.gain.setTargetAtTime(v?.85:0,ctx.currentTime,.05)},
    estado(){return{musica:ligM,efeitos:ligE}}}
})();
