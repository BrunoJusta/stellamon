/* mais2: hora do dia, chuva, pesca, torre, prémios da Stelladex, registo, limite de nível, combates rápidos, sons de ambiente */
const CLIMA={chuva:0,id:null};
const MAIS=(()=>{
const CAP=[14,22,29,34,40,45,50,55,100],capN=()=>CAP[Math.min(8,J.ins||0)];
const PREM=[[10,'guia2',5],[25,'rebucado',2],[50,'guia3',5],[80,'rebucado',4],[120,'guia3',10],[176,'rebucado',15]];
const apanhadas=()=>Object.values(J.dx).filter(v=>v==2).length;
const CHOVE=['r2','r6','r7','r9','r3','r4','dourin','ribera','mondela'];
/* ---------- hora do dia: a luz muda com o tempo de jogo; a noite continua a ser só a da história ---------- */
const fase=()=>['dia','dia','dia','tarde','poente'][Math.floor(((J?.tp||0)+performance.now()/1000)/200)%5];
/* ---------- chuva ---------- */
const chuva=(dt,j)=>{if(!CLIMA.chuva||CLIMA.id!=MAPA.id)return;const M=MAPA;if(!M._chL){const N=typeof PE!='undefined'&&PE?170:260,g=new THREE.BufferGeometry,p=new Float32Array(N*6);M._chP=[];for(let i=0;i<N;i++)M._chP.push([(Math.random()-.5)*22,Math.random()*9,(Math.random()-.5)*18,11+Math.random()*5]);g.setAttribute('position',new THREE.BufferAttribute(p,3));M._chL=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:'#dcefff',transparent:true,opacity:.42,depthWrite:false,fog:false}));M._chL.frustumCulled=false;M._chL.renderOrder=5;M.c.add(M._chL)}
 const a=M._chL.geometry.attributes.position,p=a.array;M._chP.forEach((d,i)=>{d[1]-=d[3]*dt;d[0]-=1.6*dt;if(d[1]<0){d[1]=8+Math.random()*2;d[0]=(Math.random()-.5)*22;d[2]=(Math.random()-.5)*18}const x=j.x+d[0],z=j.z+d[2]-1;p[i*6]=x;p[i*6+1]=d[1];p[i*6+2]=z;p[i*6+3]=x+.07;p[i*6+4]=d[1]+.5;p[i*6+5]=z});a.needsUpdate=true;
 if(Math.random()<dt*14)part(j.x+(Math.random()-.5)*12,.07,j.z+(Math.random()-.5)*10,{f:3,s:.1,s1:.6,c:'#e6f4ff',v:.35,a:.45})};
let ult=null;
function mudou(){ult=MAPA;const fora=!MAPA.dentro&&!J.fl.noite,bloco=Math.floor(((J.tp||0)+performance.now()/1000)/300),h=(MAPA.id.length*7+MAPA.id.charCodeAt(1)*13+bloco*31)%10;
 CLIMA.chuva=fora&&CHOVE.includes(MAPA.base||MAPA.id)&&h<3?1:0;CLIMA.id=MAPA.id;
 if(CLIMA.chuva){if(!MAPA._ch){MAPA._ch=1;MAPA.sinc.push(dt=>chuva(dt,MUNDO.jg))}ceu('chuva')}
 AMB.muda()}
function tique(){if(typeof MAPA=='undefined'||!MAPA||typeof J=='undefined'||!J)return;if(MAPA!==ult)mudou();
 /* registo do que falta em cada zona visitada */
 if(typeof MUNDO!='undefined'&&MUNDO.npcs&&!(typeof BAT!='undefined'&&BAT)){(J.reg??={})[MAPA.id]=[(MAPA.itens||[]).filter(t=>!J.ap[t.id]&&(typeof veF=='undefined'||veF(t.k))).length,MUNDO.npcs.filter(n=>n.tr&&!J.tr[n.k]).length,MAPA.nome]}
 AMB.vol()}
/* ---------- pesca ---------- */
const pertoAgua=()=>{const j=MUNDO.jg;for(let a=0;a<16;a++){const r=a<8?1.4:2.6,x=j.x+Math.cos(a*.785)*r,z=j.z+Math.sin(a*.785)*r;if(MAPA.nada?.(x,z)||MAPA.erva.some(e=>e.ag&&e.on(x,z)))return true}return MAPA.nada?.(j.x,j.z)||false};
async function pesca(){while(PILHA.length)PILHA[0].fecha();const L=[];for(const e of MAPA.erva)if(e.ag&&TAB[e.tab])L.push(...TAB[e.tab].filter(l=>COND(l,1)));
 const nv=Math.max(4,Math.round(J.eq.reduce((a,m)=>a+m.l,0)/J.eq.length)-3),T_=L.length?L:[[21,nv,nv+2,10]];
 await fala('','You cast the line and wait.');await esp(900);
 if(Math.random()<.3){await fala('','Not even a nibble.');return}
 let tot=T_.reduce((a,t)=>a+(t[3]||1),0),r=Math.random()*tot,t=T_[0];for(const q of T_){r-=q[3]||1;if(r<=0){t=q;break}}
 const l=t[1]+Math.floor(Math.random()*(t[2]-t[1]+1)),m=cria(t[0],l);som.fx('captou');await fala('','Something is pulling.');
 const v=await combate({tipo:'selvagem',eq:[m]});if(v=='perdeu')await MUNDO.derrota();grava()}
/* ---------- torre ---------- */
async function torre(){while(PILHA.length)PILHA[0].fecha();const pool=Object.keys(B).map(Number).filter(n=>!EVO[n]&&!(typeof LEN!='undefined'&&LEN.includes(n))&&n!=137&&n!=139);let n=0;
 await fala('','Star Tower. Your team is healed before every battle. Lose once and the run ends.');
 for(;;){curaT();const lv=Math.min(100,58+n*2),eq=[];while(eq.length<3){const k=pool[Math.random()*pool.length|0];if(!eq.some(m=>m.n==k))eq.push(cria(k,lv,{iv:Math.min(31,12+n*2)}))}
  const v=await combate({tipo:'treinador',nome:`Tower Trainer ${n+1}`,gente:[911+n%4],eq,mus:n%5==4?'mestre':'treinador',arena:'pedra',din:0,ia:Math.min(.95,.7+n*.03),entra:false,fim:'Up you go.'});
  if(v!='ganhou')break;n++;const st=300+n*100;J.din+=st;J.torre=Math.max(J.torre||0,n);grava();
  if(await fala('',`${n} in a row. You got ${st} stars. Best run: ${J.torre}.`,{esc:['Next battle','Stop here']}))break}
 curaT();MUNDO.musica();await fala('',n?`The run ended at ${n}. Best run: ${J.torre||n}.`:'The run ended before it started. The tower will still be here.');grava()}
/* ---------- prémios da Stelladex ---------- */
async function premios(){while(PILHA.length)PILHA[0].fecha();const c=apanhadas();let d=0;J.fl.dxp??=0;
 /* evento da Fatimis: só quando todas as outras criaturas estão apanhadas */
 if(J.dx[151]!=2&&Object.keys(B).every(n=>n==151||n==177||J.dx[n]==2)){await fala('','The Stelladex is warm in your hands. Every page is full but one.');await fala('','A light comes down the road toward you, slowly, as if it has all the time in the world.');const v=await combate({tipo:'selvagem',eq:[cria(151,70,{iv:28})],mus:'lenda',entra:false,lenda:1});if(v=='perdeu')await MUNDO.derrota();else if(J.dx[151]==2)await fala('','Fatimis looked at you for a long moment, and stayed.');else await fala('','The light went back up the road. It will come again when you ask.');grava();return}
 while(J.fl.dxp<PREM.length&&c>=PREM[J.fl.dxp][0]){const p=PREM[J.fl.dxp];J.fl.dxp++;d++;await MUNDO.recebe(p[1],p[2])}
 if(!d)await fala('',J.fl.dxp>=PREM.length?'Every Stelladex prize is yours.':`${c} caught. The next prize comes at ${PREM[J.fl.dxp][0]}.`);grava()}
/* ---------- ecrãs ---------- */
function registo(){const R=J.reg||{},a=R[MAPA.id]||[0,0,MAPA.nome],ti=Object.values(R).reduce((s,v)=>s+v[0],0),tt=Object.values(R).reduce((s,v)=>s+v[1],0),fal=Object.values(R).filter(v=>v[0]+v[1]>0).sort((x,y)=>y[0]+y[1]-x[0]-x[1]).slice(0,PE?7:8);
 new Tela({sel:'x',html(){const w=PE?W-40:760,x=PE?20:60,f=PE?17:23,lin=(t,v)=>`<div style="display:flex;justify-content:space-between;gap:16px;padding:${PE?9:12}px 0;border-bottom:1px solid #ffffff22"><span>${t}</span><span style="font-weight:700">${v}</span></div>`;
  return fnd()+topo('Journal','book-open')+voltarB()+`<div style="position:absolute;left:${x}px;top:${PE?108:140}px;width:${w}px;color:#fff;font-size:${f}px;font-weight:500">${lin(`${a[2]}: items left`,a[0])+lin(`${a[2]}: trainers left`,a[1])+lin('All visited areas: items left',ti)+lin('All visited areas: trainers left',tt)+lin('Stelladex: caught',`${apanhadas()} of 176`)+lin('Star Tower: best run',J.torre||0)}<div style="margin-top:${PE?16:22}px;opacity:.8;font-size:${f*.86}px">${fal.length?'Where there is still something to find':'Nothing left in the areas you have visited.'}</div>${fal.map(v=>lin(v[2],`${v[0]} items, ${v[1]} trainers`)).join('')}</div>`+dicas([['Esc','Back']])},volta(){this.fecha()},on(){}})}
function extras(){const L=()=>[['pesca','Fish here',pertoAgua()?'':'No water nearby','fish'],['torre','Star Tower',J.fl.campeao?`Best run: ${J.torre||0}`:'After the League','crown'],['prem','Stelladex prizes',`${apanhadas()} caught`,'gift'],['reg','Journal','','book-open']];
 new Tela({sel:'pesca',html(s){const w=PE?W-40:640,h=PE?66:82;return fnd()+topo('Extras','sparkle')+voltarB()+L().map(([k,t,v,i],n)=>placa(PE?20:60,(PE?110:140)+n*(h+16),w,h,t,i,k==s?VM:AZ,k==s?OU:NO2,PE?21:28,k,{dir:v})).join('')+dicas([['Enter','Choose'],['Esc','Back']])},volta(){this.fecha()},
  async on(a){this.sel=a;if(a=='reg')return registo();if(a=='prem')return premios();if(a=='pesca'){if(!pertoAgua()||!J.eq.some(m=>m.hp>0)){som.fx('falha');return aviso('Stand next to water to fish','fish')}return pesca()}if(a=='torre'){if(!J.fl.campeao){som.fx('falha');return aviso('The tower opens after the League','crown')}return torre()}}})}
/* ---------- sons de ambiente ---------- */
const AMB=(()=>{let A,g,ru,tipo='',alvo=0,pross=0;const liga=()=>{if(A)return;try{A=new(window.AudioContext||webkitAudioContext)}catch(e){return}g=A.createGain();g.gain.value=0;g.connect(A.destination);const n=A.sampleRate*2,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=l*.98+(Math.random()*2-1)*.02;d[i]=l*6}ru=b;muda()};
 let nos=[];const para=()=>{for(const x of nos)try{x.stop?.();x.disconnect()}catch(e){}nos=[]};
 const ruido=(tp,f,q,lfo,vol)=>{const s=A.createBufferSource();s.buffer=ru;s.loop=true;const fl=A.createBiquadFilter();fl.type=tp;fl.frequency.value=f;fl.Q.value=q;const v=A.createGain();v.gain.value=vol;const o=A.createOscillator(),og=A.createGain();o.frequency.value=lfo;og.gain.value=vol*.6;o.connect(og);og.connect(v.gain);s.connect(fl);fl.connect(v);v.connect(g);s.start();o.start();nos.push(s,o,fl,v,og)};
 const pio=(f0,f1,t,d,v)=>{const o=A.createOscillator(),e=A.createGain();o.type='sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+d*.3);e.gain.linearRampToValueAtTime(0,t+d);o.connect(e);e.connect(g);o.start(t);o.stop(t+d+.02)};
 const muda=()=>{if(!A||typeof MAPA=='undefined'||!MAPA)return;const f=MAPA._f?.[0],n=J.fl.noite&&!MAPA.dentro,k=MAPA.dentro?'':CLIMA.chuva?'chuva':n?'noite':(MAPA.aguas||MAPA.luz=='mar')?'mar':(f=='neve'||f=='serra'||MAPA.luz=='neve')?'vento':'campo';if(k==tipo)return;tipo=k;para();
  if(k=='mar')ruido('lowpass',520,.4,.11,.9);else if(k=='vento')ruido('bandpass',380,.7,.07,.8);else if(k=='chuva')ruido('highpass',1800,.3,.5,.5)};
 const vol=()=>{if(!A)return;const b=typeof BAT!='undefined'&&BAT,v=[0,.33,.66,1][OPC.fx??2]*(b||!tipo?0:.11);g.gain.setTargetAtTime(v,A.currentTime,.4);if(A.state!='running')A.resume().catch(()=>{});const t=A.currentTime;
  if(!b&&t>pross){if(tipo=='campo'){const f=2400+Math.random()*1800,q=1+(Math.random()*3|0);for(let i=0;i<q;i++)pio(f,f*(1.1+Math.random()*.3),t+.05+i*.16,.09,.5);pross=t+2+Math.random()*5}else if(tipo=='noite'){for(let i=0;i<5;i++)pio(4300,4250,t+.05+i*.07,.04,.35);pross=t+.8+Math.random()*1.4}else pross=t+3}};
 return{liga,muda,vol}})();
function liga(){CEUS.chuva=['#7f93a6','#b9c6d2','#9fb0a8','#6f8478','#dfe8f2',1.05,'#b6c4cf',1.05];TEMPO.chuva=chuva;
 const ceu0=ceu;ceu=function(n){const f=n=='dia'&&typeof J!='undefined'&&J&&typeof MAPA!='undefined'&&MAPA&&!MAPA.dentro;ceu0(f?(CLIMA.chuva&&CLIMA.id==MAPA.id?'chuva':fase()):n)};
 setInterval(tique,500);for(const e of['pointerdown','keydown'])addEventListener(e,()=>AMB.liga(),{once:true})}
return{liga,extras,capN,CAP,fase}})();
