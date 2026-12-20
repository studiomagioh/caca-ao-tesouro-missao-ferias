/* ---------- Gerador ---------- */
/* Rota fixa dos esconderijos: só lugares comuns de qualquer casa brasileira,
   sem depender de estante, planta, sapateira, mochila ou cômodo específico.
   A mãe não escolhe nada; os lugares já vêm indicados nas instruções. */
const ROTA=[
  {curto:"Geladeira",rotulo:"Dentro da geladeira, na prateleira da frente",
   pista:"Sou bem gelada e guardo o lanche da família. Abra minha porta com um adulto e procure bem na frente!",
   pistaPlural:"Sou bem gelada e guardo o lanche da família. Abram minha porta com um adulto e procurem bem na frente!"},
  {curto:"Sofá, entre as almofadas",rotulo:"Entre as almofadas do sofá",
   pista:"Sou macio e grandão, onde a família senta para descansar. Procure entre minhas almofadas, sem bagunçar!",
   pistaPlural:"Sou macio e grandão, onde a família senta para descansar. Procurem entre minhas almofadas, sem bagunçar!"},
  {curto:"Mesa de jantar",rotulo:"Sobre a mesa de jantar",
   pista:"Onde a família se senta para comer e conversar sem pressa, uma pista espera na mesa de jantar!"},
  {curto:"Pia do banheiro, ao lado da escova de dentes",rotulo:"Na pia do banheiro, ao lado da escova de dentes",
   pista:"Onde a escova dança com a pasta de dente, uma pista sorri na pia para a gente!"},
  {curto:"Junto aos brinquedos",rotulo:"Junto aos brinquedos, onde eles ficam guardados",
   pista:"Onde seus brinquedos ficam guardados, uma pista se misturou para brincar do seu lado!",
   pistaPlural:"Onde os brinquedos de vocês ficam guardados, uma pista se misturou para brincar do lado de vocês!"},
  {curto:"Dentro de um sapato da criança",rotulo:"Dentro de um sapato da criança, com uma ponta aparecendo",
   pista:"Um dos seus sapatos ficou diferente: tem uma pista escondida bem na frente!"},
  {curto:"Janela da sala",rotulo:"Encostado na janela da sala, na altura da criança",
   pista:"Onde o sol entra para iluminar a sala, uma pista espera encostada na janela!"},
  {curto:"Embaixo do travesseiro da criança",rotulo:"Embaixo do travesseiro da criança",
   pista:"Onde você sonha abraçando o travesseiro, uma pista dorme embaixo dele, bem ligeiro!",
   pistaPlural:"Onde vocês sonham abraçando o travesseiro, uma pista dorme embaixo dele, bem ligeiro!"},
  {curto:"Atrás da porta do quarto maior",rotulo:"Atrás da porta do quarto maior, encostado no chão",
   pista:"Atrás da porta do quarto maior, bem perto do chão, uma pista espera em silêncio pela sua atenção!",
   pistaPlural:"Atrás da porta do quarto maior, bem perto do chão, uma pista espera em silêncio pela atenção de vocês!"}
];
const TESOURO={curto:"Tesouro: guarda-roupa da criança",
  rotulo:"dentro do guarda-roupa da criança, entre as roupas",
  pista:"Você seguiu as pistas e cumpriu cada missão. O tesouro espera no guarda-roupa!",
  pistaPlural:"Vocês seguiram as pistas e cumpriram cada missão. O tesouro espera no guarda-roupa!"};
const MISSOES=[
  ["Ravi","Fareje o ar de olhos fechados por 10 segundos. O que você sente?","ravi","Farejando como o Ravi","Farejem o ar de olhos fechados por 10 segundos. O que vocês sentem?"],
  ["Lola","Encontre a coisa mais bonita da sala e conte o porquê.","lola","A coisa mais bonita","Encontrem a coisa mais bonita da sala e contem o porquê."],
  ["Bento","Invente uma máquina maluca com o corpo: faça o barulho dela!","bento","A máquina maluca","Inventem uma máquina maluca com o corpo: façam o barulho dela!"],
  ["Téo","Dê 5 pulos e gire uma vez, como um tigre feliz.","teo","Pulos de tigre","Deem 5 pulos e girem uma vez, como tigres felizes."],
  ["Ravi","Ande pela sala como um detetive, de lupa imaginária.","ravi","Detetive de lupa","Andem pela sala como detetives, de lupa imaginária."],
  ["Lola","Faça um desenho rápido no ar com o dedo: um coração para quem você ama.","lola","Desenho no ar","Façam um desenho rápido no ar com o dedo: um coração para quem vocês amam."],
  ["Bento","Empilhe 3 almofadas sem deixar cair. Você constrói como ninguém!","bento","Torre de almofadas","Empilhem 3 almofadas sem deixar cair. Vocês constroem como ninguém!"],
  ["Téo","Dance como um animal escolhido por quem está com você.","teo","Dança do animal","Dancem como um animal escolhido por quem está com vocês."],
  ["Ravi","Diga 3 palavras que rimam com TESOURO. Vale inventar uma!","ravi","Rimas com tesouro","Digam 3 palavras que rimam com TESOURO. Vale inventar uma!"],
  ["Lola","Abra bem os braços e grite: EU SOU EXPLORADOR(A) DAS FÉRIAS!","lola","O grito da vitória"]
];
/* Desenho grande do lugar de cada pista, para quem ainda não lê */
const LUGARES=[
 '<rect x="19" y="5" width="26" height="54" rx="4"/><path d="M19 22h26"/><path d="M26 13v4M26 27v6"/>',
 '<path d="M14 30V20a6 6 0 0 1 6-6h24a6 6 0 0 1 6 6v10"/><path d="M8 38a6 6 0 0 1 12 0v4h24v-4a6 6 0 0 1 12 0v10a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z"/><path d="M32 42v12M20 54v4M44 54v4"/>',
 '<path d="M8 24h48"/><path d="M14 24v30M50 24v30"/><circle cx="32" cy="15" r="7"/><circle cx="32" cy="15" r="3"/>',
 '<path d="M12 34h40l-4 14a6 6 0 0 1-6 4H22a6 6 0 0 1-6-4z"/><path d="M32 52v6M24 58h16"/><path d="M24 34v-8a6 6 0 0 1 12 0"/><path d="M44 14l6 12M47 12l2 4M51 16l-3 2"/>',
 '<rect x="10" y="36" width="18" height="18" rx="3"/><rect x="30" y="36" width="18" height="18" rx="3"/><path d="M19 18l9 12H10z"/><circle cx="46" cy="20" r="8"/>',
 '<path d="M10 44V22a6 6 0 0 1 10-4l8 10c6 5 14 8 22 9a6 6 0 0 1 4 6v3a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z"/><path d="M10 44h44"/>',
 '<rect x="12" y="8" width="40" height="48" rx="3"/><path d="M32 8v48M12 32h40"/><circle cx="43" cy="19" r="4"/>',
 '<rect x="8" y="22" width="48" height="24" rx="10"/><path d="M8 34c8-5 16 5 24 0s16 5 24 0"/><path d="M48 10l1.5 3.5L53 15l-3.5 1.5L48 20l-1.5-3.5L43 15l3.5-1.5z"/>',
 '<rect x="18" y="6" width="28" height="52" rx="3"/><rect x="24" y="13" width="16" height="18" rx="2"/><circle cx="41" cy="36" r="2.4"/>',
 '<rect x="12" y="8" width="40" height="50" rx="3"/><path d="M32 8v50M12 18h40"/><path d="M27 32v6M37 32v6"/>'
];
/* Estilo 2 escolhido pela Marina: preenchido suave, com a cor do
   personagem clarinha por dentro (fill no CSS de .place-icon) */
const lugarSvg=i=>'<svg class="place-icon" viewBox="0 0 64 64" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+LUGARES[i]+"</svg>";
const esc=s=>s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

document.getElementById("g-rota").innerHTML=
  '<li><span class="n">1</span>Primeiro cartão, entregue em mãos</li>'+
  ROTA.map((l,i)=>'<li><span class="n">'+(i+2)+"</span>"+l.curto+"</li>").join("")+
  '<li class="tesouro"><span class="n" aria-hidden="true">★</span>'+TESOURO.curto+"</li>";

const kidsBox=document.getElementById("g-criancas");
/* Remover só aparece quando há mais de uma criança: com uma só,
   não há o que apagar e a linha fica limpa. */
function refreshCriancas(){
  const varias=kidsBox.children.length>1;
  kidsBox.querySelectorAll(".remover").forEach(b=>b.style.display=varias?"":"none");
  document.getElementById("g-add").disabled=kidsBox.children.length>=4;
}
let criancaSeq=0;
function addCrianca(){
  if(kidsBox.children.length>=4) return;
  const d=document.createElement("div"); d.className="crianca";
  const grupo="sexo-"+(++criancaSeq);
  d.innerHTML='<input type="text" class="nome" maxlength="30" placeholder="Nome da criança" autocomplete="off" aria-label="Nome da criança">'+
    '<div class="sexo" role="radiogroup" aria-label="Menina ou menino">'+
    '<label><input type="radio" name="'+grupo+'" value="menina" aria-label="Menina">Menina</label>'+
    '<label><input type="radio" name="'+grupo+'" value="menino" aria-label="Menino">Menino</label></div>'+
    '<button class="remover" type="button" aria-label="Remover criança">Remover</button>';
  d.querySelector(".remover").addEventListener("click",()=>{d.remove();refreshCriancas();});
  kidsBox.appendChild(d);
  refreshCriancas();
}
addCrianca();
document.getElementById("g-add").addEventListener("click",addCrianca);
/* Mexeu nos dados depois de gerar: a prévia antiga não vale mais para baixar */
function dadosMexidos(){
  if(document.getElementById("preview").style.display==="block"){
    document.getElementById("g-download").style.display="none";
    const baixarBaixo=document.getElementById("g-download-bottom");
    if(baixarBaixo) baixarBaixo.style.display="none";
    document.getElementById("g-stale").style.display="block";
  }
}
kidsBox.addEventListener("input",dadosMexidos);
kidsBox.addEventListener("change",dadosMexidos);

let lastNome="";
document.getElementById("g-form").addEventListener("submit",e=>{
  e.preventDefault();
  const kids=[...kidsBox.querySelectorAll(".crianca")]
    .map(r=>({nome:r.querySelector(".nome").value.trim(),
      sexo:(r.querySelector('input[type="radio"]:checked')||{}).value||""}))
    .filter(k=>k.nome);
  const nomes=kids.map(k=>k.nome);
  const nome=nomes.length<=2?nomes.join(" e ")
    :nomes.slice(0,-1).join(", ")+" e "+nomes[nomes.length-1];
  const tratamento=kids.length===1?(kids[0].sexo==="menina"?"exploradora":"explorador")
    :(kids.every(k=>k.sexo==="menina")?"exploradoras":"exploradores");
  const error=document.getElementById("g-error");
  if(!nome){error.textContent="Escreva o nome da criança para personalizar a missão.";error.style.display="block";return;}
  if(kids.some(k=>!k.sexo)){error.textContent="Escolha menina ou menino para cada criança, para o material sair certo.";error.style.display="block";return;}
  error.style.display="none";
  document.getElementById("g-stale").style.display="none";
  lastNome=nome;
  const N=esc(nome),T=tratamento;
  /* Concordância do material gerado: singular ou irmãos juntos, e
     nosso/nossa conforme explorador ou exploradora */
  const plural=kids.length>1;
  const nosso={explorador:"nosso",exploradora:"nossa",
    exploradores:"nossos",exploradoras:"nossas"}[tratamento];
  const oficial=plural?"oficiais":"oficial";

  /* Um certificado para cada criança, com o nome e o tratamento dela:
     certificado dividido entre irmãos é motivo de briga */
  const certificadosArr=kids.map(k=>{
    const tKid=k.sexo==="menina"?"exploradora":"explorador";
    const nomeSize=k.nome.length<=10?"5.6cqw":k.nome.length<=16?"4.9cqw":k.nome.length<=22?"4.2cqw":"3.7cqw";
    return {rotulo:"Certificado de "+esc(k.nome),
      extra:'',html:
      '<article class="sheet base cert-base">'+
      '<img class="base-art" src="assets/img-17.webp" alt="">'+
      '<div class="base-text">'+
        '<p class="base-title">Certificado de '+tKid+'<br>oficial das férias</p>'+
        '<p class="base-body base-certificamos">Certificamos que</p>'+
        '<p class="base-name" style="font-size:'+nomeSize+'">'+esc(k.nome)+"</p>"+
        '<p class="base-body">seguiu todas as pistas, cumpriu todas as missões<br>e encontrou o tesouro escondido!</p>'+
      "</div>"+
      '<div class="qr-wrap"><div class="qr-slot qr-final" data-nome="'+esc(k.nome)+'" data-tratamento="'+tKid+'" aria-label="QR code da mensagem final"></div>'+
      '<p class="qr-caption"><strong>Mensagem especial</strong><br>aponte a câmera</p></div>'+
      '<p class="base-medal-note">Recorte a medalha e passe uma fita pela argola.</p>'+
      '<p class="sheet-foot">Uma criação do Studio Magioh</p>'+
    "</article>"};
  });

  /* Tabela da folha da mãe: o primeiro cartão fica com ela, os de 2 a 10
     vão para os esconderijos e o tesouro fecha a tabela, destacado */
  const linhas='<tr><td>Primeiro cartão</td><td>Fica com você. Entregue depois da mensagem do Ravi.</td></tr>'+
    ROTA.map((l,i)=>"<tr><td>Cartão "+(i+2)+"</td><td>"+l.rotulo+"</td></tr>").join("")+
    '<tr class="tesouro"><td>Tesouro</td><td>Dentro do guarda-roupa da criança, entre as roupas</td></tr>';
  const grito=kids.every(k=>k.sexo==="menina")?"EU SOU EXPLORADORA DAS FÉRIAS!"
    :kids.every(k=>k.sexo==="menino")?"EU SOU EXPLORADOR DAS FÉRIAS!"
    :"EU SOU EXPLORADOR DAS FÉRIAS! e EU SOU EXPLORADORA DAS FÉRIAS!";
  const cartoes=MISSOES.map((m,i)=>{
    const pista=i<9?(plural&&ROTA[i].pistaPlural?ROTA[i].pistaPlural:ROTA[i].pista)
                   :(plural?TESOURO.pistaPlural:TESOURO.pista);
    const missao=i===9?(plural?"Abram bem os braços e cada um grite: ":"Abra bem os braços e grite: ")+grito
                      :(plural?m[4]:m[1]);
    return '<article class="clue" style="--char-bg:var(--'+m[2]+'-bg);--char-mid:var(--'+m[2]+'-mid);--char-text:var(--'+m[2]+'-text)">'+
      '<div class="clue-head"><span class="clue-num">'+(i+1)+"</span>"+
      '<div class="clue-head-text"><span class="clue-pill">Missão Férias</span>'+
      '<p class="clue-title">'+m[3]+"</p></div>"+
      '<img class="face" src="assets/rosto-'+m[2]+'.webp" alt="Rosto '+(m[0]==="Lola"?"da":"do")+" "+m[0]+'"></div>'+
      '<p class="mission"><span><strong>'+m[0]+" diz:</strong> "+missao+"</span></p>"+
      '<p class="clue-divider"><span>'+(plural?"Conseguiram? Leiam a pista:":"Conseguiu? Leia a pista:")+"</span></p>"+
      '<div class="place-row">'+lugarSvg(i)+"</div>"+
      '<p class="rhyme">'+pista+"</p></article>";
  });
  /* Dois cartões coringa iguais fecham a última folha de cartões,
     sem espaço em branco: missões inventadas pela família, para
     entrar em qualquer lugar da caça ao tesouro */
  const coringa='<article class="clue coringa" style="--char-bg:var(--ravi-bg);--char-text:var(--ravi-text)">'+
    '<div class="clue-head"><span class="clue-num" aria-hidden="true">★</span>'+
    '<div class="clue-head-text"><span class="clue-pill">Missão Férias</span>'+
    '<p class="clue-title">Cartão coringa</p></div>'+
    '<img class="face" src="assets/img-07.webp" alt="Rosto do Ravi"></div>'+
    '<p class="mission"><span>Inventem juntos uma missão própria. Escrevam ou desenhem aqui:</span></p>'+
    '<div class="blank-lines" aria-hidden="true"><i></i><i></i><i></i></div>'+
    '<p class="clue-foot">Pode entrar em qualquer lugar da caça ao tesouro</p></article>';
  const cartoesFolhasArr=[0,4,8].map(inicio=>{
    const grupo=cartoes.slice(inicio,inicio+4);
    if(inicio===8) grupo.push(coringa,coringa);
    return {rotulo:inicio===8?"Cartões de pistas e missões 9 e 10 e dois cartões coringa"
                             :"Cartões de pistas e missões "+(inicio+1)+" a "+(inicio+4),
      html:'<article class="sheet cards-sheet"><div class="cards">'+
        grupo.join("")+'</div><p class="sheet-foot">Uma criação do Studio Magioh</p></article>'};
  });

  /* O material gerado é um conjunto de folhas A4 para impressão, nesta
     ordem: folha da mãe, história, carta da missão, cartões 4 por
     folha e um certificado para cada criança. */
  const folhas=[
  {rotulo:"Para você, antes de começar",html:
  '<article class="sheet instrucoes">'+
    '<div class="mae-head">'+
      '<img src="assets/img-07.webp" alt="">'+
      "<div>"+
        '<p class="mae-eyebrow">Caça ao Tesouro Lumilu · Missão Férias · Só para você</p>'+
        "<h2>Comece por aqui!</h2>"+
        '<p class="mae-sub">Esta folha é só sua. Não mostre para '+N+"!</p>"+
      "</div>"+
    "</div>"+
    "<ol>"+
      "<li><strong>Imprima</strong> as folhas 1 a 3, os cartões (folhas 4 a 6) e o(s) certificado(s).</li>"+
      "<li><strong>Recorte</strong> os 10 cartões e os 2 cartões coringa, a carta da missão, o certificado e a medalha seguindo a linha tracejada.</li>"+
      "<li><strong>Esconda</strong> o tesouro e os cartões de 2 a 10 nos lugares da tabela. Leva cerca de 10 minutos, sem "+(plural?"as crianças verem":"a criança ver")+".</li>"+
      "<li><strong>Leia a história</strong> em voz alta e entregue a carta da missão. "+N+(plural?" escaneiam o código e ouvem":" escaneia o código e ouve")+" a mensagem secreta do Ravi.</li>"+
      "<li><strong>Entregue o primeiro cartão.</strong> Primeiro a missão, depois a pista. Brinquem e procurem juntos!</li>"+
    "</ol>"+
    "<table><tr><th>Cartão</th><th>Esconder em</th></tr>"+linhas+"</table>"+
    '<div class="dicas"><h3>Dicas rápidas</h3><ul>'+
      "<li>O tesouro pode ser simples: um presente, um doce, um vale sorvete ou um vale dia do pijama. Não precisa comprar nada.</li>"+
      "<li>Se algum lugar não existir na sua casa, esconda o cartão no lugar mais parecido e dê uma dica extra. Para o tesouro, uma cômoda com as roupas funciona como o guarda-roupa.</li>"+
      "<li>"+(plural?"Travaram":"Travou")+" numa pista? “Quente ou frio?” funciona sempre. O importante não é acertar rápido, é aproveitar a aventura juntos.</li>"+
      "<li>Os 2 cartões coringa são um bônus: inventem missões próprias e encaixem onde quiserem, ou guardem para repetir a brincadeira.</li>"+
      "<li>"+(plural?"No final, entregue um certificado para cada criança, para ninguém ficar sem o seu.":"No final, entregue o certificado para fechar a aventura com comemoração.")+"</li>"+
    "</ul></div>"+
    '<p class="mae-foot">Uma criação do Studio Magioh</p>'+
  "</article>"},

  {rotulo:"História para ler em voz alta",html:
  '<article class="sheet historia">'+
    '<p class="hist-eyebrow">História para ler em voz alta</p>'+
    "<h2>O bilhete que o vento trouxe</h2>"+
    '<div class="hist-strip" aria-hidden="true"></div>'+
    "<p>Era mais um dia de férias e a casa estava quieta. "+N+(plural?" olhavam":" olhava")+" pela janela, pensando no que fazer, quando um vento entrou pela fresta e deixou um papel no chão.</p>"+
    "<p>No papel, quatro rostos conhecidos sorriam: o Ravi, a raposa curiosa, de lupa na mão; a Lola, a coelha que guarda pequenas maravilhas; o Bento, o urso inventor, com uma ideia na cabeça; e o Téo, o tigre brincalhão, já pulando de alegria.</p>"+
    '<figure class="bilhete"><img src="assets/img-18.jpg" alt="Ravi, Lola, Bento e Téo segurando a carta da missão">'+
    '<p class="bilhete-text" style="font-size:'+(nome.length<=18?"2.34":nome.length<=30?"2.05":"1.85")+'cqw">“A gente escondeu um tesouro '+(plural?"na casa de vocês":"na sua casa")+", "+N+"!”, dizia o bilhete. “Mas tesouro de verdade não se entrega de mão beijada. Ele se conquista, pista por pista, missão por missão. "+(plural?"Vocês topam ser ":"Você topa ser ")+nosso+" "+T+" "+oficial+" das férias?”</p></figure>"+
    '<p class="hist-comeco">E foi assim que a grande missão<br>começou num dia comum de férias.</p>'+
    '<div class="hist-next"><h3>Por onde começar</h3>'+
    '<ol class="hist-steps">'+
      '<li class="ravi"><span class="hist-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><path d="M7 7h.01M17 7h.01M7 17h.01"/><path d="M13.5 13.5h3v3h-3zM20.5 13.5v.01M13.5 20.5v.01M17.5 17.5h3v3h-3z"/></svg></span><h4>Mensagem secreta</h4><p>Escaneie o QR code da carta da missão.</p></li>'+
      '<li class="lola"><span class="hist-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/></svg></span><h4>Primeiro cartão</h4><p>Primeiro a missão, depois a pista.</p></li>'+
      '<li class="bento"><span class="hist-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg></span><h4>Pista por pista</h4><p>Os outros nove escondidos pela casa, até o tesouro.</p></li>'+
    "</ol></div>"+
    '<p class="sheet-foot">Uma criação do Studio Magioh</p>'+
  "</article>"},

  {rotulo:"Carta da missão",extra:'',html:
  '<article class="sheet base carta-base">'+
    '<img class="base-art" src="assets/img-19.webp" alt="">'+
    '<div class="base-text">'+
      '<p class="base-eyebrow">Caça ao Tesouro Lumilu · Missão Férias</p>'+
      '<p class="base-title">Missão oficial das férias</p>'+
      '<p class="base-para">Para: '+N+", "+T+" "+oficial+"</p>"+
      '<p class="base-body">Atenção, '+N+"! Um tesouro foi escondido "+(plural?"na casa de vocês":"na sua casa")+". Para encontrá-lo, "+(plural?"sigam":"siga")+" as 10 pistas e "+(plural?"cumpram":"cumpra")+" as 10 missões "+(plural?"dos amigos de vocês":"dos seus amigos")+": Ravi, Lola, Bento e Téo.</p>"+
      '<p class="base-body">Antes de começar, '+(plural?"escaneiem":"escaneie")+" o código com a ajuda de um adulto. Tem uma mensagem secreta esperando por "+(plural?"vocês":"você")+".</p>"+
    "</div>"+
    '<div class="qr-wrap"><div class="qr-slot" id="qr-code" aria-label="QR code da mensagem secreta"></div>'+
    '<p class="qr-caption"><strong>Mensagem especial</strong><br>aponte a câmera</p></div>'+
    '<p class="base-note">Recorte a carta seguindo a linha tracejada.</p>'+
  "</article>"}
  ].concat(cartoesFolhasArr,certificadosArr);

  document.getElementById("preview").innerHTML=
    '<div class="preview-head no-print"><h2>Material gerado</h2>'+
    "<p>"+folhas.length+" folhas A4 para imprimir, nesta ordem.</p></div>"+
    folhas.map((f,i)=>
      '<p class="sheet-label no-print">Folha '+(i+1)+" de "+folhas.length+" · "+f.rotulo+"</p>"+
      f.html+(f.extra||"")).join("")+
    '<div class="preview-foot no-print"><button class="ghost" type="button" id="g-download-bottom">Baixar arquivo</button></div>';

  /* O QR abre a página da mensagem secreta do próprio site, já com o
     nome e a versão do áudio. A URL é montada a partir do endereço
     atual do gerador, então funciona em qualquer domínio. */
  const qrTexto=new URL("mensagem.html?nome="+encodeURIComponent(nome)+
    "&versao="+encodeURIComponent(tratamento),window.location.href).href;
  const qrEl=document.getElementById("qr-code");
  if(window.QRCode){new QRCode(qrEl,{text:qrTexto,width:300,height:300,correctLevel:QRCode.CorrectLevel.M});}
  else{qrEl.textContent=qrTexto;}
  document.querySelectorAll(".qr-final").forEach(el=>{
    const texto=new URL("mensagem-final.html?nome="+
      encodeURIComponent(el.dataset.nome)+"&versao="+
      encodeURIComponent(el.dataset.tratamento),window.location.href).href;
    if(window.QRCode){new QRCode(el,{text:texto,width:300,height:300,correctLevel:QRCode.CorrectLevel.M});}
    else{el.textContent=texto;}
  });
  document.getElementById("g-download-bottom").addEventListener("click",()=>{
    document.getElementById("g-download").click();
  });

  const preview=document.getElementById("preview");
  preview.style.display="block";
  document.getElementById("g-download").style.display="inline-block";
  preview.scrollIntoView({behavior:"smooth"});
});

/* Baixar arquivo imprimível (HTML autônomo com a prévia gerada) */
document.getElementById("g-download").addEventListener("click",async()=>{
  const preview=document.getElementById("preview");
  const clone=preview.cloneNode(true);
  clone.querySelectorAll(".preview-head,.sheet-label,.qr-test,.preview-foot").forEach(el=>el.remove());
  /* QR: fica só a imagem gerada, sem o canvas duplicado */
  clone.querySelectorAll(".qr-slot canvas").forEach(c=>c.remove());
  /* As artes e carinhas vão embutidas, para o arquivo abrir sozinho */
  const cache={};
  for(const img of clone.querySelectorAll("img")){
    const src=img.getAttribute("src")||"";
    if(!src||src.startsWith("data:")) continue;
    if(!(src in cache)){
      try{
        const blob=await (await fetch(src)).blob();
        cache[src]=await new Promise(res=>{const r=new FileReader();
          r.onload=()=>res(r.result); r.onerror=()=>res(src); r.readAsDataURL(blob);});
      }catch(e){cache[src]=src;}
    }
    img.setAttribute("src",cache[src]);
  }
  const css=":root{--bg:#F8F7F5;--card:#FEFEFE;--border:#E4E0DC;--ink:#383234;--muted:#655E60;--btn:#466653;"+
    "--ravi:#FC821A;--ravi-mid:#F9DFA1;--ravi-bg:#FCF1DF;--ravi-border:#EFE0C6;--ravi-icon:#93651D;--ravi-text:#805022;--ravi-strong:#E06F0E;--lola:#F4628F;--lola-mid:#F7BFCB;--lola-bg:#FCEBF0;--lola-icon:#A34C73;--lola-text:#8B365B;--bento:#689C31;--bento-mid:#C3DA9E;--bento-bg:#EDF3E3;--bento-icon:#52783C;--bento-text:#44652F;--teo:#0179DE;--teo-mid:#9BD1EF;--teo-bg:#E8F4FB;--teo-text:#285C82;--strip:linear-gradient(90deg,var(--ravi) 0 25%,var(--lola) 25% 50%,var(--bento) 50% 75%,var(--teo) 75% 100%)}"+
    "*{margin:0;padding:0;box-sizing:border-box}body{background:var(--bg);max-width:680px;margin:0 auto;font-family:Poppins,Arial,sans-serif;font-size:16px;color:var(--ink);line-height:1.65}"+
    "h2,h3{font-family:Outfit,Poppins,Arial,sans-serif;font-weight:600;letter-spacing:-.025em}"+
    ".sheet{background:#fff;border:1px solid var(--border);border-radius:2px;box-shadow:0 12px 32px rgba(56,50,52,.10);width:100%;max-width:680px;aspect-ratio:210/297;margin:32px auto;padding:8%;position:relative;overflow:hidden;container-type:inline-size;display:flex;flex-direction:column;-webkit-print-color-adjust:exact;print-color-adjust:exact}"+
    ".sheet h2{font-size:4.8cqw;line-height:1.22;margin-bottom:2.6cqw}"+
    ".sheet p{font-size:2.55cqw;line-height:1.58;margin-bottom:2.1cqw}.sheet p:last-child{margin-bottom:0}"+
    ".sheet table{width:100%;border-collapse:collapse;margin:2.6cqw 0;font-size:2.25cqw;line-height:1.45}"+
    ".sheet th,.sheet td{border:1px solid var(--border);padding:1.05cqw 1.8cqw;text-align:left}.sheet th{background:var(--bg)}"+
    ".sheet tr.tesouro td{background:var(--ravi-bg);font-weight:600}"+
    ".sheet.instrucoes{padding:7% 8% 5.5%}"+
    ".sheet.instrucoes .mae-head{display:flex;align-items:center;gap:3.5cqw;background:var(--ravi-bg);border-radius:3.5cqw;padding:2.8cqw 4cqw;margin-bottom:3cqw}"+
    ".sheet.instrucoes .mae-head img{height:10.5cqw;width:auto;flex:none}"+
    ".sheet.instrucoes .mae-eyebrow{font-size:1.55cqw;font-weight:600;letter-spacing:.06em;white-space:nowrap;text-transform:uppercase;line-height:1.5;color:var(--ravi-icon);margin-bottom:.6cqw}"+
    ".sheet.instrucoes h2{font-size:4.4cqw;margin-bottom:.8cqw}"+
    ".sheet.instrucoes .mae-sub{font-size:2.1cqw;font-weight:600;line-height:1.45;color:var(--ravi-strong);margin-bottom:0}"+
    ".sheet.instrucoes ol{margin:0 0 2.6cqw;padding-left:4.4cqw}"+
    ".sheet.instrucoes ol li{font-size:1.98cqw;line-height:1.48;margin-bottom:1.2cqw}"+
    ".sheet.instrucoes ol li::marker{font-weight:600;color:var(--ink)}"+
    ".sheet.instrucoes table{margin:0 0 2.6cqw;font-size:1.92cqw}"+
    ".sheet.instrucoes th{background:var(--ink);color:#fff;border-color:var(--ink);padding:1cqw 1.6cqw}"+
    ".sheet.instrucoes td{border:none;border-bottom:1px solid var(--border);padding:.68cqw 1.6cqw}"+
    ".sheet.instrucoes td:first-child{font-weight:600;width:22%}"+
    ".sheet.instrucoes tr.tesouro td{background:var(--ravi-mid);border-bottom:none}"+
    ".sheet.instrucoes .dicas{background:var(--bento-bg);border-radius:3.5cqw;padding:2.6cqw 4cqw}"+
    ".sheet.instrucoes .dicas h3{font-size:2.4cqw;line-height:1.35;margin-bottom:1.1cqw}"+
    ".sheet.instrucoes .dicas ul{margin:0;padding-left:3.6cqw}"+
    ".sheet.instrucoes .dicas li{font-size:1.92cqw;line-height:1.48;margin-bottom:.8cqw}"+
    ".sheet.instrucoes .dicas li:last-child{margin-bottom:0}"+
    ".sheet.instrucoes .mae-foot{margin-top:auto;padding-top:2.6cqw;text-align:center;font-size:1.8cqw;line-height:1.5;color:var(--muted)}"+
    ".sheet.historia{padding:6.5% 11% 5%}"+
    ".sheet.historia .hist-eyebrow{font-size:1.55cqw;font-weight:500;letter-spacing:.1em;text-transform:uppercase;line-height:1.5;color:var(--ravi-icon);text-align:center;margin-bottom:1.4cqw}"+
    ".sheet.historia h2{font-size:4.3cqw;text-align:center;margin-bottom:2.2cqw}"+
    ".sheet.historia .hist-strip{width:18cqw;height:.7cqw;border-radius:999px;background:var(--strip);margin:0 auto 3.4cqw}"+
    ".sheet.historia p{font-size:2.5cqw;line-height:1.64;color:var(--muted);margin-bottom:2.6cqw}"+
    ".sheet.historia .bilhete{position:relative;width:92%;align-self:center;margin:.8cqw auto 3.4cqw}"+
    ".sheet.historia .bilhete img{width:100%;display:block}"+
    ".sheet.historia .bilhete-text{position:absolute;left:11%;right:11%;top:54.5%;bottom:10%;display:grid;align-content:center;text-align:center;font-size:2.34cqw;line-height:1.55;font-weight:500;color:var(--ink);margin:0}"+
    ".sheet.historia p.hist-comeco{font-family:Outfit,Poppins,Arial,sans-serif;font-weight:600;font-size:3.45cqw;line-height:1.3;letter-spacing:-.015em;color:var(--ravi-strong);text-align:center;margin:0 0 4cqw}"+
    ".sheet.historia .hist-next h3{font-size:2.45cqw;line-height:1.4;text-align:center;margin-bottom:2.2cqw}"+
    ".sheet.historia .hist-steps{list-style:none;display:grid;grid-template-columns:repeat(3,1fr);gap:2cqw}"+
    ".sheet.historia .hist-steps li{display:grid;grid-template-columns:5cqw minmax(0,1fr);column-gap:1.6cqw;row-gap:1.3cqw;align-content:start;text-align:left;background:#fff;border:1px solid var(--border);border-radius:2.6cqw;padding:2.4cqw 2.2cqw}"+
    ".sheet.historia .hist-icon{width:5cqw;height:5cqw;border-radius:1.4cqw;display:flex;align-items:center;justify-content:center}"+
    ".sheet.historia .hist-icon svg{width:2.6cqw;height:2.6cqw;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}"+
    ".sheet.historia .hist-steps li.ravi .hist-icon{background:var(--ravi-bg);color:var(--ravi-icon)}"+
    ".sheet.historia .hist-steps li.lola .hist-icon{background:var(--lola-bg);color:var(--lola-icon)}"+
    ".sheet.historia .hist-steps li.bento .hist-icon{background:var(--bento-bg);color:var(--bento-icon)}"+
    ".sheet.historia .hist-steps h4{align-self:center;font-size:2.2cqw;line-height:1.3;margin:0}"+
    ".sheet.historia .hist-steps p{grid-column:1/-1;font-size:2cqw;line-height:1.55;color:var(--muted);margin:0}"+
    ".sheet p.sheet-foot{text-align:center;font-size:1.8cqw;line-height:1.5;color:var(--muted);margin:0}"+
    ".sheet.historia p.sheet-foot{margin-top:auto;padding-top:2.6cqw}"+
    ".sheet.cards-sheet p.sheet-foot{flex:none;padding-top:1.6cqw}"+
    ".sheet.base{padding:0}"+
    ".sheet.base .base-art{position:absolute;inset:0;width:100%;height:100%;display:block}"+
    ".sheet.base .base-text{position:absolute;left:21%;right:21%;top:13.8%;text-align:center}"+
    ".sheet.base .base-eyebrow{font-size:1.55cqw;font-weight:500;letter-spacing:.1em;text-transform:uppercase;line-height:1.5;color:#93651D;margin-bottom:2.2cqw}"+
    ".sheet.base .base-title{font-family:Outfit,Poppins,Arial,sans-serif;font-weight:600;font-size:3.9cqw;line-height:1.25;letter-spacing:-.02em;margin-bottom:2.2cqw}"+
    ".sheet.base .base-para{font-weight:500;font-size:2.35cqw;line-height:1.45;color:var(--ravi-text);margin-bottom:3cqw}"+
    ".sheet.base .base-body{font-size:2.15cqw;line-height:1.72;color:var(--muted);margin-bottom:2.4cqw}"+
    ".sheet.base .base-name{font-family:Outfit,Poppins,Arial,sans-serif;font-weight:600;line-height:1.15;letter-spacing:-.02em;color:#E06F0E;margin-bottom:2cqw}"+
    ".sheet.base .base-sign{font-size:2.5cqw;line-height:1.45;color:var(--muted);margin-bottom:0}"+
    ".sheet.base .qr-wrap{position:absolute;width:21%;text-align:center}"+
    ".sheet.base .qr-slot{width:100%;aspect-ratio:1}"+
    ".sheet.base .qr-slot img{width:100%;height:100%;display:block}"+
    ".sheet.base .qr-caption{font-size:1.85cqw;line-height:1.5;color:var(--muted);margin-top:1.4cqw}"+
    ".sheet.base .qr-caption strong{color:var(--ink);font-weight:600}"+
    ".carta-base .qr-wrap{left:54.8%;top:53.4%}"+
    ".carta-base .base-note{position:absolute;left:15%;right:15%;top:89%;text-align:center;font-size:1.9cqw;line-height:1.55;color:var(--muted)}"+
    ".sheet.base.cert-base .base-text{left:18%;right:18%;top:12.9%}"+
    ".sheet.base.cert-base .base-title{font-size:3.6cqw;line-height:1.22;margin-bottom:2.7cqw}"+
    ".sheet.base.cert-base .base-body{line-height:1.62;margin-bottom:0}"+
    ".sheet.base.cert-base .base-certificamos{line-height:1.5;margin-bottom:1.8cqw}"+
    ".sheet.base.cert-base .base-name{margin-bottom:2.6cqw}"+
    ".cert-base .qr-wrap{left:26.2%;top:39.9%}"+
    ".cert-base .base-medal-note{position:absolute;left:50%;right:10%;top:80%;text-align:center;font-size:2cqw;line-height:1.6;color:var(--muted)}"+
    ".cert-base p.sheet-foot{position:absolute;left:0;right:0;bottom:2.6%}"+
    ".sheet.cards-sheet{padding:1.5% 1.5% 1.8%}"+
    ".sheet.cards-sheet .cards{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:0;flex:1;min-height:0}"+
    ".sheet.cards-sheet .clue{border:none;border-radius:0;padding:3.4cqw 3.8cqw 3cqw;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;background:#fff}"+
    ".sheet.cards-sheet .clue:nth-child(odd){border-right:2px dashed rgba(56,50,52,.38)}"+
    ".sheet.cards-sheet .clue:nth-child(-n+2){border-bottom:2px dashed rgba(56,50,52,.38)}"+
    ".clue-head{display:flex;align-items:flex-start;gap:2cqw;min-height:10.9cqw}"+
    ".clue-num{flex:none;width:5.6cqw;height:5.6cqw;border-radius:50%;background:var(--char-text);color:#fff;font-family:Outfit,Poppins,Arial,sans-serif;font-weight:600;font-size:3cqw;display:flex;align-items:center;justify-content:center}"+
    ".clue-head-text{flex:1;min-width:0;padding-top:.3cqw}"+
    ".clue-pill{display:inline-block;background:var(--char-text);color:#fff;font-size:1.65cqw;font-weight:600;letter-spacing:.05em;white-space:nowrap;text-transform:uppercase;line-height:1.5;padding:.35cqw 1.6cqw;border-radius:999px;margin-bottom:.9cqw}"+
    ".clue-title{font-family:Outfit,Poppins,Arial,sans-serif;font-weight:600;font-size:2.65cqw;line-height:1.28;letter-spacing:-.015em;margin:0}"+
    ".sheet.cards-sheet .clue .face{flex:none;height:7.4cqw;width:auto;max-width:24%;object-fit:contain}"+
    ".sheet.cards-sheet .clue .mission{background:var(--char-bg);border-radius:2.4cqw;padding:2.2cqw 2.8cqw;font-size:2.05cqw;line-height:1.55;font-weight:500;margin:0;min-height:14cqw;display:grid;align-content:center}"+
    ".clue-divider{position:relative;text-align:center;margin:0}"+
    ".clue-divider::before{content:'';position:absolute;left:0;right:0;top:50%;border-top:2px dashed rgba(56,50,52,.30)}"+
    ".clue-divider span{position:relative;background:#fff;padding:0 1.8cqw;font-size:1.9cqw;font-weight:600;line-height:1.45;color:var(--muted)}"+
    ".place-row{display:flex;align-items:center;justify-content:center;gap:3cqw;flex:none}"+
    ".place-icon{height:8.2cqw;width:auto;color:var(--char-text);fill:var(--char-mid,var(--char-bg));fill-opacity:.55}"+
    ".sheet.cards-sheet .clue .rhyme{font-size:2.25cqw;line-height:1.5;font-weight:600;text-align:center;margin:0 auto;max-width:94%;width:100%;min-height:13.5cqw;display:grid;align-content:center}"+
    ".clue-foot{margin:0;text-align:center;font-size:1.8cqw;line-height:1.45;color:var(--muted)}"+
    ".sheet.cards-sheet .clue.coringa{justify-content:flex-start}"+
    ".sheet.cards-sheet .clue.coringa .clue-head{margin-bottom:2.2cqw}"+
    ".sheet.cards-sheet .clue.coringa .mission{margin-bottom:1.2cqw}"+
    ".sheet.cards-sheet .clue.coringa .clue-foot{margin-top:2.2cqw}"+
    ".clue.coringa .blank-lines{flex:1;min-height:0;margin:0;display:grid;align-content:space-evenly}"+
    ".clue.coringa .blank-lines i{display:block;border-bottom:2px dashed rgba(56,50,52,.30)}"+
    ".faces-row{display:flex;justify-content:center;align-items:flex-end;gap:5cqw}"+
    ".faces-row figure{text-align:center}.faces-row img{height:12.5cqw;width:auto;display:block;margin:0 auto 1cqw}"+
    ".faces-row figcaption{font-weight:600;font-size:2.4cqw;line-height:1.4;text-align:center}"+
    "@page{size:A4 portrait;margin:0}"+
    "@media print{body{background:#fff;max-width:none}.sheet{width:210mm;height:297mm;max-width:none;aspect-ratio:auto;border:none;border-radius:0;box-shadow:none;margin:0;page-break-after:always;break-after:page;page-break-inside:avoid}.sheet:last-of-type{page-break-after:auto;break-after:auto}}";
  const html="<!DOCTYPE html><html lang='pt-BR'><head><meta charset='UTF-8'>"+
    "<title>Caça ao Tesouro Lumilu: "+esc(lastNome)+"</title>"+
    "<link href='https://fonts.googleapis.com/css2?family=Outfit:wght@600&family=Poppins:wght@400;500;600&display=swap' rel='stylesheet'>"+
    "<style>"+css+"</style></head><body>"+clone.innerHTML+"</body></html>";
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([html],{type:"text/html"}));
  a.download="caca-ao-tesouro-lumilu.html";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
});