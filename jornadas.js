/* Desafios opcionais. As cenas e recompensas continuam nos respetivos capítulos. */
const Jornadas=(()=>{
 const F=()=>J.fl;
 const tom=i=>som.notaMemoria([330,440,554,660][i],.46);
 function painel(nome,texto,botoes,agir,desenha){
  return new Promise(ok=>new Tela({cls:'atl jornada',sel:'0',semHover:true,
   html(s){return `<div style="position:absolute;inset:0;display:grid;place-items:center;background:radial-gradient(ellipse at top,#196c7750,#0c1735de)">
    <section class="folha" style="background:#102a47f5;box-shadow:0 12px 48px #06142680;box-sizing:border-box;width:min(94%,610px);max-height:92%;overflow:auto;text-align:center;padding:18px">
    <div class="sob">${nome}</div>${texto()}
    <div class="lote" style="justify-content:center;margin:14px 0">${botoes().map((t,i)=>`<button data-a="${i}" class="escolha ${+s===i?'marca':''}">${t}</button>`).join('')}</div>
    <button class="escolha" data-a="volta">Later</button></section></div>`},
   depois(){this.el.style.background="transparent";desenha?.(this.el)},
   on(k){this.sel=k;if(agir(+k)){this.fecha();som.fx('ok');ok(true)}else this.pinta()},
   volta(){this.fecha();ok(false)}
  }));
 }
 const paletas=[['Poppy','#bc243b','#ffc839'],['Ocean','#164683','#56e2c1'],['Plum','#6a245d','#ffae69']];
 function pintar(P,C,codigo){
  const [,a,b]=paletas[(codigo-1)%3],cores=[a,b,'#fff4cd'].map(c=>new T.Color(c));
  for(let i=0;i<P.length;i+=3){
   const x=P[i],y=P[i+1];
   if(y<.352||Math.max(C[i],C[i+1],C[i+2])<.045)continue;
   const faixa=codigo>3?Math.abs(x)*12+y*9:y*12;
   const cor=cores[y>.84?2:Math.floor(faixa)%2];
   cor.toArray(C,i);
  }
 }
 async function oficina(){
  const f=F();let tinta=0,risca=0,fitas=0;
  const codigo=()=>1+tinta+3*risca+6*fitas;
  await fala('Mask Carver Olímpio','The horns clip into the crown. Here, hold it still. You choose the colours. I’ll tie the ribbons.');
  let escolha=codigo();
  const modelo='<div data-cab style="height:min(38vh,300px)"></div>';
  const mostra=el=>VER3D.poe(el.querySelector('[data-cab]'),190,1+4*escolha);
  while(true){
   escolha=codigo();
   const sim=await painel('Trasmonte · Mask workshop',()=>modelo+'<p>Turn the model to inspect your work.</p>',
    ()=>[paletas[tinta][0],risca?'Chevrons':'Stripes',fitas?'Gold bells':'No bells','Finish'],
    i=>{if(i===3)return true;if(i===0)tinta=(tinta+1)%3;else if(i===1)risca^=1;else fitas^=1;escolha=codigo()},
    mostra);
   if(!sim)return false;
   let editar=false;
   const confirma=await painel('Which mask should Cabeçouro wear?',
    ()=>modelo+'<p>Cabeçouro stays shiny either way.</p>',
    ()=>[(escolha===0?'✓ ':'')+'Original shiny',(escolha?'✓ ':'')+'Custom mask','Edit','Confirm'],
    i=>{if(i<2){escolha=i===0?0:codigo();return false}editar=i===2;return true},
    mostra);
   if(!confirma)return false;
   if(editar)continue;
   f.mascara=escolha;grava();return true;
  }
 }
 function fragmentos(m){
  const partes=[[-4.4,-20.6,'crown'],[5,-21.6,'left horn'],[-1,-30,'right horn']];
  partes.forEach(([x,z,n],i)=>{
   const key='papel'+i,feito=()=>!!F()[key]||F().cab!==1;
   brilhoQ(m,x,z,'#ffb960',feito);
   const p=mesh(i?new T.ConeGeometry(.15,.43,8):new T.IcosahedronGeometry(.22,0),cor('#b83636'),x,.13,z,m.c);
   p.rotation.z=i===1?-.7:.7;m.sinc.push(()=>p.visible=!feito());
   m.ativ.push({x,z,f:async()=>{
    if(feito())return;
    const f=F();f[key]=1;som.fx('item');
    const total=partes.filter((_,k)=>f['papel'+k]).length;
    if(total===3)f.cab=2;grava();
    await fala('','The '+n+' of a festival mask. ('+total+'/3) '+(total===3?'Take the pieces to the little one. Olímpio will meet you there.':'Check the bend west of the first slope and the trail north of it.'));
   }});
  });
 }
 async function sino(){
  const seq=[0,2,1,0],L=['Low','Middle','High'];let n=0,msg='The king starts low, climbs to the top, then comes down one step at a time.';
  function ouvir(){seq.forEach((v,i)=>som.notaMemoria([330,440,554][v],.4,i*.54))}
  ouvir();
  return painel('Vimara · The way home',()=>`<svg width="176" height="84" viewBox="0 0 176 84" aria-hidden="true">${[0,1,2].map(j=>`<g transform="translate(${32+56*j} 36) scale(${1-j*.15})" fill="${seq[n-1]===j?'#fff5b9':'#f7b447'}"><circle r="6" cy="-24"/><circle r="6" cy="23"/><path d="M-23 20Q-15 12 -15 -5A15 15 0 0 1 15 -5Q15 12 23 20Z"/><path d="M-17 12H17" stroke="#985225" stroke-width="3"/></g>`).join('')}</svg><p>${msg}</p><h2>${seq.map((v,i)=>i<n?L[v]:'♢').join(' · ')}</h2>`,
   ()=>[...L,'Replay'],i=>{if(i===3){ouvir();return}tom(i);
    if(seq[n]!==i){n=0;msg='The echo fades. Try again.';return}
    return ++n===seq.length});
 }
 async function canais(){
  let nivel=[3,0,0],msg='Open a gate to move one measure to the next basin. Leave one in each so the little one can swim home.';
  const ganhou=await painel('Aveira · Salt pans',()=>`<p>${msg}</p><div style="display:flex;gap:6px;justify-content:center">${nivel.map((n,i)=>`<div style="flex:1;background:linear-gradient(to top,#178fa4 ${n*30}%,#091933 ${n*30}%);border:1px solid #78dfde;border-radius:8px;padding:8px 0;height:100px">${['Tide','Canal','Harbour'][i]}<h2>${n}</h2></div>`).join('')}</div>`,
   ()=>['Tide → Canal','Canal → Harbour','Reset'],i=>{
    if(i===2){nivel=[3,0,0];return}
    if(!nivel[i]){msg='That basin is dry. Open the upstream gate first.';return}
    nivel[i]--;nivel[i+1]++;som.fx('Water');
    msg=nivel[2]>1?'Too much water in the harbour. Reset the gates.':'Match the water lines.';
    return nivel.every(v=>v===1);
   });
  if(!ganhou)return false;
  await CENA(async()=>{
   const a=A_('aveB3');
   if(a){
    await MUNDO.cam(a.x,a.z,1,0,.4);
    await anda(a,0,-10,3);await anda(a,0,-5,3);
    await MUNDO.cam(3,-4,1,0,.4);await anda(a,3,-3.6,3);som.cria(88);
    await anda(a,7,-3.6,3);MUNDO.tiraNpc('aveB3');
   }
  });return true;
 }
 // A confiança do Drago cresce entre rondas. Falhar uma deixa não custa HP.
 async function treino(r){
  const f=F(),key='treino'+r;
  if(f[key])return true;
  const passos=[[1,0],[0,2,1],[2,1,0],[0,1,2,0],[1,2,0,1]][r];
  const nomes=['Brace','Step','Breathe'],sinais=['Shield rising','Lance pointing','Smoke curling'];
  let i=0,erro='';
  const venceu=await painel('Monsara · Training '+(r+1)+'/5',()=>`<p>Brace for the shield. Sidestep the lance. Breathe through the smoke.</p>
   <img alt="" src="${des(173)}" height="88"><h2>${sinais[passos[i]]}</h2><p>${erro||'Trust'} · ${'★'.repeat(i)}${'☆'.repeat(passos.length-i)}</p>`,
   ()=>nomes,k=>{if(k!==passos[i]){erro='Drago looks to you. Try that move again';som.fx('nao');return}
    erro='';tom(k);return ++i===passos.length});
  if(venceu){f[key]=1;grava();await fala('',[
   'Drago used to close its eyes before every blow. This time it watched the lance.',
   'A child copies the little sidestep. Drago shows her how to do it again.',
   'The herald shouts “Down!” Drago takes one long breath instead.',
   'Drago nudges your hand away. It wants to try the last turn alone.',
   'You wait for the bell. Drago steps forward before it rings.'
  ][r])}return venceu;
 }
 const pistas=[
  ['A contact sheet shows three portraits. Only the middle one has a pink cast. At its edge a loose thread catches the light.','What softened the light?',['A pink filter','Silk lining','A mirror'],1],
  ['An orchard receipt reads “One bag, returned.” On the back is a perfect little circle of face powder.','What did the buyer keep?',['A pocket mirror','A silk bow','A handle'],0],
  ['Hotel register, Tuesday. “One guest, two handles.” The departure photo shows a single handle on the right.','What should be in lost property?',['A clasp','Right handle','Left handle'],2]
 ];
 async function deduz(j){
  const [texto,pergunta,op,c]=pistas[j];
  await fala('Verdana · Evidence',texto);
  const q=await fala('Verdana · Evidence',pergunta,{esc:op});
  if(q!==c){await fala('','Something doesn’t fit. Ask to see the evidence again.');return false}return true;
 }
 async function mala(){
  if(F().costura)return true;
  const pecas=['Clasp','Lining','Mirror','Body','Handles'],ordem=[3,1,2,4,0];let i=0;
  const sim=await painel('Verdana · The finishing touches',()=>`<svg width="100" height="90" viewBox="0 0 100 90"><path d="M29 36V28A21 21 0 0 1 71 28V36" stroke="#f0b858" fill="none" stroke-width="6"/><rect x="9" y="30" width="82" height="54" rx="10" fill="#d5688d"/><path d="M10 40Q50 73 90 40" fill="#ffacc4"/><circle cx="50" cy="54" r="7" fill="#f9d46a"/></svg><p>Start with the outside. Sew in the silk, slip the glass inside, add the handles and snap it shut.</p><h2>${ordem.slice(0,i).map(k=>pecas[k]).join(' · ')||'0 / 5'}</h2>`,
   ()=>pecas,k=>{if(k!==ordem[i]){som.fx('nao');return}tom(i%4);return ++i===5});
  if(sim){F().costura=1;grava()}return sim;
 }
 function eco(m,i){
  const a=m.lam[i].position;
  for(let j=0;j<20;j++){
   const t=j*PI/10;
   part(a.x,.65,a.z,{vx:Math.sin(t)*2,vz:Math.cos(t)*2,vy:.18,v:1,s:.16,s1:.02,c:m.lamC[i],f:1});
  }
 }
 function vento(m){
  let t=0;
  m.sinc.push(dt=>{
   const f=F(),p=PEG[f.peg||0];if(!p||!f.pao||!f.c6||temL(147)||CUT.on||BAT)return;
   t+=dt;if(t<.2)return;t=0;
   const a=jus(),dx=p[0]-a.x,dz=p[1]-a.z,d=Math.hypot(dx,dz)||1;
   for(let i=0;i<3;i++){
    const r=.4+i*.44;
    part(a.x+dx/d*r,.43,a.z+dz/d*r,{vx:dx/d*1.6,vz:dz/d*1.6,vy:.28,v:1.28,s:.13,s1:.03,c:i===1?'#fff5cd':'#ffb963',f:1});
   }
  });
 }
 async function neve(i){
  const f=F();
  const [pergunta,op]=i===0?['The chair rocks. For an instant you are back in the kitchen.',['Pull it closer','Sit beside it']]:
   ['The case is full. There is room for one more thing.',['Pack the old photo','Take his scarf']];
  const q=await fala('',pergunta,{esc:op});if(q<0)return false;
  f['lem'+i]=q+1;
  await legenda((i===0?['The legs scrape the floor. From upstairs you hear “Lift it, Justa!” You had forgotten the sound of his voice.','You put your elbows on the table. For once nobody tells you to take them off.']:
   ['In the photo he is looking at you, not at the camera. You turn it face up.','You wrap it twice around your neck. There is a name sewn inside. Yours.'])[q],3400);
  return true;
 }
 async function saudade(){
  const f=F();if(f.recordacao)return;
  const q=await fala('','Something from the dream can cross the water with you.',{esc:['André’s star','Grandmother’s recipe']});
  f.recordacao=q===1?2:1;
  const estrela=f.recordacao===1;
  for(let i=0;i<32;i++)part(3+Math.sin(i)*2,.4,-8+Math.cos(i)*2,{vy:1,v:2,s:.2,f:1,c:estrela?'#ffdf76':'#ffab98'});
  await fala('Dad',estrela?'He kept throwing it into the river. I spent half that summer with wet socks.':'She left the salt off the list. She always said there would be enough in the tears.');
 }
 async function prova(i){
  const f=F(),achados=ND_T.map((_,j)=>j).filter(j=>f['ndE'+(j+1)]);
  let msg='Which exhibit contradicts this statement?';
  return painel('Barcela · '+ND_T[i][0],()=>`<p>“${ND_T[i][3]}”</p><p>${msg}</p>`,
   ()=>achados.map(j=>['Cash box','Oil lamp','Receipt'][j]),k=>{
    const j=achados[k];if(j===i)return true;
    msg=ND_T[j][6]+' That explains a different statement.';som.fx('nao');
   });
 }
 function estrelas(m){
  const g=new T.Group();m.c.add(g);
  const pts=VEL_P.map(pos=>{const [x,z]=m.vela[pos];return new T.Vector3(x,1.8,z)});
  const acesas=pts.map((p,i)=>{
   const a=new T.Group();g.add(a);
   mesh(new T.OctahedronGeometry(.15),new T.MeshBasicMaterial({color:'#fff1ac'}),p.x,p.y,p.z,a);
   if(i)a.add(new T.Line(new T.BufferGeometry().setFromPoints([pts[i-1],p]),new T.LineBasicMaterial({color:'#ffd780'})));
   return a;
  });
  m.sinc.push(()=>acesas.forEach((a,i)=>a.visible=i<(F().vl||0)));
 }
 const recordacoes=['The empty chair faces the table again.','A loaf steams in a forest of flowers.','The boat rocks once against the pier.','A shadow swallows the sun.','Three weather vanes turn towards the square.','A little dragon refuses to fall.','Four shells answer one another.','A silk flower trembles under the lights.'];
 function diario(k){
  if(!['stories','legends','done'].includes(k))return '';
  const f=F(),lista=[];
  const ficha=(lenda,nome,aberta,fim,desc)=>{
   if(k==='done'?!fim:(!aberta||fim||lenda!==(k==='legends')))return;
   lista.push(`<div class="folha" style="margin-top:12px"><div class="sob">${nome}</div><p>${fim?'Completed':desc}</p></div>`);
  };
  ficha(false,'Trasmonte · Behind the mask',f.cab,f.cab===3,f.cab===2?'Bring the mask to the festival.':'Search Snow Pass · '+[0,1,2].filter(i=>f['papel'+i]).length+'/3 pieces');
  ficha(false,'Vimara · The night watch',f.vim,f.vim===3,f.vim===2?'Play the castle bells.':'Inspect the pedestal, fountain and castle door · '+vimN()+'/3');
  ficha(false,'Aveira · A way home',f.ave,f.ave===3,f.ave===2?'Balance the water at the north wheel.':'Find the crank in the salt pans.');
  if(f.c6){
   ficha(true,'Monsara · Stand tall',J.drago,temL(174),'Train with Sir Jorge · '+(f.dr||0)+'/5 rounds');
   ficha(true,'Verdana · Lost property',f.bag,temL(176),f.bag===6?'Return to the hotel runway.':'Reconstruct the bag · '+(f.bag||0)+'/6 pieces');
   ficha(true,'Lake · Echoes',f.concha||J.vi.fundo,temL(175),'Answer the shells · '+(f.concha||0)+'/4 melodies');
   ficha(true,'Summit · Snowbound',LYM.some((_,i)=>f['lyM'+i]),temL(146),'Find the chair, medal and suitcase · '+LYM.filter((_,i)=>f['lyM'+i]).length+'/3');
   ficha(true,'Forest · Fresh bread',f.pao,temL(147),'Follow the golden crumbs · '+(f.peg||0)+'/'+PEG.length);
   ficha(true,'Dream · The crossing',f.dA||f.dG,temL(148),f.dPai?'Walk to the far shore.':'Say goodbye to André and Grandmother before the boat leaves.');
   ficha(true,'Barcela · Before dawn',f.nd,temL(149)&&temL(150),f.nd>=3?'Return to the Edge of the Map.':'Test the three stories · '+ndV()+'/3 · '+ND_T.filter((_,i)=>f['ndE'+(i+1)]).map(t=>t[6]).join(' '));
   ficha(true,'Cova · The constellation',LEN.every(temL),temL(151),'Light the candles · '+(f.vl||0)+'/8. '+recordacoes.slice(0,f.vl||0).join(' '));
  }
  return lista.join('');
 }
 return {pintar,fragmentos,oficina,sino,canais,treino,deduz,mala,eco,vento,neve,saudade,prova,estrelas,recordacoes,diario};
})();
