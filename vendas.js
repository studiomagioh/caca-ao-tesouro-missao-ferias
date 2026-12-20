/* ---------- Veja por dentro: celular interativo ---------- */
/* Na tela do gerador, os nomes são digitados como se a mãe
   estivesse preenchendo: Giovanna e menina marcada, depois
   Matteo e menino marcado. Na mensagem secreta, o leitor do
   Ravi funciona sem áudio nenhum, como se o play tivesse sido
   apertado: a bolinha corre até o fim.
   As animações só começam com a parte animada visível na tela.
   No celular os botões ficam acima do card colorido e o
   aparelho só aparece depois dele, então tocar num botão
   deixava a animação pendente esperando a detecção de que o
   celular entrou na tela, detecção que dentro do aplicativo
   falhava: nenhuma das quatro etapas se mexia. Agora, no
   celular, o toque rola a página até o aparelho e a animação
   da etapa começa em seguida, como no computador. A primeira
   descida até ele, sem toque, continua começando a animação
   quando o aparelho aparece. Voltar a um botão (ou tocar de
   novo no mesmo) recomeça a animação dele, e sair no meio
   cancela a vez em andamento, sem duas animações se
   misturarem. Se a pessoa passar direto pelo celular no meio
   da animação, ela volta para a fila e toca inteira na volta.
   No celular, dentro do aplicativo, nem a detecção de
   visibilidade nem a rolagem automática até o aparelho são
   confiáveis: a animação de uma vez só tocava fora da tela e
   terminava antes de a pessoa chegar no aparelho, e as
   quatro etapas pareciam paradas. Por isso, só no celular,
   cada etapa repete em ciclo, com uma pausa entre uma vez e
   outra, enquanto estiver aberta: quando a pessoa chega no
   aparelho, a animação está tocando ou recomeça em seguida,
   sem depender de detecção nenhuma. No celular as etapas
   também tocam mesmo com o "reduzir movimento" do aparelho
   ligado, porque a demonstração é o movimento em si e, sem
   ele, as quatro telas parecem quebradas. No computador
   continua uma vez só, como sempre foi. */
const genShot=document.querySelector('[data-shot="gerador"]');
const genPhone=document.querySelector(".peek-phone-wrap .phone");
const genDemo=[
  {nome:"Giovanna",opcao:0},
  {nome:"Matteo",opcao:1}
];
let genDemoRun=0, genPlaying=false;
function genSleep(ms){return new Promise(resolve=>setTimeout(resolve,ms));}
function resetGenDemo(){
  genShot.querySelectorAll(".gen-field").forEach(field=>{
    field.classList.remove("filled","focused","typing");
    field.querySelector(".gen-typed").textContent="Nome da criança";
  });
  genShot.querySelectorAll(".gen-sexo span").forEach(opcao=>
    opcao.classList.remove("selected"));
}
async function playGenDemo(run){
  const fields=genShot.querySelectorAll(".gen-field");
  const sexos=genShot.querySelectorAll(".gen-sexo");
  resetGenDemo();
  if(!peekMobile()&&
     window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    genDemo.forEach((crianca,i)=>{
      fields[i].classList.add("filled");
      fields[i].querySelector(".gen-typed").textContent=crianca.nome;
      sexos[i].children[crianca.opcao].classList.add("selected");
    });
    return;
  }
  await genSleep(650);
  for(let i=0;i<genDemo.length;i++){
    if(run!==genDemoRun) return;
    const field=fields[i];
    const typed=field.querySelector(".gen-typed");
    field.classList.add("focused","typing");
    await genSleep(380);
    if(run!==genDemoRun) return;
    field.classList.add("filled");
    typed.textContent="";
    for(const letra of genDemo[i].nome){
      typed.textContent+=letra;
      await genSleep(125+Math.random()*75);
      if(run!==genDemoRun) return;
    }
    await genSleep(460);
    if(run!==genDemoRun) return;
    field.classList.remove("focused","typing");
    sexos[i].children[genDemo[i].opcao].classList.add("selected");
    await genSleep(700);
  }
  /* No celular a digitação repete em ciclo, com pausa, para
     estar sempre tocando quando a pessoa chega no aparelho */
  if(peekMobile()&&run===genDemoRun&&
     genShot.classList.contains("active")){
    await genSleep(2600);
    if(run===genDemoRun&&genShot.classList.contains("active"))
      startGenDemo();
  }
}
function startGenDemo(){
  const run=++genDemoRun;
  genPlaying=true;
  playGenDemo(run).then(()=>{
    if(run===genDemoRun) genPlaying=false;
  });
}
function stopGenDemo(){
  genDemoRun++;
  genPlaying=false;
  resetGenDemo();
}
/* Mensagem secreta: o leitor toca em silêncio, no tempo da
   mensagem de verdade. O play vira pausa, o Ravi balança, as
   ondas vão preenchendo, a bolinha corre até o fim e o tempo
   decorrido anda junto; no fim, o play volta. Sair da tela no
   meio cancela e zera, então a volta sempre recomeça. */
const msgShot=document.querySelector('[data-shot="audio"]');
const msgVoice=msgShot.querySelector(".msg-voice");
const msgDot=msgShot.querySelector(".msg-wave-dot");
const msgTempo=msgShot.querySelector(".msg-tempo-atual");
const MSG_DURACAO=16;
let msgDemoRun=0,msgDemoFrame=0,msgPlaying=false;
function renderMsgDemo(fracao){
  const barras=msgShot.querySelectorAll(".msg-wave i");
  barras.forEach((barra,i)=>
    barra.classList.toggle("played",fracao>0&&i/barras.length<=fracao));
  msgDot.style.left=(fracao*100)+"%";
  msgTempo.textContent="0:"+String(Math.floor(fracao*MSG_DURACAO)).padStart(2,"0");
}
function resetMsgDemo(){
  cancelAnimationFrame(msgDemoFrame);
  msgVoice.classList.remove("playing");
  renderMsgDemo(0);
}
async function playMsgDemo(run){
  resetMsgDemo();
  if(!peekMobile()&&
     window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    renderMsgDemo(1);
    if(run===msgDemoRun) msgPlaying=false;
    return;
  }
  await genSleep(650);
  if(run!==msgDemoRun) return;
  msgVoice.classList.add("playing");
  const inicio=performance.now();
  const passo=agora=>{
    if(run!==msgDemoRun) return;
    const fracao=Math.min(1,(agora-inicio)/(MSG_DURACAO*1000));
    renderMsgDemo(fracao);
    if(fracao<1){
      msgDemoFrame=requestAnimationFrame(passo);
    }else{
      msgVoice.classList.remove("playing");
      /* No celular o leitor repete em ciclo, com pausa */
      if(peekMobile()&&run===msgDemoRun&&
         msgShot.classList.contains("active")){
        setTimeout(()=>{
          if(run===msgDemoRun&&msgShot.classList.contains("active"))
            startMsgDemo();
        },2600);
      }else{
        msgPlaying=false;
      }
    }
  };
  msgDemoFrame=requestAnimationFrame(passo);
}
function startMsgDemo(){
  msgPlaying=true;
  playMsgDemo(++msgDemoRun);
}
function stopMsgDemo(){
  msgDemoRun++;
  msgPlaying=false;
  resetMsgDemo();
}
/* Cartões: a tela rola como um dedo passando no celular.
   O primeiro fica um pouco em cima e o segundo
   logo abaixo, só com o começo aparecendo; a página sobe até
   o segundo aparecer inteiro, fica um pouco nele, desce de
   volta para o primeiro e para. A distância é a da rolagem
   de verdade: o que passa da altura da tela, então no fim o
   segundo termina com o mesmo respiro embaixo e o fim do
   primeiro ainda aparece em cima. Sair da tela no meio
   cancela e volta para o primeiro, então a volta sempre
   recomeça o movimento. */
function makeScrollDemo(shot){
  const track=shot.querySelector(".peek-track");
  let run=0,anim=null,playing=false;
  function reset(){
    if(anim){anim.cancel();anim=null;}
    track.style.transform="";
  }
  async function scroll(vez,de,para,duracao){
    const a=track.animate(
      [{transform:"translateY("+de+"px)"},
       {transform:"translateY("+para+"px)"}],
      {duration:duracao,easing:"cubic-bezier(.32,.72,.24,1)",fill:"forwards"});
    anim=a;
    try{await a.finished;}catch(e){return false;}
    if(vez!==run) return false;
    track.style.transform=para?"translateY("+para+"px)":"";
    a.cancel();
    if(anim===a) anim=null;
    return true;
  }
  async function play(vez){
    reset();
    if(!peekMobile()&&
       window.matchMedia("(prefers-reduced-motion: reduce)").matches){
      if(vez===run) playing=false;
      return;
    }
    const distancia=Math.max(0,track.offsetHeight-shot.clientHeight);
    if(!distancia){if(vez===run) playing=false;return;}
    await genSleep(850);
    if(vez!==run) return;
    if(!await scroll(vez,0,-distancia,1500)) return;
    await genSleep(1700);
    if(vez!==run) return;
    if(!await scroll(vez,-distancia,0,1400)) return;
    /* No celular a rolagem dos cartões repete em ciclo, com
       pausa no cartão 1 entre uma vez e outra */
    if(peekMobile()&&vez===run&&shot.classList.contains("active")){
      await genSleep(2600);
      if(vez===run&&shot.classList.contains("active")){
        play(++run);
        return;
      }
    }
    if(vez===run) playing=false;
  }
  return {
    get playing(){return playing;},
    start(){playing=true;play(++run);},
    stop(){run++;playing=false;reset();}
  };
}
const cardsShot=document.querySelector('[data-shot="cartoes"]');
const cardsDemo=makeScrollDemo(cardsShot);
/* Certificado: o efeito dinâmico é só o nome colorido
   mudando, como a digitação do gerador. Giovanna aparece
   inteira, apaga letra a letra, Matteo é digitado no lugar,
   fica um pouco, apaga e volta a Giovanna, em ciclo enquanto
   a tela estiver aberta e visível. O título fica fixo em
   "exploradores", sem trocar a palavra a cada nome. Sair
   para outro botão ou passar direto pelo celular cancela e
   volta para a Giovanna inteira, então a volta sempre
   recomeça a troca do começo. */
const certShot=document.querySelector('[data-shot="certificado"]');
const certNameLine=certShot.querySelector(".cert-name");
const certTyped=certShot.querySelector(".cert-typed");
const certNames=["Giovanna","Matteo"];
let certDemoRun=0,certPlaying=false;
function resetCertDemo(){
  certNameLine.classList.remove("typing");
  certTyped.textContent=certNames[0];
}
async function playCertDemo(run){
  resetCertDemo();
  if(!peekMobile()&&
     window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    if(run===certDemoRun) certPlaying=false;
    return;
  }
  certNameLine.classList.add("typing");
  await genSleep(1100);
  let i=0;
  while(run===certDemoRun){
    const atual=certNames[i];
    for(let n=atual.length-1;n>=0;n--){
      certTyped.textContent=atual.slice(0,n);
      await genSleep(70);
      if(run!==certDemoRun) return;
    }
    await genSleep(400);
    if(run!==certDemoRun) return;
    i=(i+1)%certNames.length;
    const novo=certNames[i];
    for(const letra of novo){
      certTyped.textContent+=letra;
      await genSleep(125+Math.random()*75);
      if(run!==certDemoRun) return;
    }
    await genSleep(1800);
  }
}
const certDemo={
  get playing(){return certPlaying;},
  start(){certPlaying=true;playCertDemo(++certDemoRun);},
  stop(){certDemoRun++;certPlaying=false;resetCertDemo();}
};
/* Fila da animação: a parte escolhida fica pendente até o
   pedaço que se anima estar visível de verdade. O alvo de cada
   parte é o elemento da animação: a segunda criança no
   gerador (quando ela aparece, os dois nomes já estão na
   tela), o balão do Ravi na mensagem e as telas dos cartões
   e do certificado. */
let peekPending="gerador";
const peekTargets={
  gerador:genShot.querySelectorAll(".gen-sexo")[1],
  audio:msgVoice,
  cartoes:cardsShot.querySelector(".scr-cards"),
  certificado:certShot.querySelector(".scr-cert")
};
const peekVisible={gerador:false,audio:false,cartoes:false,certificado:false};
/* No celular os botões ficam acima do card colorido e o aparelho
   só aparece depois dele, então a animação não pode depender só
   de detectar que o celular entrou na tela: dentro do aplicativo
   essa detecção falha e nenhuma das quatro etapas se mexia, mesmo
   com a pessoa olhando para o aparelho. No celular, tocar num
   botão leva o aparelho para o meio da tela e a animação da etapa
   começa em seguida, igual ao computador, onde o celular já está
   ao lado dos botões. No computador nada disso muda. */
function peekMobile(){
  return window.matchMedia("(max-width:800px)").matches;
}
let peekMobileTimer=0,peekStartedAt=0;
function playPeek(key){
  const shot=document.querySelector('[data-shot="'+key+'"]');
  if(!shot||!shot.classList.contains("active")) return;
  peekStartedAt=Date.now();
  if(key==="gerador") startGenDemo();
  else if(key==="audio") startMsgDemo();
  else if(key==="cartoes") cardsDemo.start();
  else if(key==="certificado") certDemo.start();
}
function maybePlayPeek(){
  if(!peekPending||!peekVisible[peekPending]) return;
  const key=peekPending;
  peekPending=null;
  playPeek(key);
}
/* Conferência pela posição na tela, de reserva para quando o
   IntersectionObserver não avisar (ele é quem manda, porque
   enxerga o recorte da janela mesmo dentro de um iframe).
   Só vale quando a página rola por dentro: se a janela tiver
   a altura da página inteira, a posição sozinha diria que
   está tudo visível mesmo fora da tela de quem visita. */
function peekRectVisible(key){
  const el=peekTargets[key];
  if(!el) return false;
  if(!peekMobile()&&
     document.documentElement.scrollHeight<=window.innerHeight*1.5)
    return false;
  const rect=el.getBoundingClientRect();
  if(rect.height===0) return false;
  if(peekMobile())
    return rect.top<window.innerHeight*.92&&rect.bottom>60;
  if(key==="cartoes"||key==="certificado")
    return rect.top<window.innerHeight*.75&&rect.bottom>120;
  return rect.top<window.innerHeight-40&&rect.bottom>80;
}
function checkPeekRect(){
  if(peekPending&&peekRectVisible(peekPending)){
    peekVisible[peekPending]=true;
    maybePlayPeek();
  }
}
let peekScrollQueued=false;
window.addEventListener("scroll",()=>{
  if(peekScrollQueued) return;
  peekScrollQueued=true;
  requestAnimationFrame(()=>{
    peekScrollQueued=false;
    checkPeekRect();
  });
},{passive:true});
/* No celular, enquanto houver animação esperando (a primeira
   descida até o aparelho), a posição é conferida de tempos em
   tempos, sem depender do evento de rolagem nem do observador,
   que dentro do aplicativo podem não avisar */
setInterval(()=>{
  if(peekPending&&peekMobile()) checkPeekRect();
},800);
if("IntersectionObserver" in window){
  Object.keys(peekTargets).forEach(key=>{
    const el=peekTargets[key];
    if(!el) return;
    new IntersectionObserver(entries=>{
      const entry=entries[0];
      /* No celular basta o pedaço animado aparecer: exigir mais
         da metade dele na tela fazia a etapa não começar quando
         o aparelho estava só parcialmente à vista */
      const needed=peekMobile()?.15:
        (key==="cartoes"||key==="certificado")?.3:.55;
      peekVisible[key]=entry.isIntersecting&&
        entry.intersectionRatio>=needed;
      maybePlayPeek();
    },{threshold:[0,.15,.3,.55,.8]}).observe(el);
  });
  /* Passou direto pelo celular no meio da animação: cancela e
     devolve para a fila, para tocar inteira quando voltar */
  if(genPhone){
    new IntersectionObserver(entries=>{
      if(entries[0].intersectionRatio>=.08) return;
      /* No celular o toque no botão rola a página até o aparelho
         e a animação começa durante essa rolagem: um aviso de
         "saiu da tela" dessa hora não cancela a etapa que acabou
         de começar */
      if(peekMobile()&&Date.now()-peekStartedAt<2000) return;
      if(genPlaying){
        stopGenDemo();
        peekPending="gerador";
      }else if(msgPlaying){
        stopMsgDemo();
        peekPending="audio";
      }else if(cardsDemo.playing){
        cardsDemo.stop();
        peekPending="cartoes";
      }else if(certDemo.playing){
        certDemo.stop();
        peekPending="certificado";
      }
    },{threshold:[0,.08,.5]}).observe(genPhone);
  }
}else{
  Object.keys(peekVisible).forEach(key=>peekVisible[key]=true);
  maybePlayPeek();
}
document.querySelectorAll(".peek-btn").forEach(btn=>btn.addEventListener("click",()=>{
  const key=btn.dataset.peek;
  const estavaNoGerador=genShot.classList.contains("active");
  const estavaNaMensagem=msgShot.classList.contains("active");
  const estavaNosCartoes=cardsShot.classList.contains("active");
  const estavaNoCertificado=certShot.classList.contains("active");
  document.querySelectorAll(".peek-btn").forEach(b=>
    b.setAttribute("aria-selected",String(b===btn)));
  document.querySelectorAll(".shot").forEach(s=>
    s.classList.toggle("active",s.dataset.shot===key));
  document.querySelectorAll(".cap-panel").forEach(c=>
    c.classList.toggle("active",c.dataset.cap===key));
  if(key!=="gerador"&&estavaNoGerador) stopGenDemo();
  if(key!=="audio"&&estavaNaMensagem) stopMsgDemo();
  if(key!=="cartoes"&&estavaNosCartoes) cardsDemo.stop();
  if(key!=="certificado"&&estavaNoCertificado) certDemo.stop();
  /* Tocar de novo no botão da parte aberta recomeça a animação
     dela, em vez de não acontecer nada */
  if(key==="gerador"&&estavaNoGerador&&genPlaying) stopGenDemo();
  if(key==="audio"&&estavaNaMensagem&&msgPlaying) stopMsgDemo();
  if(key==="cartoes"&&estavaNosCartoes&&cardsDemo.playing) cardsDemo.stop();
  if(key==="certificado"&&estavaNoCertificado&&certDemo.playing) certDemo.stop();
  peekPending=key;
  if(peekMobile()){
    /* Celular: o toque leva o aparelho para o meio da tela e a
       animação da etapa começa logo em seguida, sem esperar a
       detecção de visibilidade. Tocar em outro botão no meio do
       caminho troca a etapa e cancela o começo da anterior */
    peekPending=null;
    peekVisible[key]=true;
    clearTimeout(peekMobileTimer);
    const reduzido=window.matchMedia(
      "(prefers-reduced-motion: reduce)").matches;
    if(genPhone) genPhone.scrollIntoView({
      behavior:reduzido?"auto":"smooth",block:"center"});
    peekMobileTimer=setTimeout(()=>playPeek(key),reduzido?0:500);
    return;
  }
  maybePlayPeek();
  /* Se o observador não avisar da troca de tela, a conferência
     pela posição destrava a animação com o celular na tela */
  setTimeout(checkPeekRect,350);
}));