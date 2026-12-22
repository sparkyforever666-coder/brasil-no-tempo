/* BrasHist — avatares 3D (Three.js r149). Carregado antes do script principal.
   Usa, só na hora de desenhar, os globais AV, tom, EST_MAP e avatarSVG do index.html. */
const AVX={
  cabelo:["Careca","Curto","Topete","Longo","Black","Coque","Rabo","Cacheado"],
  barba:["Nenhuma","Bigode","Barba cheia","Cavanhaque"],
  camisa:["Camiseta","Esportiva","Regata","Moletom","Social","Polo","Brasil"],
  calca:["Bermuda","Calça","Saia","Short"],
  corCalca:["#4f7db3","#2f4f7a","#c9b48a","#1f2229","#4a5a35","#7a2f2f","#e8e4da","#8a5a3b"],
  sapato:["Tênis","Bota","Chinelo","Sapato"],
  corSapato:["#f2f2f2","#1f1f24","#c23b3b","#2e5aa8","#8a5a2b","#e0a91c","#1d6b45"],
  oculos:["Nenhum","De grau","Escuros","Brasil","Redondos"],
  chapeu:["Nenhum","Cangaceiro","Coroa","Quepe","Boné","Palha","Cartola","Gorro","Couro"]};
function avNorm(c){c={...c};const h=((c.pele|0)*7+(c.cabelo|0)*3+(c.roupa|0)*5+(c.corCab|0)*11+(c.olhos|0)*13)>>>0;
  if(c.oculos==null)c.oculos=c.acess===1?1:0;
  if(c.chapeu==null)c.chapeu=c.acess>=2?c.acess-1:0;
  if(c.camisa==null)c.camisa=[0,1,5,3,0,4][h%6];
  if(c.calca==null)c.calca=[0,1,0,3,1][h%5];
  if(c.corCalca==null)c.corCalca=h%AVX.corCalca.length;
  if(c.sapato==null)c.sapato=[0,0,1,2,3][(h>>2)%5];
  if(c.corSapato==null)c.corSapato=(h>>1)%AVX.corSapato.length;
  if(c.roupa==null)c.roupa=0;if(c.fundo==null)c.fundo=0;
  return c}

const A3D=(()=>{
  if(!window.THREE)return{ok:false};
  const T=THREE;let R,soft=false;
  // Rasterização reduzida para navegadores sem WebGL. Mesma cena e câmera.
  function cpuRenderer(){
    const cv=document.createElement("canvas"),ctx=cv.getContext("2d"),maps=new WeakMap();
    let dpr=1,img,zbuf;
    function pixels(m){
      if(!m||!m.image||!m.image.getContext)return null;
      let p=maps.get(m);if(p&&p.ver===m.version)return p;
      try{const c=m.image;p=c.getContext("2d").getImageData(0,0,c.width,c.height);p.ver=m.version;maps.set(m,p);return p}catch(_){return null}
    }
    const vp=new T.Matrix4(),mvp=new T.Matrix4(),nm=new T.Matrix3(),v=new T.Vector3(),n=new T.Vector3();
    let buf=new Float32Array(4096*6);
    function draw(obj){
      if(!obj.isMesh)return;
      const geo=obj.geometry,m=obj.material,a=geo.attributes,pt=a.position,idx=geo.index&&geo.index.array;
      if(!pt||!a.normal||!m.color||!m.visible)return;
      const tex=pixels(m.map),base=m.color.clone().convertLinearToSRGB(),alpha=m.opacity;
      const W=cv.width,H=cv.height,out=img.data;
      mvp.multiplyMatrices(vp,obj.matrixWorld);nm.getNormalMatrix(obj.matrixWorld);
      if(buf.length<pt.count*6)buf=new Float32Array(pt.count*6);
      const b=buf;
      for(let i=0,j=0;i<pt.count;i++,j+=6){
        v.fromBufferAttribute(pt,i).applyMatrix4(mvp);
        n.fromBufferAttribute(a.normal,i).applyNormalMatrix(nm);
        b[j]=(v.x+1)*W*.5;b[j+1]=(1-v.y)*H*.5;b[j+2]=v.z;
        b[j+3]=m.isMeshBasicMaterial?1:.72+.32*Math.max(0,-.38*n.x+.66*n.y+.65*n.z)+.16*Math.max(0,n.x-.8*n.z);
        if(tex&&a.uv){b[j+4]=a.uv.getX(i)*(tex.width-1);b[j+5]=(1-a.uv.getY(i))*(tex.height-1)}
      }
      const len=idx?idx.length:pt.count;
      for(let i=0;i<len;i+=3){
        const l=(idx?idx[i]:i)*6,q=(idx?idx[i+1]:i+1)*6,r=(idx?idx[i+2]:i+2)*6;
        const x=b[l],y=b[l+1],ax=b[q]-x,ay=b[q+1]-y,bx=b[r]-x,by=b[r+1]-y,det=ax*by-ay*bx;
        if(Math.abs(det)<.0001||(m.side===0&&det>0))continue;
        const x0=Math.max(0,Math.ceil(Math.min(x,b[q],b[r]))),x1=Math.min(W-1,Math.floor(Math.max(x,b[q],b[r])));
        const y0=Math.max(0,Math.ceil(Math.min(y,b[q+1],b[r+1]))),y1=Math.min(H-1,Math.floor(Math.max(y,b[q+1],b[r+1])));
        for(let Y=y0;Y<=y1;Y++)for(let X=x0;X<=x1;X++){
          const u=((X-x)*by-(Y-y)*bx)/det,w=((Y-y)*ax-(X-x)*ay)/det,h=1-u-w;
          if(u<-.00001||w<-.00001||h<-.00001)continue;
          const z=h*b[l+2]+u*b[q+2]+w*b[r+2],p=Y*W+X,j=p*4;
          if(z>=zbuf[p]||z< -1)continue;
          let R=255,G=255,B=255,A=alpha;
          if(tex){
            const k=4*(Math.round(h*b[l+4]+u*b[q+4]+w*b[r+4])+tex.width*Math.round(h*b[l+5]+u*b[q+5]+w*b[r+5]));
            R=tex.data[k];G=tex.data[k+1];B=tex.data[k+2];A*=tex.data[k+3]/255;
          }
          if(!A)continue;
          const shade=(h*b[l+3]+u*b[q+3]+w*b[r+3])*A;
          out[j]=R*base.r*shade+out[j]*(1-A);out[j+1]=G*base.g*shade+out[j+1]*(1-A);out[j+2]=B*base.b*shade+out[j+2]*(1-A);out[j+3]=255*A+out[j+3]*(1-A);
          if(m.depthWrite)zbuf[p]=z;
        }
      }
    }
    return {domElement:cv,getPixelRatio:()=>dpr,setPixelRatio:x=>dpr=x,setSize(w,h){
      w=Math.round(w*dpr);h=Math.round(h*dpr);if(img&&cv.width===w&&cv.height===h)return;
      cv.width=w;cv.height=h;img=ctx.createImageData(w,h);zbuf=new Float32Array(w*h)
    },render(scene,cam){
      scene.updateMatrixWorld();cam.updateMatrixWorld();vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
      zbuf.fill(2);img.data.fill(0);
      const trans=[];scene.traverseVisible(obj=>{if(obj.material&&obj.material.transparent)trans.push(obj);else draw(obj)});
      trans.forEach(draw);ctx.putImageData(img,0,0)
    }};
  }

  try{R=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15}catch(e){soft=true;R=cpuRenderer()}
  const lin=c=>new T.Color(c).convertSRGBToLinear();
  const matC={};
  function mat(cor,o){o=o||{};const k=cor+"|"+(o.r==null?.62:o.r)+"|"+(o.op||1);if(!o.map&&matC[k])return matC[k];
    const m=new T.MeshStandardMaterial({color:lin(cor),roughness:o.r==null?.62:o.r,metalness:o.m||0,map:o.map||null,transparent:!!o.op,opacity:o.op||1});
    if(!o.map)matC[k]=m;return m}
  const plano=cor=>new T.MeshBasicMaterial({color:lin(cor)});
  function M(geo,m,pos,o){const x=new T.Mesh(geo,m);if(pos)x.position.set(...pos);o=o||{};if(o.rot)x.rotation.set(...o.rot);if(o.esc)x.scale.set(...o.esc);return x}
  const S=(r,a,b)=>new T.SphereGeometry(r,soft?Math.min(18,a||16):a||28,soft?Math.min(14,b||12):b||20);
  const Cap=(r,l,a)=>new T.CapsuleGeometry(r,l,6,a||16);
  const Cil=(a,b,h,n,o)=>new T.CylinderGeometry(a,b,h,n||28,1,!!o);
  const HC=new T.Vector3(0,3.37,0),HR=.8;
  function naCara(x,y,f){const z=Math.sqrt(Math.max(.01,HR*HR-x*x-y*y))*.93;return new T.Vector3(x,y,z+(f||0))}
  function olhando(m){const p=m.position;m.lookAt(p.x*1.7,p.y*1.7,p.z*2.2);return m}
  function canvasTex(w,h,f){const cv=document.createElement("canvas");cv.width=w;cv.height=h;f(cv.getContext("2d"),w,h);const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t}
  const brilhoChao=canvasTex(128,128,(g)=>{const r=g.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,"rgba(255,246,214,.95)");r.addColorStop(.45,"rgba(255,236,190,.45)");r.addColorStop(1,"rgba(255,236,190,0)");g.fillStyle=r;g.fillRect(0,0,128,128)});
  const bandeiraBR=canvasTex(128,96,(g)=>{g.fillStyle="#1a9a3c";g.fillRect(0,0,128,96);g.fillStyle="#f6d21c";g.beginPath();g.moveTo(64,8);g.lineTo(120,48);g.lineTo(64,88);g.lineTo(8,48);g.fill();
    g.fillStyle="#1d3f94";g.beginPath();g.arc(64,48,21,0,7);g.fill();g.strokeStyle="#fff";g.lineWidth=4;g.beginPath();g.arc(64,72,30,-2.3,-0.85);g.stroke();
    g.fillStyle="rgba(0,0,0,.25)";for(let y=0;y<96;y+=6)for(let x=(y/6)%2*3;x<128;x+=6)g.fillRect(x,y,2,2)});
  const estadoDe=c=>c.estado&&typeof EST_MAP!=="undefined"&&EST_MAP[c.estado];

  /* ---------- camisa: textura ---------- */
  function texCamisa(c,cor){const e=estadoDe(c),tipo=c.camisa;
    return canvasTex(512,512,(g,W,H)=>{
      if(tipo===6&&!e){
        // A frente da malha ocupa a região central da textura.
        const fade=g.createLinearGradient(0,50,25,367);
        fade.addColorStop(0,"#fff12a");fade.addColorStop(.32,"#eaff13");fade.addColorStop(.65,"#93ec18");fade.addColorStop(1,"#00ae69");
        g.fillStyle=fade;g.fillRect(0,0,W,H);
        g.fillStyle="#10121e";g.beginPath();g.moveTo(0,478);g.lineTo(141,387);g.lineTo(369,205);g.lineTo(512,60);g.lineTo(512,512);g.lineTo(0,512);g.fill();
        g.lineWidth=3;g.strokeStyle="#38b982";g.beginPath();g.moveTo(141,397);g.lineTo(369,215);g.stroke();
        g.fillStyle="rgba(0,0,0,.07)";for(let y=0;y<H;y+=6)for(let x=y%4;x<W;x+=5)g.fillRect(x,y,1,2);
        g.fillStyle="#101525";g.textAlign="center";g.font="italic 1000 32px sans-serif";g.fillText("BRZ",295,182,51);
        g.drawImage(bandeiraBR.image,280,122,30,24);
        g.lineWidth=3;g.strokeStyle="#122617";g.beginPath();g.moveTo(199,130);g.lineTo(218,120);g.lineTo(237,130);g.lineTo(233,165);g.lineTo(218,183);g.lineTo(203,165);g.closePath();g.stroke();
        g.font="900 21px sans-serif";g.fillText("BH",218,156,28);
        g.font="15px sans-serif";g.fillText("★",218,118);
        g.fillStyle="#050916";g.fillRect(0,0,W,39);return;
      }
      if(e){const cores=e[3],t=e[4];
        if(t==="h"){const n=cores.length*2,hh=H/n;for(let i=0;i<n;i++){g.fillStyle=cores[i%cores.length];g.fillRect(0,i*hh,W,hh+1)}}
        else{g.save();if(t==="d"){g.translate(W/2,H/2);g.rotate(-.55);g.translate(-W/2,-H/2)}const w=t==="v"?52:40;for(let x=-500,i=0;x<1100;x+=w,i++){g.fillStyle=cores[i%cores.length];g.fillRect(x,-500,w,1600)}g.restore()}}
      else{g.fillStyle=cor;g.fillRect(0,0,W,H)}
      const esc=tom(e?e[3][0]:cor,.55);
      if(tipo===1&&!e){g.fillStyle=tom(cor,.22);g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.86);g.lineTo(W,H*.32);g.lineTo(W,H);g.fill();
        const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,"rgba(255,255,255,.18)");gr.addColorStop(.6,"rgba(255,255,255,0)");g.fillStyle=gr;g.fillRect(0,0,W,H)}
      if(tipo===3){g.fillStyle=tom(e?e[3][0]:cor,.82);g.beginPath();g.roundRect?g.roundRect(186,300,140,120,18):g.rect(186,300,140,120);g.fill();
        g.strokeStyle="rgba(255,255,255,.85)";g.lineWidth=5;g.beginPath();g.moveTo(236,0);g.lineTo(232,120);g.moveTo(276,0);g.lineTo(280,120);g.stroke()}
      if(tipo===4){g.fillStyle=tom(e?e[3][0]:cor,.8);g.fillRect(250,0,12,H);g.fillStyle="#f5f1e6";for(let y=70;y<H;y+=70){g.beginPath();g.arc(256,y,6,0,7);g.fill()}
        g.strokeStyle=esc;g.lineWidth=3;g.strokeRect(286,150,54,58)}
      if(tipo===5){g.fillStyle=tom(e?e[3][0]:cor,.8);g.fillRect(246,0,20,150);g.fillStyle="#f5f1e6";[50,100].forEach(y=>{g.beginPath();g.arc(256,y,6,0,7);g.fill()})}
      if(tipo===0||tipo===2){g.fillStyle="rgba(0,0,0,.12)";g.fillRect(0,0,W,16)}
      // Costuras no tecido sem malhas adicionais.
      g.save();g.lineWidth=2;g.setLineDash([5,4]);g.strokeStyle="rgba(255,255,255,.42)";
      g.beginPath();g.moveTo(0,H-24);g.lineTo(W,H-24);g.moveTo(0,H-31);g.lineTo(W,H-31);
      for(const s of [-1,1]){g.moveTo(256+s*42,14);g.quadraticCurveTo(256+s*60,104,256+s*128,160)}
      g.stroke();g.restore();
      g.fillStyle="rgba(0,0,0,.18)";g.fillRect(0,H-14,W,14);
      if(e){g.fillStyle="#fffdf6";g.beginPath();g.arc(300,150,30,0,7);g.fill();g.lineWidth=5;g.strokeStyle="#2a1a0e";g.stroke();
        g.fillStyle="#2a1a0e";g.font="900 28px system-ui,sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(e[0],300,152)}
      else if(tipo===1){g.fillStyle="#fff";g.globalAlpha=.9;g.beginPath();g.moveTo(296,120);g.lineTo(326,120);g.lineTo(326,150);g.quadraticCurveTo(311,170,296,150);g.closePath();g.fill();g.globalAlpha=1}})}

  /* ---------- modelo ---------- */
  function modelo(c0,manequim){const c=avNorm(c0);
    const pele=manequim?"#f3f3f6":AV.pele[c.pele]||AV.pele[1],cab=AV.corCab[c.corCab]||"#3a2a20",roupa=AV.roupa[c.roupa]||"#1d6b45",e=estadoDe(c);
    const brasil=c.camisa===6&&!e,corCamisa=brasil?"#10121a":e?e[3][0]:roupa,manga=brasil?"#10121a":e?e[3][Math.min(1,e[3].length-1)]:(c.camisa===1?tom(roupa,.22):roupa);
    const mP=mat(pele,{r:.55}),mC=mat(cab,{r:.75}),mEsc=plano("#18120e"),mBr=plano("#ffffff");
    const G=new T.Group(),P={};
    const gT=new T.Group(),gP=new T.Group(),gS=new T.Group(),gH=new T.Group(),gR=new T.Group();
    G.add(gT,gP,gS,gH);gH.add(gR);gH.position.copy(HC);
    gP.scale.set(1.18,.705,1.06);gS.scale.set(.94,.86,1);
    gT.scale.set(1.14,1.36,1.04);gT.position.y=-.887;
    gH.scale.set(1.055,1.025,1.035);
    /* pernas */
    const corCalca=AVX.corCalca[c.corCalca]||AVX.corCalca[0],mCa=mat(corCalca,{r:.85});
    const temCinto=c.calca!==2;
    gP.add(M(Cil(.38,.36,.3,32),c.calca===2?mCa:mCa,[0,1.55,0],{esc:[1,1,.78]}));
    if(temCinto){gP.add(M(Cil(.395,.39,.115,32),mat("#2b211b",{r:.5}),[0,1.593,0],{esc:[1,1,.79]}));gP.add(M(new T.BoxGeometry(.151,.115,.04),mat("#837d70",{r:.3,m:.6}),[0,1.593,.31]))}
    [-1,1].forEach(s=>{
      if(c.calca===0){gP.add(M(Cil(.211,.182,.586,24),mCa,[s*.19,1.2,0]));gP.add(M(Cil(.182,.183,.05,24),mat(tom(corCalca,.85),{r:.9}),[s*.19,.92,0]))}
      if(c.calca===3){gP.add(M(Cil(.2,.2,.34,24),mCa,[s*.19,1.33,0]));gP.add(M(Cap(.13,.42),mP,[s*.19,1.05,0]))}
      if(c.calca===1){gP.add(M(Cil(.2,.16,.75,24),mCa,[s*.19,1.12,0]));gP.add(M(Cil(.16,.14,.62,24),mCa,[s*.19,.5,0]))}
      if(c.calca===2){gP.add(M(Cap(.13,.48),mP,[s*.19,1.1,0]))}
      if(c.calca!==1){
        const leg=new T.LatheGeometry([[.071,.18],[.082,.28],[.105,.4],[.142,.65],[.157,.9],[.161,1.04]].map(p=>new T.Vector2(...p)),20);
        gP.add(M(leg,mP,[s*.19,0,0],{rot:[0,0,-s*.033]}));
      }
    });
    if(c.calca===2)gP.add(M(Cil(.37,.56,.55,36),mCa,[0,1.3,0],{esc:[1,1,.8]}));
    /* sapatos */
    const corS=AVX.corSapato[c.corSapato]||AVX.corSapato[0];
    [-1,1].forEach(s=>{const x=s*.19;
      if(c.sapato===0){const cs=corS==="#f2f2f2"?"#dfe3ea":corS;gS.add(M(S(.17,24,16),mat("#fafafa",{r:.6}),[x,.06,.08],{esc:[1,.36,1.6]}));gS.add(M(S(.155,24,16),mat(cs,{r:.55}),[x,.13,.05],{esc:[.95,.62,1.4]}));gS.add(M(S(.11,20,14),mat(tom(cs,1.15),{r:.5}),[x,.1,.19],{esc:[1.1,.7,1]}));gS.add(M(new T.BoxGeometry(.1,.02,.14),mat("#ffffff",{r:.7}),[x,.2,.1],{rot:[.45,0,0]}));gS.add(M(Cil(.12,.12,.03,16),mat(tom(cs,.6)),[x,.25,0]))}
      if(c.sapato===1){gS.add(M(Cil(.14,.15,.3,20),mat(corS==="#f2f2f2"?"#6b4a2b":corS,{r:.7}),[x,.24,0]));gS.add(M(S(.16),mat("#2a1d14",{r:.8}),[x,.08,.07],{esc:[1,.42,1.55]}));gS.add(M(S(.15),mat(corS==="#f2f2f2"?"#6b4a2b":corS,{r:.7}),[x,.13,.08],{esc:[.95,.55,1.4]}))}
      if(c.sapato===2){gS.add(M(Cil(.15,.15,.04,20),mat(corS,{r:.6}),[x,.02,.06],{esc:[1,1,1.7]}));gS.add(M(S(.12),mP,[x,.09,.06],{esc:[1,.55,1.7]}));gS.add(M(new T.TorusGeometry(.1,.02,8,16,Math.PI),mat(tom(corS,.6)),[x,.06,.12],{rot:[0,0,0],esc:[1.1,1,1]}))}
      if(c.sapato===3){gS.add(M(S(.16),mat(corS==="#f2f2f2"?"#1f1f24":corS,{r:.25}),[x,.1,.07],{esc:[.95,.48,1.6]}));gS.add(M(Cil(.15,.15,.03,18),mat("#111",{r:.6}),[x,.02,.07],{esc:[1,1,1.6]}))}
      if(c.calca===1)gS.add(M(Cil(.145,.145,.05,20),mCa,[x,.22,0]));
      if(c.sapato===0||c.sapato===1){
        for(let j=0;j<3;j++)gS.add(M(Cap(.009,.126,8),mBr,[x,.224-j*.013,.086+j*.042],{rot:[0,0,1.53+(j%2)*.1]}));
      }
    });
    /* tronco */
    const perfil=[[0,1.52],[.437,1.53],[.485,1.63],[.464,1.89],[.414,2.18],[.381,2.37],[.222,2.49],[0,2.51]].map(p=>new T.Vector2(p[0],p[1]-1.52));
    const tronco=M(new T.LatheGeometry(perfil,48,Math.PI,Math.PI*2),mat("#ffffff",{r:.8,map:texCamisa(c,corCamisa)}),[0,1.52,0],{esc:[1,1,.8]});const uv=tronco.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,Math.max(0,Math.min(1,tronco.geometry.attributes.position.getY(i))));gT.add(tronco);P.tronco=tronco;
    gT.add(M(Cil(.12,.13,.25,18),mP,[0,2.55,0]));
    const mCam=mat(corCamisa,{r:.8}),mManga=mat(manga,{r:.8});
    if(c.camisa===3){gT.add(M(new T.TorusGeometry(.3,.11,12,28,Math.PI),mCam,[0,2.5,-.12],{rot:[-Math.PI/2+.25,0,0]}))}
    if(c.camisa===4||c.camisa===5){[-1,1].forEach(s=>gT.add(M(new T.BoxGeometry(.2,.04,.16),mat(c.camisa===4?"#f7f4ec":tom(corCamisa,.85),{r:.8}),[s*.11,2.5,.13],{rot:[.5,0,s*-.6]})))}
    else gT.add(M(new T.TorusGeometry(.17,.035,8,24),mat(tom(corCamisa,c.camisa===1?.3:.82),{r:.8}),[0,2.49,.02],{rot:[Math.PI/2-.15,0,0]}));
    /* braços */
    const longa=c.camisa===3||c.camisa===4,semManga=c.camisa===2;
    [-1,1].forEach(s=>{const b=new T.Group();b.position.set(s*.362,2.307,0);b.rotation.z=s*.44;b.scale.set(.88,1.045,.95);gT.add(b);
      b.add(M(S(.15),semManga?mP:mManga,[0,-.02,0]));
      b.add(M(Cap(.125,.42,20),longa?mManga:mP,[0,-.28,0]));
      if(!semManga&&!longa){b.add(M(Cil(.15,.143,.235,20),mManga,[0,-.102,0]));
        b.add(M(Cil(.144,.143,.033,20),mat(tom(manga,.68)),[0,-.217,0]))}
      if(brasil){
        b.add(M(Cap(.021,.112,8),mat("#41db61"),[s*.084,-.076,.122]));
        b.add(M(Cap(.012,.089,8),mat("#ffea24"),[s*.051,-.076,.14]));
      }
      const ante=new T.Group();ante.position.set(0,-.52,0);ante.rotation.x=-.12;b.add(ante);
      ante.add(M(Cap(.11,.38,20),longa?mManga:mP,[0,-.22,0]));
      if(longa)ante.add(M(Cil(.105,.105,.07,18),mat(tom(manga,.8)),[0,-.4,0]));
      const mao=new T.Group();mao.position.set(0,-.46,0);mao.scale.set(1.4,1.06,1.12);mao.rotation.y=-s*.58;ante.add(mao);
      mao.add(M(S(.134,18,12),mP,[0,-.004,0],{esc:[.59,1.04,1]}));
      for(let j=0;j<4;j++){
        const len=[.068,.113,.135,.108][j];
        mao.add(M(Cap(.034,len,9),mP,[0,-.095-len/2,(j-1.5)*.059],{rot:[(1.5-j)*.062,0,-s*.11]}));
      }
      
      mao.add(M(Cap(.046,.077,10),mP,[-s*.039,-.046,.121],{rot:[-.59,0,0]}));P[s<0?"maoE":"maoD"]=mao;
      P[s<0?"bracoE":"bracoD"]=b;P[s<0?"anteE":"anteD"]=ante});
    /* cabeça */
    // Volume das bochechas, queixo suave e cor de pele interpolada.
    const face=S(HR,56,40), xyz=face.attributes.position, rgb=[];
    const gauss=(x,y)=>Math.exp(-x*x-y*y);
    for(let i=0;i<xyz.count;i++){
      const x=xyz.getX(i),y=xyz.getY(i),z=xyz.getZ(i);
      const cheek=gauss((Math.abs(x)-.405)/.155,(y+.155)/.108)*Math.max(0,z/.7);
      const brow=gauss((Math.abs(x)-.25)/.18,(y-.16)/.095)*Math.max(0,z/.7);
      const tone=1-.17*Math.max(0,-y/.8)**2-.08*brow;
      xyz.setXYZ(i,x*(1+.075*Math.abs(y)-.26*Math.max(0,-y-.25)),y*.895,z*.93+.019*cheek);
      rgb.push(tone+cheek*.21,tone-cheek*.2,tone-cheek*.14);
    }
    face.setAttribute("color",new T.Float32BufferAttribute(rgb,3));face.computeVertexNormals();
    const skin=mP.clone();skin.vertexColors=true;skin.roughness=.68;
    gH.add(M(face,skin));
    function curva(parent,pts,r,m){
      const path=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)));
      parent.add(M(new T.TubeGeometry(path,12,r,7,false),m));
    }
    P.mira=[];P.sobrancelhas=[];
    for(const s of [-1,1]){
      gH.add(M(S(.15,18,12),mP,[s*.776,-.191,-.02],{esc:[.78,1.12,.68]}));
      gH.add(M(S(.08,14,10),mat(tom(pele,.76)),[s*.81,-.191,.045],{esc:[.55,1,.43]}));
    }
    const olhos=[];
    [-1,1].forEach(s=>{const p=naCara(s*.25,.04,.01);let o=new T.Group();o.position.copy(p);olhando(o);
      if(c.olhos===1){const a=M(new T.TorusGeometry(.085,.024,8,18,Math.PI),mEsc,[0,-.02,0]);o.add(a)}
      else{
        const wide=c.olhos===3,sy=c.olhos===2?.69:wide?1.18:1;
        const iris=new T.Group();o.add(iris);P.mira.push(iris);
        o.add(M(S(.126,24,16),mat("#fffaf0",{r:.38}),[0,0,-.015],{esc:[1,1.09*sy,.44]}));
        iris.add(M(S(.089,22,16),plano("#2c1820"),[0,0,.028],{esc:[1,1.13*sy,.39]}));
        iris.add(M(S(.077,20,14),mat("#99522b",{r:.32}),[0,-.006,.043],{esc:[1,1.11*sy,.34]}));
        iris.add(M(S(.057,16,12),plano("#171122"),[0,.005,.058],{esc:[1,1.13*sy,.32]}));
        iris.add(M(S(.024,10,8),mBr,[-.027,.041*sy,.077]),M(S(.011,8,6),mBr,[.037,-.028*sy,.074]));
        curva(o,[[-.116,.019,.01],[-.074,.103*sy,.018],[0,.132*sy,.021],[.079,.10*sy,.018],[.118,.022,.01]],.012,mEsc);
      }


      if(c.oculos!==3)gR.add(o);olhos.push(o);
      const sb=new T.Group();sb.position.copy(naCara(s*.316,.291,.03));olhando(sb);gR.add(sb);
      const browMat=plano(c.cabelo===0?"#422a25":tom(cab,.78));
      curva(sb,[[-s*.108,c.olhos===2?-.045:0,-.01],[0,.03,0],[s*.105,-.006,-.02]],.033,browMat);
      P.sobrancelhas.push(sb);
    });
    P.olhos=olhos;
    const nz=M(S(.038,12,10),mat(tom(pele,.9),{r:.55}),null,{esc:[1,.85,1]});nz.position.copy(naCara(0,-.17,.0));if(c.oculos!==3)gR.add(nz);
    let boca;const fb=c.barba===2?.06:.012,bp=naCara(0,-.33,fb);
    if(c.boca===1){boca=new T.Mesh(new T.CircleGeometry(.13,22,Math.PI,Math.PI),plano("#5e1b1b"));boca.position.copy(bp);olhando(boca);const d=M(new T.PlaneGeometry(.19,.035),mBr,[0,-.018,.002]);boca.add(d)}
    else if(c.boca===2){boca=M(Cap(.016,.13,8),plano("#6e2a2a"));boca.position.copy(bp);olhando(boca);boca.rotateZ(Math.PI/2)}
    else if(c.boca===3){boca=new T.Mesh(new T.CircleGeometry(.055,18),plano("#5e1b1b"));boca.position.copy(bp);olhando(boca);boca.scale.set(.9,1.25,1)}
    else{boca=new T.Group();boca.position.copy(naCara(0,-.276,fb));olhando(boca);
      curva(boca,[[-.163,.015,-.02],[-.085,-.009,-.005],[0,-.019,0],[.09,-.006,-.005],[.162,.02,-.02]],.011,plano("#542d21"));
      curva(boca,[[-.034,-.061,-.006],[0,-.065,-.005],[.034,-.061,-.006]],.006,mat(tom(pele,.55)))} 
    gR.add(boca);
    /* barba */
    const mB=mat(manequim?"#2b2b30":(c.cabelo===0?"#2b2018":tom(cab,.85)),{r:.9});
    if(c.barba){const big=new T.Group();big.position.copy(naCara(0,-.2,.035));olhando(big);
      [-1,1].forEach(s=>big.add(M(Cap(.045,.15,10),mB,[s*.09,0,0],{rot:[0,0,Math.PI/2-s*.25]})));gH.add(big);
      if(c.barba===2){gH.add(M(new T.SphereGeometry(HR*1.025,40,20,Math.PI*.1,Math.PI*.8,Math.PI*.66,Math.PI*.3),mB,[0,0,0],{esc:[1,1,.97]}));gH.add(M(S(.2,20,14),mB,[0,-.6,.38],{esc:[1.25,.8,.75]}));[-1,1].forEach(s=>gH.add(M(Cap(.06,.32,10),mB,[s*.66,-.2,.12],{rot:[0,0,s*.15]})))}
      if(c.barba===3){const cv=M(S(.12),mB,null,{esc:[1,1.2,.6]});cv.position.copy(naCara(0,-.48,.0));gH.add(cv)}}
    /* cabelo */
    const capa=(esc,semFranja)=>{const g=new T.Group();g.add(M(new T.SphereGeometry(HR*1.06,48,24,0,Math.PI*2,0,Math.PI*.52),mC,[0,.02,-.03],{rot:[-.5,0,0],esc:esc||[1.04,1,1.02]}));g.add(M(new T.SphereGeometry(HR*1.045,40,24,Math.PI-.35,Math.PI+.7,0,Math.PI*.64),mC,[0,.02,-.03],{esc:esc||[1.04,1,1.02]}));
      if(!semFranja){for(let i=0;i<7;i++){const a=(i-3)*.2,y=.4-Math.abs(i-3)*.025,r=Math.sqrt(HR*HR-y*y)*.95+.03;const l=M(Cap(.085,.13,12),mC,[Math.sin(a)*r,y-.04,Math.cos(a)*r]);l.rotation.order="YXZ";l.rotation.set(-.55,a,(3-i)*.08);g.add(l)}
        [-1,1].forEach(s=>g.add(M(Cap(.075,.24,12),mC,[s*.72,.12,-.02],{rot:[.15,0,s*.1]})))}return g};
    const tufos=(n,y,raio,tam)=>{for(let i=0;i<n;i++){const a=-1.1+i*(2.2/(n-1));gH.add(M(S(tam,16,12),mC,[Math.sin(a)*raio,y+Math.cos(a*1.3)*.06,Math.cos(a)*raio*.8],{esc:[1.2,.75,1]}))}};
    switch(c.cabelo){
      case 1:{
        const dark=c.corCab===0?"#172020":cab;
        const base=mat(dark,{r:.77});
        gH.add(M(new T.SphereGeometry(.838,36,22,0,Math.PI*2,0,1.12),base,[0,.075,-.035],{esc:[1.03,1.04,1.02]}));
        gH.add(M(new T.SphereGeometry(.825,32,18,Math.PI-.38,Math.PI+.76,0,1.95),base,[0,.025,-.018],{esc:[1.02,1.01,1]}));
        for(const s of [-1,1]){
          gH.add(M(S(.165,16,12),base,[s*.668,.313,.092],{esc:[.91,1.95,2.07],rot:[-.4,0,s*.24]}));
        }
        for(let j=-3;j<=3;j++){
          const x=j*.182, top=.76-.018*j*j+.042*Math.cos(2*j+1.3);
          gH.add(M(S(.245,24,16),mat(tom(dark,.91+(j+3)%3*.042),{r:.75}),[x,top,.252-.017*j*j],{esc:[1.1,1.19,1.45],rot:[.32,-.19,-.46]}));
        }break}
      case 2:gH.add(capa());for(let j=-2;j<=2;j++){
        gH.add(M(S(.245,22,16),mat(tom(cab,1+.045*j),{r:.55}),[j*.17,.69-.045*j*j,.4-.026*j*j],{esc:[1.42,.93,1.32],rot:[.17,-.28,-.38]}))}break;
      case 3:gH.add(capa());gH.add(M(Cap(.66,.8,24),mC,[0,-.35,-.3],{esc:[1.15,1,.62]}));tufos(5,.6,.4,.2);for(let j=-3;j<=3;j++)gH.add(M(S(.18,16,14),mat(tom(cab,1+(j%2)*.085)),[j*.193,-.32,-.69+j*j*.031],{esc:[1,4.65,.92],rot:[.1,0,j*.038]}));break;
      case 4:gH.add(M(S(.9,32,24),mC,[0,.32,-.2],{esc:[1.12,.95,.95]}));for(let i=0;i<26;i++){const a=i*2.39,y=.1+((i*7)%11)/11*.75,r=.95*Math.sqrt(Math.max(.05,1-((y-.32)/.95)**2));gH.add(M(S(.2,12,10),mat(tom(cab,.9+i%4*.055)),[Math.sin(a)*r*1.08,y+.05+.29*Math.max(0,Math.cos(a))**3,Math.cos(a)*r*.9-.2]))}break;
      case 5:gH.add(capa());gH.add(M(S(.3,18,14),mC,[0,.82,-.3]));break;
      case 6:gH.add(capa());gH.add(M(Cap(.16,.7,12),mC,[0,-.05,-.9],{rot:[.4,0,0]}));gH.add(M(Cil(.1,.1,.08,12),mat("#c23b3b"),[0,.3,-.78],{rot:[.6,0,0]}));break;
      case 7:gH.add(capa([1.05,1.02,1.02],1));for(let i=0;i<22;i++){const a=i*2.4,r=.25+((i*37)%10)/22,th=.35+((i*13)%9)/14;gH.add(M(S(.17,12,10),mC,[Math.sin(a)*r*.95,.55+Math.cos(th)*.22,Math.cos(a)*r*.75-.08]))}break}
    /* óculos */
    if(c.oculos===3){
      const g=new T.Group();g.position.set(0,.006,.852);gH.add(g);
      const frame=mat("#20212a",{r:.36}),mirror=new T.MeshBasicMaterial({map:bandeiraBR,toneMapped:false});
      function lens(rim){
        const path=new T.Shape(),w=.251+rim,h=.167+rim,r=.06+rim*.38;
        path.moveTo(-w+r,h);path.lineTo(w-r,h);path.quadraticCurveTo(w,h,w,h-r);
        path.lineTo(w-.03,-h+r);path.quadraticCurveTo(w-.03,-h,w-r-.03,-h);
        path.lineTo(-w+r+.03,-h);path.quadraticCurveTo(-w+.03,-h,-w+.03,-h+r);
        path.lineTo(-w,h-r);path.quadraticCurveTo(-w,h,-w+r,h);
        if(rim)return new T.ExtrudeGeometry(path,{depth:.036,bevelEnabled:true,bevelThickness:.012,bevelSize:.012,bevelSegments:2,curveSegments:5});
        const geo=new T.ShapeGeometry(path,8),v=geo.attributes.position;
        for(let i=0;i<v.count;i++)geo.attributes.uv.setXY(i,.5+v.getX(i)/(2*w),.5+v.getY(i)/(2*h));
        return geo;
      }
      for(const s of [-1,1]){
        const side=new T.Group();side.position.set(s*.337,0,-.054);side.rotation.y=-s*.264;g.add(side);
        side.add(M(lens(.048),frame,[0,0,-.039]),M(lens(0),mirror,[0,0,.014]));
        side.add(M(Cap(.012,.051,7),mat("#c4b991"),[s*.263,.148,.017],{rot:[0,0,Math.PI/2]}));
        curva(g,[[s*.615,.122,-.092],[s*.739,.134,-.246],[s*.77,.046,-.68],[s*.759,-.018,-.89]],.033,frame);
      }
      curva(g,[[-.107,.105,.025],[0,.125,.052],[.107,.105,.025]],.04,frame);
    }else     if(c.oculos){const g=new T.Group();g.position.copy(naCara(0,.04,.09));olhando(g);gH.add(g);
      const red=c.oculos===4,armacao=mat(red?"#c9a24a":"#1c1c1f",{r:red?.3:.4,m:red?.7:0});
      const lente=c.oculos===3?new T.MeshStandardMaterial({map:bandeiraBR,roughness:.3}):mat(c.oculos===2?"#14161c":"#bfe3ff",{r:.1,op:c.oculos===2?.92:.3});
      [-1,1].forEach(s=>{const fr=M(new T.TorusGeometry(.15,red?.016:.026,8,28),armacao,[s*.26,0,0],{esc:red?[1,1,1]:[1.2,.82,1]});g.add(fr);
        const l=M(new T.CircleGeometry(.145,28),lente,[s*.26,0,-.005],{esc:red?[1,1,1]:[1.2,.82,1]});g.add(l);
        g.add(M(new T.BoxGeometry(.02,.03,.62),armacao,[s*.44,.03,-.32]))});
      g.add(M(Cap(.016,.08,6),armacao,[0,.03,0],{rot:[0,0,Math.PI/2]}))}
    /* chapéus (coordenadas locais da cabeça) */
    const ouro=mat("#e8b93a",{r:.3,m:.6});
    switch(c.chapeu){
      case 1:{gH.add(M(new T.SphereGeometry(.8,30,14,0,Math.PI*2,0,Math.PI*.5),mat("#6e4320",{r:.8}),[0,.3,0],{esc:[1.05,.85,1]}));
        gH.add(M(new T.CylinderGeometry(.9,.9,.07,40,1,false,-Math.PI/2,Math.PI),mat("#8a5a2b",{r:.8}),[0,.42,.4],{rot:[-Math.PI/2+.3,0,0]}));
        const est=new T.Shape();for(let i=0;i<10;i++){const r=i%2?.085:.19,a=i*Math.PI/5-Math.PI/2;i?est.lineTo(Math.cos(a)*r,Math.sin(a)*r):est.moveTo(Math.cos(a)*r,Math.sin(a)*r)}
        gH.add(M(new T.ExtrudeGeometry(est,{depth:.04,bevelEnabled:false}),ouro,[0,.95,.6],{rot:[-.3,0,Math.PI]}));break}
      case 2:{const k=new T.Group();k.position.set(0,.62,0);k.add(M(Cil(.54,.58,.32,28,true),ouro));
        for(let i=0;i<8;i++){const a=i*Math.PI/4;k.add(M(new T.ConeGeometry(.085,.3,10),ouro,[Math.sin(a)*.55,.3,Math.cos(a)*.55]));k.add(M(S(.055,10,8),mat(["#c62828","#1565c0","#2e7d32"][i%3],{r:.2}),[Math.sin(a)*.59,0,Math.cos(a)*.59]))}
        gH.add(k);break}
      case 3:{gH.add(M(Cil(.82,.8,.4,32),mat("#55663f",{r:.8}),[0,.57,-.02]));gH.add(M(Cil(.83,.83,.11,32),mat("#3c4a2c"),[0,.4,-.02]));
        gH.add(M(new T.CylinderGeometry(.58,.58,.05,30,1,false,-Math.PI/2,Math.PI),mat("#1a1a1a",{r:.3}),[0,.36,.52],{rot:[-.25,0,0]}));gH.add(M(S(.085,12,8),ouro,[0,.6,.8]));break}
      case 4:{const mb=mat(tom(roupa,1.05),{r:.75});gH.add(M(new T.SphereGeometry(.81,32,16,0,Math.PI*2,0,Math.PI*.5),mb,[0,.17,-.03],{esc:[1,.85,1]}));
        gH.add(M(new T.CylinderGeometry(.6,.6,.05,30,1,false,-Math.PI/2,Math.PI),mat(tom(roupa,.65),{r:.6}),[0,.21,.58],{rot:[-.12,0,0]}));gH.add(M(S(.06,10,8),mb,[0,.86,-.03]));break}
      case 5:{gH.add(M(Cil(1.32,1.32,.05,40),mat("#e3c27a",{r:.9}),[0,.5,0],{rot:[-.08,0,0]}));gH.add(M(Cil(.57,.64,.46,30),mat("#d4ae5e",{r:.9}),[0,.72,-.03]));gH.add(M(Cil(.65,.65,.1,30),mat("#b5382c"),[0,.54,-.03]));break}
      case 6:{gH.add(M(Cil(1.0,1.0,.05,36),mat("#18181b",{r:.5}),[0,.53,0],{rot:[-.08,0,0]}));gH.add(M(Cil(.57,.57,.95,30),mat("#202024",{r:.5}),[0,1.0,-.03]));gH.add(M(Cil(.58,.58,.15,30),mat("#8f2d2d"),[0,.6,-.03]));break}
      case 7:{const lista=canvasTex(64,128,(g)=>{for(let y=0;y<128;y+=22){g.fillStyle=(y/22)%2?"#f4f1ea":"#c8323a";g.fillRect(0,y,64,22)}});
        gH.add(M(new T.SphereGeometry(.79,32,18,0,Math.PI*2,0,Math.PI*.55),new T.MeshStandardMaterial({map:lista,roughness:.9}),[0,.12,-.02],{esc:[1,1.08,1]}));
        gH.add(M(Cil(.8,.8,.2,32,true),mat("#f4f1ea",{r:.95}),[0,.06,-.02]));gH.add(M(S(.17,14,10),mat("#f4f1ea",{r:1}),[0,1.0,-.04]));break}
      case 8:{const cou=mat("#7a4a26",{r:.75});gH.add(M(Cil(.58,.66,.5,30),cou,[0,.72,-.03]));
        const aba=M(new T.TorusGeometry(.95,.09,10,40),cou,[0,.5,0],{rot:[Math.PI/2,0,0],esc:[1,1,.35]});gH.add(aba);gH.add(M(Cil(.95,.95,.04,40),cou,[0,.48,0]));
        gH.add(M(Cil(.67,.67,.08,30),mat("#3a2414"),[0,.53,-.03]));break}}
    if(manequim){gR.visible=false}
    /* brilho no chão */
    const ch=new T.Mesh(new T.CircleGeometry(1.15,40),new T.MeshBasicMaterial({map:brilhoChao,transparent:true,depthWrite:false}));ch.rotation.x=-Math.PI/2;ch.position.y=.005;ch.scale.set(1,.5,1);G.add(ch);const sb2=new T.Mesh(new T.CircleGeometry(.55,32),new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.28,depthWrite:false}));sb2.rotation.x=-Math.PI/2;sb2.position.y=.008;ch.add(sb2);sb2.position.set(0,0,.003);sb2.rotation.x=0;
    G.userData={P,gT,gP,gS,gH,ch};return G}

  function cena(c,manequim){const Sc=new T.Scene();
    Sc.add(new T.HemisphereLight(0xfff5e9,0x9080ad,.91));
    const k=new T.DirectionalLight(0xffe7cc,1.18);k.position.set(-3,5,5);Sc.add(k);
    const f=new T.DirectionalLight(0xd1e2ff,.48);f.position.set(4,1,3);Sc.add(f);
    const r=new T.DirectionalLight(0xb5deff,1.65);r.position.set(2,3,-4);Sc.add(r);
    const g=modelo(c,manequim);Sc.add(g);return{S:Sc,g}}
  const CAM={corpo:{w:300,h:420,pos:[0,2.32,9.55],alvo:[0,2.24,0]},busto:{w:256,h:256,pos:[0,3.2,5.9],alvo:[0,3.05,0]},
    cab:{w:160,h:160,pos:[0,3.45,4.7],alvo:[0,3.38,0]},rosto:{w:160,h:160,pos:[0,3.3,3.9],alvo:[0,3.25,0]},
    tronco:{w:160,h:160,pos:[0,1.91,4.38],alvo:[0,1.84,0]},pernas:{w:160,h:160,pos:[0,.76,3.3],alvo:[0,.65,0]},
    pes:{w:160,h:160,pos:[0,.75,1.9],alvo:[0,.14,.05]},semCab:{w:160,h:160,pos:[0,1.6,6],alvo:[0,1.32,0]},palco:{w:360,h:400,pos:[0,2.0,12.55],alvo:[0,1.39,0]}};
  function camera(p){const k=CAM[p],c=new T.PerspectiveCamera(30,k.w/k.h,.1,60);c.position.set(...k.pos);c.lookAt(...k.alvo);return c}
  const DPR=soft?1.5:Math.min(2,Math.max(1,window.devicePixelRatio||1));
  function desenha(Sc,p){const k=CAM[p];R.setPixelRatio(soft?1:p==="corpo"||p==="busto"?DPR:Math.min(2.5,DPR+.5));R.setSize(k.w,k.h,false);R.render(Sc,camera(p));return R.domElement}
  function limpa(Sc){Sc.traverse(o=>{if(o.material&&o.material.vertexColors)o.material.dispose();if(o.geometry)o.geometry.dispose();if(o.material&&o.material.map&&o.material.map!==brilhoChao&&o.material.map!==bandeiraBR){o.material.map.dispose();o.material.dispose()}})}
  const cache=new Map();
  function guarda(k,v){cache.set(k,v);if(cache.size>260)cache.delete(cache.keys().next().value);return v}
  const CAMPOS={cab:["cabelo","corCab","barba","chapeu","oculos","roupa"],rosto:["pele","cabelo","corCab","olhos","boca","barba"],tronco:["camisa","roupa","estado"],
    pernas:["calca","corCalca","sapato","corSapato"],pes:["calca","corCalca","sapato","corSapato"],semCab:["camisa","roupa","estado","calca","corCalca","sapato","corSapato"]};
  function img(c,p){p=p||"busto";const key=p+JSON.stringify(avNorm(c));if(cache.has(key))return cache.get(key);
    const {S:Sc,g}=cena(c,false);g.rotation.y=-.32;g.userData.ch.visible=p==="corpo";const u=desenha(Sc,p).toDataURL("image/png");limpa(Sc);return guarda(key,u)}
  /* miniatura de peça: manequim branco mostrando só a parte */
  function peca(c,parte){const n=avNorm(c),base={pele:1,cabelo:0,corCab:0,olhos:0,boca:0,barba:0,chapeu:0,oculos:0,roupa:0,estado:"",camisa:0,calca:0,corCalca:0,sapato:0,corSapato:0};
    CAMPOS[parte].forEach(k=>base[k]=n[k]);const key="p:"+parte+JSON.stringify(base);if(cache.has(key))return cache.get(key);
    const man=parte!=="rosto",{S:Sc,g}=cena(base,man),U=g.userData;U.ch.visible=false;
    U.gH.visible=parte==="cab"||parte==="rosto";U.gT.visible=parte==="tronco"||parte==="semCab";U.gP.visible=parte==="pernas"||parte==="pes"||parte==="semCab";U.gS.visible=U.gP.visible;
    g.rotation.y=parte==="pes"?-.6:-.3;if(parte==="tronco"||parte==="semCab"){U.P.bracoE.rotation.z=-.32;U.P.bracoD.rotation.z=.32}
    const u=desenha(Sc,parte).toDataURL("image/png");limpa(Sc);return guarda(key,u)}
  let terraTex=null;
  function texTerra(){if(terraTex)return terraTex;const cv=document.createElement("canvas");cv.width=1024;cv.height=512;const g=cv.getContext("2d");
    const oc=g.createLinearGradient(0,0,0,512);oc.addColorStop(0,"#62a8f4");oc.addColorStop(.5,"#2f74de");oc.addColorStop(1,"#62a8f4");g.fillStyle=oc;g.fillRect(0,0,1024,512);
    const br=()=>{if(typeof CONTORNO==="undefined")return;g.beginPath();CONTORNO.forEach((p,i)=>{const x=(p[0]+180)/360*1024,y=(90-p[1])/180*512;i?g.lineTo(x,y):g.moveTo(x,y)});g.closePath()};
    br();g.fillStyle="#86d04f";g.fill();
    const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;t.anisotropy=4;terraTex=t;
    const im=new Image();im.crossOrigin="anonymous";
    im.onload=()=>{try{g.drawImage(im,0,0,1024,512);const D=g.getImageData(0,0,1024,512),d=D.data;
      for(let i=0;i<d.length;i+=4){const r=d[i],gg=d[i+1],b=d[i+2];let o;
        if(r>185&&gg>185&&b>185)o=[240,247,255];
        else if(b>r+12&&b>gg+6){const k=Math.min(1,b/110);o=[52+40*(1-k),120+50*(1-k),222+20*(1-k)]}
        else{const l=(r+gg+b)/3;o=r>gg+6?[222,196,112]:l>95?[150,212,92]:l>62?[118,192,74]:[86,168,62]}
        d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2]}
      g.putImageData(D,0,0);br();g.lineWidth=2.5;g.strokeStyle="#2f7a2a";g.stroke();t.needsUpdate=true}catch(e){}};
    im.src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Land_ocean_ice_2048.jpg/1280px-Land_ocean_ice_2048.jpg";return t}
  const brilhoAzul=canvasTex(128,128,(g)=>{const r=g.createRadialGradient(64,64,30,64,64,64);r.addColorStop(0,"rgba(140,190,255,.55)");r.addColorStop(.6,"rgba(110,140,255,.18)");r.addColorStop(1,"rgba(110,140,255,0)");g.fillStyle=r;g.fillRect(0,0,128,128)});
  function montaPalco(Sc,g){const RG=3.1,raiz=new T.Group();raiz.position.set(0,-RG,0);Sc.add(raiz);
    const sp=new T.Sprite(new T.SpriteMaterial({map:brilhoAzul,depthWrite:false,transparent:true}));sp.scale.set(RG*3.1,RG*3.1,1);sp.position.set(0,0,-RG*.6);raiz.add(sp);
    const giro=new T.Group();raiz.add(giro);
    const terra=new T.Mesh(new T.SphereGeometry(RG,soft?36:72,soft?24:48),new T.MeshStandardMaterial({map:texTerra(),roughness:.85}));
    const lon=-47.9,lat=-15.8,ph=(lon+180)/360*Math.PI*2,th=(90-lat)*Math.PI/180,P0=new T.Vector3(-Math.cos(ph)*Math.sin(th),Math.cos(th),Math.sin(ph)*Math.sin(th)).normalize();
    const al=new T.Vector3(0,.93,.37).normalize();terra.quaternion.setFromUnitVectors(P0,al);const N=new T.Vector3(0,1,0).applyQuaternion(terra.quaternion),pr=N.sub(al.clone().multiplyScalar(N.dot(al))).normalize(),de=new T.Vector3(0,1,0).sub(al.clone().multiplyScalar(al.y)).normalize();
    terra.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(al,Math.atan2(pr.clone().cross(de).dot(al),pr.dot(de))));giro.add(terra);
    const nuv=new T.Group();raiz.add(nuv);const mN=new T.MeshStandardMaterial({color:0xffffff,roughness:1,transparent:true,opacity:.95});
    [[.55,0],[.75,2.1],[.62,4.2],[.9,1.1],[.8,3.3],[.7,5.4]].forEach(([el,az],i)=>{const c=new T.Group();[[0,0,0,.32],[.28,.04,.05,.24],[-.27,.02,.03,.22],[.1,.17,0,.2]].forEach(b=>c.add(M(S(b[3],16,12),mN,[b[0],b[1],b[2]],{esc:[1,.75,.85]})));
      const r=RG+.35+(i%2)*.15;c.position.set(Math.sin(el)*Math.sin(az)*r,Math.cos(el)*r,Math.sin(el)*Math.cos(az)*r);c.lookAt(0,0,0);c.rotateX(Math.PI/2);nuv.add(c)});
    g.userData.ch.visible=true;g.userData.ch.material.opacity=.0;return{giro,nuv}}
  const vivos=new Set();let raf=0,ult=0;
  function vivo(cv,c,p,o){parar(cv);const k=CAM[p],dpr=DPR;cv.width=k.w*dpr;cv.height=k.h*dpr;
    const {S:Sc,g}=cena(c,false);g.userData.ch.visible=p==="corpo";const v={cv,ctx:cv.getContext("2d"),S:Sc,g,p,dpr,cam:camera(p),kit:c.camisa===6&&!c.estado,ph:Math.random()*9,giro:0,acena:0,pisca:2+Math.random()*3,pose:o&&o.pose};if(p==="palco")v.pl=montaPalco(Sc,g);
    if(o&&o.arrastar){
      let start=null,rot=0;cv.style.touchAction="pan-y";
      const handlers={
        pointerdown(e){start=[e.clientX,e.clientY];rot=v.giro;try{cv.setPointerCapture(e.pointerId)}catch(_){}},
        pointermove(e){if(start)v.giro=rot+(e.clientX-start[0])/60},
        pointerup(e){if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])<7)v.acena=1.7;start=null},
        pointercancel(){start=null}
      };
      for(const k in handlers)cv.addEventListener(k,handlers[k]);
      v.detach=()=>{for(const k in handlers)cv.removeEventListener(k,handlers[k])};
    }
    vivos.add(v);if(!raf)raf=requestAnimationFrame(loop);return v}
  function parar(cv){vivos.forEach(v=>{if(v.cv===cv){if(v.detach)v.detach();vivos.delete(v);limpa(v.S)}})}
  function loop(t){raf=0;if(!vivos.size)return;raf=requestAnimationFrame(loop);if(t-ult<(soft?80:32))return;const dt=Math.min(.1,(t-ult)/1000);ult=t;
    vivos.forEach(v=>{if(!v.cv.isConnected){parar(v.cv);return}if(!v.cv.offsetParent)return;const U=v.g.userData,P=U.P,s=t/1000+v.ph,b=Math.sin(s*2.1);
      v.g.rotation.y=Math.sin(s*.5)*.075+v.giro;P.tronco.scale.set(1+b*.01,1+b*.015,.8);
      U.gH.position.y=HC.y+b*.018;U.gH.rotation.z=Math.sin(s*.8)*.05;U.gH.rotation.x=Math.sin(s*.6)*.04;U.gH.rotation.y=Math.sin(s*.45)*.063;
      if(v.pl){v.pl.giro.rotation.y=Math.sin(s*.12)*.45;v.pl.nuv.rotation.y=-s*.05;v.g.rotation.y=Math.sin(s*.4)*.112+v.giro}
      const wave=Math.max(0,Math.min(1,(1.7-v.acena)/.36,v.acena/.37));
      const w=wave*wave*(3-2*wave),cross=v.pose==="cruz"&&!v.kit?1-w:0;
      const swing=.443+.015*b;
      P.bracoE.rotation.set(-.62*cross,0,-swing+.10*cross);
      P.anteE.rotation.set(-.13-1.29*cross,0,1.32*cross);
      P.bracoD.rotation.set(-.66*cross-.23*w,0,swing-.10*cross+1.56*w);
      P.anteD.rotation.set(-.13-1.17*cross-.18*w,0,-1.30*cross+(1.01+Math.sin(s*10)*.23)*w);
      P.anteD.position.z=.045*cross;P.maoD.rotation.set(0,-.58-.80*w,Math.sin(s*10-.43)*.22*w);
      v.acena=Math.max(0,v.acena-dt);
      U.gH.rotation.z+=.085*w;
      P.sobrancelhas.forEach((o,i)=>o.position.y=.291+w*(i?.04:.022)+b*.004);
      P.mira.forEach(o=>{o.position.x=.012*Math.sin(s*.87);o.position.y=.006*Math.cos(s*.67)});
      v.pisca-=dt;if(v.pisca<-.18)v.pisca=2.2+Math.random()*3;
      const open=v.pisca>=0?1:.085+.915*Math.cos(v.pisca*Math.PI/.18)**2;
      P.olhos.forEach(o=>o.scale.y=open);




      const k=CAM[v.p];if(R.getPixelRatio()!==v.dpr)R.setPixelRatio(v.dpr);if(R.domElement.width!==v.cv.width||R.domElement.height!==v.cv.height)R.setSize(k.w,k.h,false);R.render(v.S,v.cam);v.ctx.clearRect(0,0,v.cv.width,v.cv.height);v.ctx.drawImage(R.domElement,0,0,v.cv.width,v.cv.height)})}
  return{ok:true,img,peca,vivo,parar,acenar(cv){vivos.forEach(v=>{if(v.cv===cv)v.acena=1.7})}}
})();
function fundoAvatar(c){const f=AV.fundo[c.fundo]||AV.fundo[0];return `radial-gradient(circle at 50% 38%,${tom(f,1.45)},${tom(f,.6)} 78%)`}
function avatarImg(c,corpo){if(!A3D.ok)return avatarSVG(c);return `<img class="av3" alt="" style="background:${fundoAvatar(c)}" src="${A3D.img(c,corpo?"corpo":"busto")}">`}
function avatarLazy(c,corpo){if(!A3D.ok)return avatarSVG(c);return `<img class="av3 lazy" alt="" style="background:${fundoAvatar(c)}" data-av='${JSON.stringify(c)}' data-corpo="${corpo?1:""}">`}
function pecaLazy(c,parte){if(!A3D.ok)return avatarSVG(c);return `<img class="av3 lazy" alt="" data-av='${JSON.stringify(c).replace(/'/g,"&#39;")}' data-parte="${parte}">`}
function preencherAvs(root){const l=[...(root||document).querySelectorAll("img.av3.lazy")];let i=0;
  const f=()=>{const t0=performance.now();while(i<l.length&&performance.now()-t0<20){const im=l[i++];if(!im.isConnected)continue;
      try{const c=JSON.parse(im.dataset.av);im.src=im.dataset.parte?A3D.peca(c,im.dataset.parte):A3D.img(c,im.dataset.corpo?"corpo":"busto")}catch(e){}im.classList.remove("lazy")}
    if(i<l.length)setTimeout(f,16)};setTimeout(f,0)}
