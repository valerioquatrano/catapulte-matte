/* Spiegazione scientifica a fine blocco (utente 10/12/2026): dopo i livelli 4 (elastici), 8 (angolo) e 12 (peso).
   Tre riquadri uno dopo l'altro, ognuno con la sua voce e il disegno che si muove; poi il bottone avanti. Frasi in FRASI (index.html). */
const SPIEGHE=[
 {id:'e',titolo:'Come funziona l’elastico',passi:['Forza elastica','Energia che aspetta','Più elastici, più lontano']},
 {id:'a',titolo:'Come funziona l’angolo',passi:['L’angolo dà la direzione','La gravità tira giù','Alto, basso, di mezzo']},
 {id:'p',titolo:'Come funziona il peso',passi:['Stessa spinta','Il sasso va vicino','Il sasso picchia forte']}];
let SP=null;
function spiega(k){SP={k,i:-1,t0:0,fine:0,fatti:{},attivo:0};schermo='spiega';fumetto=null;passoSpiega(0);}
function passoSpiega(i){SP.i=SP.attivo=i;SP.t0=ora;di('narratrice',SPIEGHE[SP.k].id+(i+1));suono('clic');}
const stretto=v=>Math.max(0,Math.min(1,v));
function punta(a,b,col,w=16){const A=Math.atan2(b[1]-a[1],b[0]-a[0]),q=[b[0]-Math.cos(A)*w*1.6,b[1]-Math.sin(A)*w*1.6];trave(a,q,w,col);
 P([b,[q[0]+Math.cos(A+1.57)*w*1.3,q[1]+Math.sin(A+1.57)*w*1.3],[q[0]+Math.cos(A-1.57)*w*1.3,q[1]+Math.sin(A-1.57)*w*1.3]]);fs(col,5);}
/* traiettoria vera del gioco, disegnata fino alla frazione q; restituisce la testa */
function volo(f,a,p,col,q,fine=640){const o=nuovoProj(f,a,p),pt=[[o.x,o.y]];for(let i=0;i<600;i++){const d=1/120;o.vy+=900*d;o.x+=o.vx*d;o.y+=o.vy*d;pt.push([o.x,o.y]);if(o.vy>0&&o.y>=fine-16)break;}
 const n=Math.floor(stretto(q)*(pt.length-1));for(let i=0;i<=n;i+=9)ell(pt[i][0],pt[i][1],12,12,col,4);return pt[n];}
const cima=(X,Y,g)=>[X-5+150*Math.cos(g*Math.PI/180),Y-62-150*Math.sin(g*Math.PI/180)-12];
const macchina=(X,n,g)=>catapulta(X,640,1,'#ffdf9a',n,g);
const terra=()=>{box(-2000,640,6000,90,20,'#8a4a28',8);box(-2000,636,6000,22,10,'#f6c85a',5);};
const bandiera=(X,c,h=80)=>{trave([X,636],[X,636-h],10,'#eee');P([[X+3,636-h],[X+62,656-h],[X+3,678-h]]);fs(c,6);};
const COL=['#ff5d6c','#ffcc00','#4fd1ff'],PCOL=['#4fd1ff','#ffcc00','#ff5d6c'];
/* un suono una volta sola per riquadro */
function una(chiave,n,vol){const k=SP.i+chiave;if(!SP.fatti[k]){SP.fatti[k]=ora;if(SP.i==SP.attivo)suono(n,vol);}return ora-SP.fatti[k];}
/* il cuoco bersaglio: quando è colpito vola per aria con BUM e torna giù */
function bersaglioCuoco(X,chiave,colpito,alto=190,yb=430){let Y=640,rot=0,faccia='sorride';if(colpito){const t=una(chiave,'boom1',.6);if(t<1.3){Y=640-Math.sin(t/1.3*Math.PI)*alto;rot=t*9.67;}faccia='paura';if(t<.7){stella(X,560,80,'#ffe14d');txt('BUM!',alto<100?X-170:X,yb,64,'#fff',12);}}omino(X,Y,'cuoco',faccia,rot,.9);}
/* tiro intero: braccio carico, scatto, volo; v va da 0 a 1 */
function tiroAnim(f,a,p,col,v,chiave,fine=640){const g=v<.16?12:Math.min(a,12+(v-.16)*14*a);macchina(200,f,g);
 if(v<.16){proiettile(...cima(200,640,12),p,1.4);return null;}una(chiave,'scatto',.8);const u=volo(f,a,p,col,(v-.16)/.84,fine);proiettile(u[0],Math.min(u[1],612),p,1.6);return u;}
function mano(X,Y){trave([X+170,Y-110],[X+24,Y-16],44,'#2f7de1');ell(X,Y,34,28,'#ffd0a0',6);[0,1,2].forEach(i=>ell(X-26+i*3,Y-16+i*17,17,10,'#ffd0a0',5,.35));}
const SCENE=[
 [ /* elastici */
  q=>{terra();const g=q<.6?58-46*stretto(q/.55):q<.75?12:Math.min(60,12+(q-.75)*400),c=cima(250,640,g);macchina(250,1,g);
    if(q<.75){proiettile(c[0],c[1],0,1.4);mano(c[0]+36,c[1]+6);if(q>.2){x.save();alone(true);punta([318,556],[290,500],'#ff5d6c',16);x.restore();}}
    else{una('s','scatto',1);const v=stretto((q-.75)*4);proiettile(c[0]+v*520,c[1]-v*300,0,1.4);txt('SDENG!',140,470,60,'#fff',11);}},
  q=>{terra();macchina(190,2,12);proiettile(...cima(190,640,12),0,1.4);stella(190,420,60+Math.sin(ora*6)*10,'#ffe14d');txt('energia',190,325,56,INK,0);punta([300,500],[440,500],'#4fd1ff',18);
    const v=stretto((q-.3)/.6);x.save();x.translate(400,0);tiroAnim(2,45,0,'#fff',v,'t');bersaglioCuoco(1170,'c',v>=1);x.restore();},
  q=>{terra();const n=Math.min(2,Math.floor(q*3.2)),v=stretto(q*3.2-n);
    [1,2,3].forEach((f,i)=>{if(i>n||i==n&&v<1)return;const u=volo(f,45,0,COL[i],1);proiettile(u[0],612,0,1.5);iconaElastici(u[0],545,f,1.9);});
    tiroAnim(n+1,45,0,COL[n],v,'t'+n);}],
 [ /* angolo */
  q=>{terra();const g=45*stretto(q*1.5),r=g*Math.PI/180,O=[300,440];macchina(300,2,Math.max(12,g));x.beginPath();x.moveTo(...O);x.arc(O[0],O[1],250,0,-r,true);x.closePath();x.fillStyle='rgba(255,230,80,.45)';x.fill();x.lineWidth=5;x.strokeStyle=INK;x.stroke();
    punta(O,[O[0]+300,O[1]],'#eee',10);punta(O,[O[0]+Math.cos(r)*354,O[1]-Math.sin(r)*354],'#ffe14d',14);txt('angolo',700,340,58,INK,0);},
  q=>{terra();const k=Math.abs(Math.sin(ora*4))*18;[[430,250],[650,215],[870,290]].forEach(([X,Y],i)=>{if(q>.35+i*.18)punta([X,Y+45+k],[X,Y+165+k],'#4fd1ff',14);});if(q>.5)txt('gravità',660,540,58,INK,0);tiroAnim(2,45,0,'#fff',q,'g');},
  q=>{terra();const scena=(i,dx,a,col,col2,nome,cosa,dopo)=>{const v=stretto(q*3.2-i);if(q*3.2<i)return;x.save();x.translate(dx,0);cosa();tiroAnim(2,a,0,col,v,'m'+i);dopo(v);txt(nome,640,100,100,col2,18);x.restore();};
    scena(0,0,60,'#ff5d6c','#b3121c','muro',()=>{for(let i=0;i<3;i++)blocco({x:640,y:340+i*100,w:80,h:100,m:'pietra'});},v=>bersaglioCuoco(1010,'c0',v>=1));
    scena(1,1080,25,'#4fd1ff','#0b5fa5','tetto',()=>{blocco({x:880,y:340,w:400,h:44,m:'legno'});blocco({x:1210,y:384,w:34,h:256,m:'legno'});},v=>bersaglioCuoco(1120,'c1',v>=1,50,470));
    scena(2,2200,45,'#ffe14d','#8a6400','più lontano',()=>{},v=>{bandiera(1006,'#ff5d6c',90);bandiera(1117,'#4fd1ff',90);if(v>=1){bandiera(1162,'#ffe14d',200);stella(1190,370,60+Math.sin(ora*6)*10,'#ffe14d');}});}],
 [ /* peso */
  q=>{terra();[[0,442,420],[1,520,300],[2,598,190]].forEach(([p,Y,L])=>{const X=255+stretto((q-.15)*1.3)*L*1.0;trave([120,Y],[200,Y],34,'#d29552');proiettile(X,Y,p,1.8);if(q>.15)punta([X+70,Y],[X+70+L*.45,Y],PCOL[p],20);});},
  q=>{terra();macchina(200,2,q<.12?12:45);if(q<.12){proiettile(...cima(200,640,12),0,1.4);return;}una('s','scatto',.8);[0,1,2].forEach(p=>{const u=volo(2,45,p,PCOL[p],(q-.12)/.88);proiettile(u[0],Math.min(u[1],606),p,1.7);});},
  q=>{terra();const v=stretto(q*2.4),k=stretto((q-.42)*3),f=stretto((q-.7)*4);
    if(q<.42){for(let i=0;i<2;i++)blocco({x:560,y:370+i*95,w:90,h:95,m:'pietra'});blocco({x:560,y:560,w:90,h:80,m:'pietra'});proiettile(100+v*448,458,2,2.6);bersaglioCuoco(780,'p',false);return;}
    una('crash','pietra',1);blocco({x:560,y:565,w:90,h:75,m:'pietra'});P([[560,566],[578,540],[598,560],[622,532],[650,566]]);fs('#a7a9b8',5);
    bersaglioCuoco(780,'p',true);
    [[700,300,.5,80],[800,420,1.1,64],[720,520,.3,44],[870,330,.8,36],[900,520,1.4,40]].forEach(([X,Y,g,l])=>{const px=605+(X-605)*k,py=455+(Y-455)*k;x.save();x.translate(px,py+(640-l/2-py)*f);x.rotate(g*k*2*(1-f));blocco({x:-l/2,y:-l/2,w:l,h:l,m:'pietra'});x.restore();});
    if(f<.5)stella(590,455,105,'#ffe14d');proiettile(548+f*70,458+f*152,2,2.6-f);if(f<.5)punta([200,458],[470,458],'#ff5d6c',22);txt('CRASH!',500,290,76,'#fff',13);}]];
const CAM=[[[60,230,600,440],[60,200,1580,480],[100,150,1500,530]],[[120,170,700,510],[130,220,1120,460],[60,20,3420,640]],[[90,400,760,240],[130,220,1120,460],[100,230,860,450]]];

function disegnaSpiega(){const S_=SPIEGHE[SP.k],frase=FRASI.narratrice[S_.id+(SP.i+1)],dur=Math.max(3,frase.length*.065);
 const parlaOra=parla();
 /* il passo dopo parte quando la voce ha finito */
 if(SP.i<2&&ora-SP.t0>dur&&!parlaOra)passoSpiega(SP.i+1);
 else if(SP.i==2&&!SP.fine&&ora-SP.t0>dur&&!parlaOra){SP.fine=ora;if(SP.k==2)suono('coro1',.6);}
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#8fd0f2');g.addColorStop(1,'#d9f2ff');x.fillStyle=g;x.fillRect(0,0,W,H);
 txt(SP.k==2&&SP.fine?'Hai vinto tutto!':S_.titolo,800,70,62,'#ffc300',14);
 S_.passi.forEach((e,i)=>{const Y=125+i*258,rx=480,rw=1090,rh=244,ora_=i==SP.i&&!SP.fine;box(30,Y,1540,rh+6,30,i<=SP.i?'#cfeafa':'#a9cde0',ora_?12:8,ora_?'#e0a000':INK);
   ell(80,Y+125,34,34,i<=SP.i?'#ffc300':'#c9c4bf',5);txt(String(i+1),80,Y+127,40,INK,0);if(i>SP.i)return;
   const q=i<SP.i?1:stretto((ora-SP.t0)/(dur*.8));const attuale=SP.i;SP.i=i;SP.attivo=attuale;
   x.save();x.beginPath();x.roundRect(rx,Y+6,rw,rh-6,18);x.clip();const [a,b,w,h]=CAM[SP.k][i],s=Math.min(rw/w,(rh-6)/h);x.translate(rx+(rw-w*s)/2,Y+6+(rh-6-h*s));x.scale(s,s);x.translate(-a,-b);SCENE[SP.k][i](q);x.restore();SP.i=attuale;
   x.font="900 38px 'Arial Rounded MT Bold',Arial,sans-serif";const righe=[''];for(const p of e.split(' ')){const t=(righe[righe.length-1]+' '+p).trim();if(x.measureText(t).width>320&&righe[righe.length-1])righe.push(p);else righe[righe.length-1]=t;}
   righe.forEach((t,j)=>txt(t,300,Y+127+(j-(righe.length-1)/2)*46,38,'#fff',8));});
 box(1404,22,80,64,18,'#fff8e0');P([[1422,56],[1422,48],[1444,30],[1466,48],[1466,56]]);fs('#e8262e',4);box(1428,54,32,24,3,'#fff',4);bottone(1404,22,80,64,()=>{if(SP.k==2)try{localStorage.setItem('catapulta-finita','1')}catch(e){};schermo='titolo';smetti();if(voce)voce.pause();SP=null;},'casa');
 audio(1500,22);
 /* dopo l'ultima spiegazione parte da sola la festa finale */
 if(SP.fine&&SP.k==2){if(ora-SP.fine>1.5){SP=null;festa();}return;}
 if(SP.fine){x.save();alone(true,true);box(30,18,200,92,34,'#37c04a',8);x.restore();P([[108,40],[172,64],[108,88]]);fs('#fff',6);
   bottone(30,18,200,92,()=>{const k=SP.k;SP=null;smetti();carica(liv+1);},'avanti');}}
