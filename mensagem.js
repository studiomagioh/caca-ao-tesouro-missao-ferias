/* ---------- Mensagem secreta e mensagem final ---------- */
/* Os dois momentos usam o mesmo tocador, no balão de áudio do Ravi:
   as ondas vão preenchendo e o pontinho anda no tempo do áudio,
   com o tempo decorrido e o total embaixo. Como no WhatsApp,
   só o play toca e pausa; tocar ou arrastar nas ondas volta e
   avança o áudio. O Ravi só se mexe enquanto o áudio toca de
   verdade. A versão do áudio (explorador, exploradora,
   exploradores ou exploradoras) é a mesma nos dois, escolhida
   pelo gerador. */
/* Alturas das ondinhas, desenhadas uma vez e iguais nos dois balões
   e na telinha do celular da página de vendas */
const ONDAS=[38,58,44,72,92,62,46,82,100,76,52,66,88,56,42,62,96,72,46,58,
  82,66,52,92,76,46,62,86,56,42,66,52,38,48];
document.querySelectorAll("[data-wave]").forEach(onda=>{
  const ponto=onda.firstElementChild;
  ONDAS.forEach(altura=>{
    const barra=document.createElement("i");
    barra.style.setProperty("--h",altura+"%");
    onda.insertBefore(barra,ponto);
  });
});
/* Um áudio por vez: tocar um pausa o outro, como no WhatsApp */
const audiosDaPrevia=[];
function criarTocador(prefixo, painel, montarSrc, aoRenderizar){
  const state={nome:"",versao:"explorador"};
  const audio=document.getElementById(prefixo+"-audio");
  const onda=document.getElementById(prefixo+"-wave");
  const botao=document.getElementById(prefixo+"-ouvir");
  const barras=onda.querySelectorAll("i");
  const ponto=onda.querySelector(".wave-dot");
  const tempoAtual=document.getElementById(prefixo+"-tempo-atual");
  const tempoTotal=document.getElementById(prefixo+"-tempo-total");
  audiosDaPrevia.push(audio);
  /* O estado de verdade é o do próprio áudio (paused/ended).
     Nada de estado paralelo otimista: era ele que dessincronizava
     do som no celular e deixava o ícone mostrando pausa com o
     áudio parado, ou play com o áudio tocando. */
  let arrastando=false, idArrasto=null, fracaoArrasto=0;
  /* Posição escolhida nas ondas com o áudio pausado, ainda não
     confirmada pelo aparelho. No celular, tocar na faixa antes do
     primeiro play não garante nada: o áudio pode nem ter carregado
     (sem duração, não há para onde buscar) e há aparelho que
     descarta a posição marcada antes de tocar e começa do zero.
     Por isso a posição fica guardada: a bolinha e o tempo mostram
     onde a pessoa deixou, e o play reaplica a posição quando o
     som realmente começa. Só sai daqui quando a reprodução passa
     pelo ponto escolhido, quando a pessoa escolhe outro ponto,
     quando a mensagem termina ou quando a versão do áudio troca. */
  let posicaoPedida=null, aguardandoInicio=false, carregamentoPedido=false;
  let larguraOnda=0, caixaArrasto=null, quadro=null, quadroArrasto=null;
  let barrasPintadas=-1, segundoMostrado=-1, duracaoMostrada=-1, ariaMostrado="";
  function formatar(segundos){
    if(!isFinite(segundos)||segundos<0) return "0:00";
    const s=Math.floor(segundos);
    return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
  }
  function duracaoValida(){
    return isFinite(audio.duration)&&audio.duration>0;
  }
  function moverPonto(fracao){
    if(!larguraOnda) larguraOnda=onda.clientWidth;
    ponto.style.transform="translate3d("+(fracao*larguraOnda)+"px,-50%,0)"+
      " translateX(-50%)"+(arrastando?" scale(1.35)":"");
  }
  /* Enquanto a posição escolhida não foi confirmada, é ela que a
     bolinha e o tempo mostram, não o zero de onde o aparelho
     talvez comece */
  function mostrandoPosicaoPedida(){
    return posicaoPedida!==null&&(audio.paused||aguardandoInicio);
  }
  function atualizarProgresso(){
    const fracao=arrastando?fracaoArrasto
      :mostrandoPosicaoPedida()?posicaoPedida
      :(duracaoValida()?Math.min(1,Math.max(0,audio.currentTime/audio.duration)):0);
    moverPonto(fracao);
    const pintadas=Math.round(fracao*barras.length);
    if(pintadas!==barrasPintadas){
      const de=barrasPintadas<0?0:Math.min(barrasPintadas,pintadas);
      const ate=barrasPintadas<0?barras.length:Math.max(barrasPintadas,pintadas);
      for(let i=de;i<ate;i++)
        barras[i].classList.toggle("played",i<pintadas);
      barrasPintadas=pintadas;
    }
    const atual=(arrastando||mostrandoPosicaoPedida())&&duracaoValida()
      ?fracao*audio.duration:audio.currentTime;
    const segundo=isFinite(atual)&&atual>0?Math.floor(atual):0;
    if(segundo!==segundoMostrado){
      segundoMostrado=segundo;
      tempoAtual.textContent=formatar(atual);
    }
    const duracaoChave=duracaoValida()?audio.duration:-1;
    if(duracaoChave!==duracaoMostrada){
      duracaoMostrada=duracaoChave;
      tempoTotal.textContent=formatar(audio.duration);
    }
    const aria=Math.round(fracao*100)+"|"+segundo+"|"+duracaoChave;
    if(aria!==ariaMostrado){
      ariaMostrado=aria;
      onda.setAttribute("aria-valuenow",String(Math.round(fracao*100)));
      onda.setAttribute("aria-valuetext",formatar(atual)+" de "+formatar(audio.duration));
    }
  }
  if("ResizeObserver" in window){
    new ResizeObserver(entradas=>{
      const largura=entradas[0].contentRect.width;
      if(Math.abs(largura-larguraOnda)>.5){
        larguraOnda=largura;
        atualizarProgresso();
      }
    }).observe(onda);
  }
  function atualizarBotao(){
    const tocando=!audio.paused&&!audio.ended;
    document.querySelector("#panel-"+painel+" .card")
      .classList.toggle("playing",tocando);
    botao.setAttribute("aria-pressed",String(tocando));
    botao.setAttribute("aria-label",
      (tocando?"Pausar mensagem"
        :audio.ended?"Ouvir de novo a mensagem"
        :audio.currentTime>0.05||(posicaoPedida!==null&&posicaoPedida>0)
          ?"Continuar mensagem"
        :"Ouvir mensagem")+" do Ravi");
  }
  function atualizarTudo(){ atualizarProgresso(); atualizarBotao(); }
  /* A reprodução chegou ao ponto escolhido: a posição guardada
     cumpriu o papel e sai, para um pause e play depois continuarem
     de onde o áudio parou, sem voltar ao ponto antigo. Busca ainda
     em curso não confirma nada: o relógio já mostra o destino
     antes de o som chegar lá. */
  function confirmarPosicao(){
    if(posicaoPedida===null||audio.paused||audio.seeking
        ||!duracaoValida()) return;
    if(audio.currentTime>=posicaoPedida*audio.duration-0.35){
      posicaoPedida=null; aguardandoInicio=false;
    }
  }
  /* A bolinha anda quadro a quadro enquanto toca; um laço só,
     que para sozinho quando o áudio pausa ou termina */
  function acompanhar(){
    quadro=null;
    confirmarPosicao();
    atualizarProgresso();
    if(!audio.paused&&!audio.ended)
      quadro=requestAnimationFrame(acompanhar);
  }
  function iniciarAcompanhamento(){
    if(quadro===null) quadro=requestAnimationFrame(acompanhar);
  }
  function buscar(fracao){
    fracao=Math.min(1,Math.max(0,fracao));
    /* Escolhida com o áudio pausado, a posição fica guardada até a
       reprodução passar por ela (é o próximo play que tem que
       começar de onde a bolinha está). Tocando, a busca vale na
       hora e nada fica guardado. Arrastar até o fim encerra a
       mensagem, tocando ou não: o ícone volta para play e o
       próximo toque recomeça do início. */
    posicaoPedida=fracao<1&&audio.paused?fracao:null;
    if(duracaoValida()){
      audio.currentTime=fracao*audio.duration;
      if(fracao>=1&&!audio.paused) audio.pause();
    }
    atualizarTudo();
  }
  function render(){
    document.getElementById(prefixo+"-titulo-nome").textContent=
      state.nome?state.nome.slice(0,40):"você";
    const src=montarSrc(state.versao);
    if(!audio.src.endsWith(src)){
      /* Trocar a versão para o áudio e zera o tocador na hora */
      posicaoPedida=null; aguardandoInicio=false; carregamentoPedido=false;
      audio.src=src;
      atualizarTudo();
    }
    if(aoRenderizar) aoRenderizar(state.versao);
  }
  audio.addEventListener("loadedmetadata",()=>{
    /* A duração chegou depois de a pessoa já ter escolhido um
       ponto nas ondas: marca a posição no áudio agora. Se o
       aparelho mesmo assim começar do zero no play, o evento
       "playing" abaixo reaplica. */
    if(posicaoPedida!==null&&duracaoValida()){
      const alvo=posicaoPedida*audio.duration;
      if(Math.abs(audio.currentTime-alvo)>0.35) audio.currentTime=alvo;
    }
    atualizarTudo();
  });
  audio.addEventListener("durationchange",atualizarProgresso);
  audio.addEventListener("timeupdate",()=>{ confirmarPosicao(); atualizarProgresso(); });
  audio.addEventListener("seeked",atualizarTudo);
  audio.addEventListener("play",()=>{
    audiosDaPrevia.forEach(a=>{if(a!==audio&&!a.paused)a.pause();});
    atualizarBotao(); iniciarAcompanhamento();
  });
  /* O som começou de verdade. Se o aparelho ignorou a posição
     escolhida antes do play e começou do início, busca o ponto
     da bolinha agora, com o áudio já tocando, que é quando ele
     aceita. Se já começou no ponto, não mexe em nada. */
  audio.addEventListener("playing",()=>{
    if(aguardandoInicio&&posicaoPedida!==null&&duracaoValida()){
      const alvo=posicaoPedida*audio.duration;
      if(audio.currentTime<alvo-0.35) audio.currentTime=alvo;
    }
    confirmarPosicao();
    atualizarTudo(); iniciarAcompanhamento();
  });
  audio.addEventListener("pause",()=>{
    /* Pausou antes de o som confirmar a posição: ela continua
       guardada para o próximo play começar dela */
    aguardandoInicio=false;
    atualizarTudo();
  });
  audio.addEventListener("ended",()=>{
    posicaoPedida=null; aguardandoInicio=false;
    atualizarTudo();
  });
  audio.addEventListener("error",atualizarTudo);
  /* Só o play toca e pausa, como no WhatsApp. O ícone é lido do
     estado real do áudio logo depois do comando (paused troca na
     hora), então ele muda no toque sem nunca mentir: se o aparelho
     recusar tocar, o ícone volta para play sozinho. */
  botao.addEventListener("click",e=>{
    if(e.detail>0) e.currentTarget.blur();
    if(!audio.paused&&!audio.ended){
      audio.pause();
    }else{
      /* Sem posição escolhida nas ondas, mensagem terminada
         recomeça do início. Com posição escolhida, o play começa
         dela: marca de novo aqui e, se o aparelho ainda assim
         começar do zero, o "playing" reaplica. */
      if(posicaoPedida===null&&(audio.ended||(duracaoValida()
          &&audio.currentTime>=audio.duration-0.05)))
        audio.currentTime=0;
      if(posicaoPedida!==null){
        aguardandoInicio=true;
        if(duracaoValida()){
          const alvo=posicaoPedida*audio.duration;
          if(Math.abs(audio.currentTime-alvo)>0.35)
            audio.currentTime=alvo;
        }
      }
      carregamentoPedido=true;
      const pedido=audio.play();
      if(pedido&&pedido.catch) pedido.catch(atualizarTudo);
      iniciarAcompanhamento();
    }
    atualizarTudo();
  });
  /* Tocar ou arrastar nas ondas só mostra a prévia no dedo e
     busca ao soltar. O áudio não é pausado nem retomado pelo
     arrasto: se estava tocando, continua do novo ponto; se
     estava pausado, fica pausado no ponto escolhido. Pausar e
     retomar no meio do gesto era o que quebrava no celular. */
  function fracaoDoToque(e){
    const caixa=caixaArrasto||onda.getBoundingClientRect();
    return caixa.width>0
      ?Math.min(1,Math.max(0,(e.clientX-caixa.left)/caixa.width)):0;
  }
  onda.addEventListener("pointerdown",e=>{
    if(arrastando||(e.button!==undefined&&e.button>0)) return;
    e.preventDefault();
    /* Primeiro toque nas ondas antes de qualquer play: pede o
       carregamento já, para a duração e a posição existirem
       quando a pessoa soltar o dedo ou apertar o play. Uma vez
       só por versão, para não reiniciar um carregamento em curso. */
    if(audio.paused&&audio.readyState===0&&!carregamentoPedido){
      carregamentoPedido=true;
      try{audio.load();}catch(_){}
    }
    try{onda.setPointerCapture(e.pointerId);}catch(_){}
    caixaArrasto=onda.getBoundingClientRect();
    larguraOnda=caixaArrasto.width;
    arrastando=true; idArrasto=e.pointerId;
    fracaoArrasto=fracaoDoToque(e);
    onda.classList.add("arrastando");
    atualizarProgresso();
  });
  onda.addEventListener("pointermove",e=>{
    if(!arrastando||e.pointerId!==idArrasto) return;
    const eventos=e.getCoalescedEvents?e.getCoalescedEvents():null;
    const ultimo=eventos&&eventos.length?eventos[eventos.length-1]:e;
    fracaoArrasto=fracaoDoToque(ultimo);
    moverPonto(fracaoArrasto);
    if(quadroArrasto===null){
      quadroArrasto=requestAnimationFrame(()=>{
        quadroArrasto=null;
        if(arrastando) atualizarProgresso();
      });
    }
  },{passive:true});
  function encerrarArrasto(){
    arrastando=false; idArrasto=null; caixaArrasto=null;
    if(quadroArrasto!==null) cancelAnimationFrame(quadroArrasto);
    quadroArrasto=null;
    onda.classList.remove("arrastando");
  }
  onda.addEventListener("pointerup",e=>{
    if(!arrastando||e.pointerId!==idArrasto) return;
    fracaoArrasto=fracaoDoToque(e);
    encerrarArrasto();
    buscar(fracaoArrasto);
  });
  /* Gesto interrompido pelo aparelho cancela a prévia sem
     pular o áudio para onde o dedo estava */
  function cancelarArrasto(e){
    if(!arrastando||e.pointerId!==idArrasto) return;
    encerrarArrasto();
    atualizarTudo();
  }
  onda.addEventListener("pointercancel",cancelarArrasto);
  onda.addEventListener("lostpointercapture",cancelarArrasto);
  /* Pelo teclado, as setas voltam e avançam 5 segundos */
  onda.addEventListener("keydown",e=>{
    if(!duracaoValida()) return;
    let alvo=null;
    if(e.key==="ArrowLeft"||e.key==="ArrowDown") alvo=audio.currentTime-5;
    else if(e.key==="ArrowRight"||e.key==="ArrowUp") alvo=audio.currentTime+5;
    else if(e.key==="Home") alvo=0;
    else if(e.key==="End") alvo=audio.duration;
    if(alvo===null) return;
    e.preventDefault();
    buscar(Math.min(audio.duration,Math.max(0,alvo))/audio.duration);
  });
  render();
  atualizarTudo();
  return {state:state,render:render};
}
/* Na versão publicada, cada página de mensagem abre pelo QR code já
   com o nome e a versão do áudio na URL (?nome=...&versao=...),
   gerados no navegador da mãe pelo gerador. */
(function(){
  const params=new URLSearchParams(window.location.search);
  const nome=(params.get("nome")||"").trim().slice(0,40);
  const versoes=["explorador","exploradora","exploradores","exploradoras"];
  const versao=versoes.includes(params.get("versao"))?params.get("versao"):"explorador";
  if(document.getElementById("panel-mensagem")){
    const t=criarTocador("m","mensagem",
      v=>"assets/audio-"+v+"-ambiente.mp3?v=4");
    t.state.nome=nome; t.state.versao=versao; t.render();
  }
  if(document.getElementById("panel-final")){
    const t=criarTocador("f","final",
      /* Exploradoras usa a gravação separada que a Marina aprovou, não o
         último trecho da gravação com os oito textos. O nome de arquivo
         próprio evita que o aparelho sirva do cache o áudio antigo. */
      v=>v==="exploradoras"
        ?"assets/audio-final-exploradoras-separado-ambiente.mp3?v=4"
        :"assets/audio-final-"+v+"-ambiente.mp3?v=4",
      v=>{
        document.getElementById("f-note").innerHTML=v.endsWith("s")
          ?'Guardem os certificados com carinho <span class="linha-mobile">e comemorem muito!</span>'
          :'Guarde o seu certificado com carinho <span class="linha-mobile">e comemore muito!</span>';
      });
    t.state.nome=nome; t.state.versao=versao; t.render();
  }
})();
