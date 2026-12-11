// Teclas para o professor:
//   1/2/3 ou A/B/C  -> escolher resposta
//   Enter, Espaço ou →  -> próxima pergunta
//   ←  -> pergunta anterior
//   F  -> tela cheia

const LETRAS = ["A", "B", "C"];
const $ = (id) => document.getElementById(id);

let atual = 0;
let acertos = 0;
let respostas = []; // índice escolhido em cada pergunta (ou undefined)

function mostrarTela(id) {
  document.querySelectorAll(".tela").forEach((t) => t.classList.remove("ativa"));
  $(id).classList.add("ativa");
}

function comecar() {
  atual = 0;
  acertos = 0;
  respostas = [];
  mostrarTela("tela-pergunta");
  mostrarPergunta();
}

function mostrarPergunta() {
  const p = PERGUNTAS[atual];
  const tema = TEMAS[p.tema];
  document.body.style.setProperty("--tema", tema.cor);

  $("tema").textContent = tema.nome;
  $("contador").textContent = `Pergunta ${atual + 1} de ${PERGUNTAS.length}`;
  $("placar").textContent = `⭐ ${acertos}`;
  $("barra-progresso").style.width = `${(atual / PERGUNTAS.length) * 100}%`;
  $("pergunta").textContent = p.pergunta;

  const midia = $("midia");
  midia.innerHTML = "";
  if (p.imagem) {
    const img = document.createElement("img");
    img.src = p.imagem;
    img.alt = "";
    midia.appendChild(img);
  } else if (p.emoji) {
    const span = document.createElement("span");
    span.className = "emoji-pergunta";
    span.textContent = p.emoji;
    midia.appendChild(span);
  }

  const opcoes = $("opcoes");
  opcoes.innerHTML = "";
  p.opcoes.forEach((op, i) => {
    const b = document.createElement("button");
    b.className = "opcao";
    if (!op.emoji && !op.imagem) b.classList.add("so-texto");
    b.innerHTML = `<span class="letra">${LETRAS[i]}</span>`;
    if (op.imagem) {
      const img = document.createElement("img");
      img.src = op.imagem;
      img.alt = op.texto;
      b.appendChild(img);
    } else if (op.emoji) {
      const e = document.createElement("span");
      e.className = "emoji";
      e.textContent = op.emoji;
      b.appendChild(e);
    }
    const t = document.createElement("span");
    t.className = "texto";
    t.textContent = op.texto;
    b.appendChild(t);
    b.addEventListener("click", () => responder(i));
    opcoes.appendChild(b);
  });

  $("feedback").classList.add("escondido");
  $("btn-proxima").classList.add("escondido");
  $("btn-voltar").style.visibility = atual === 0 ? "hidden" : "visible";

  // Se a pergunta já foi respondida (voltou), mostra o resultado de novo.
  if (respostas[atual] !== undefined) revelar(respostas[atual], false);
}

function responder(i) {
  if (respostas[atual] !== undefined) return;
  respostas[atual] = i;
  const certo = i === PERGUNTAS[atual].certa;
  if (certo) {
    acertos++;
    somAcerto();
    confete();
  } else {
    somErro();
  }
  revelar(i, true);
}

function revelar(i, animar) {
  const p = PERGUNTAS[atual];
  const certo = i === p.certa;
  const botoes = $("opcoes").children;
  [...botoes].forEach((b, j) => {
    b.disabled = true;
    if (j === p.certa) b.classList.add("certa");
    else if (j === i) b.classList.add("errada");
    else b.classList.add("apagada");
    if (!animar) b.style.animation = "none";
  });

  const titulo = $("feedback-titulo");
  titulo.textContent = certo ? "🎉 Muito bem!" : "Quase! A resposta certa é a " + LETRAS[p.certa] + ".";
  titulo.className = "feedback-titulo " + (certo ? "bom" : "ruim");
  $("feedback-texto").textContent = p.explica;
  $("feedback").classList.remove("escondido");
  $("placar").textContent = `⭐ ${acertos}`;

  const proxima = $("btn-proxima");
  proxima.textContent = atual === PERGUNTAS.length - 1 ? "Ver resultado 🏆" : "Próxima ▶";
  proxima.classList.remove("escondido");
}

function proxima() {
  if (respostas[atual] === undefined) return;
  if (atual < PERGUNTAS.length - 1) {
    atual++;
    mostrarPergunta();
  } else {
    final();
  }
}

function voltar() {
  if (atual > 0) {
    atual--;
    mostrarPergunta();
  }
}

function final() {
  mostrarTela("tela-final");
  const total = PERGUNTAS.length;
  $("resultado").textContent = `A turma acertou ${acertos} de ${total} perguntas!`;
  const n = Math.max(1, Math.round((acertos / total) * 5));
  $("estrelas").textContent = "⭐".repeat(n) + "☆".repeat(5 - n);
  confete(60);
  somFinal();
}

// ---------- Efeitos ----------
function confete(qtd = 30) {
  const area = $("confete");
  const itens = ["🪙", "💰", "⭐", "🎉", "💵", "✨"];
  for (let k = 0; k < qtd; k++) {
    const s = document.createElement("span");
    s.className = "pedaco";
    s.textContent = itens[Math.floor(Math.random() * itens.length)];
    s.style.left = Math.random() * 100 + "vw";
    s.style.animationDuration = 1.8 + Math.random() * 1.8 + "s";
    s.style.animationDelay = Math.random() * 0.6 + "s";
    area.appendChild(s);
    setTimeout(() => s.remove(), 4500);
  }
}

let audio;
function tocar(notas, tipo = "triangle") {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    let t = audio.currentTime;
    notas.forEach(([freq, dur]) => {
      const o = audio.createOscillator();
      const g = audio.createGain();
      o.type = tipo;
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.25, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g).connect(audio.destination);
      o.start(t);
      o.stop(t + dur);
      t += dur * 0.8;
    });
  } catch (e) { /* sem som, tudo bem */ }
}
const somAcerto = () => tocar([[523, 0.15], [659, 0.15], [784, 0.3]]);
const somErro = () => tocar([[300, 0.25], [220, 0.4]], "sawtooth");
const somFinal = () => tocar([[523, 0.15], [659, 0.15], [784, 0.15], [1047, 0.5]]);

function telaCheia() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
  else document.exitFullscreen?.();
}

// ---------- Botões e teclado ----------
$("btn-comecar").addEventListener("click", comecar);
$("btn-recomecar").addEventListener("click", comecar);
$("btn-proxima").addEventListener("click", proxima);
$("btn-voltar").addEventListener("click", voltar);
$("btn-tela-cheia").addEventListener("click", telaCheia);

document.addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  if (k === "f") return telaCheia();
  const naPergunta = $("tela-pergunta").classList.contains("ativa");
  if (!naPergunta) {
    if (k === "enter" || k === " ") { e.preventDefault(); comecar(); }
    return;
  }
  const idx = { "1": 0, "2": 1, "3": 2, a: 0, b: 1, c: 2 }[k];
  if (idx !== undefined) return responder(idx);
  if (k === "enter" || k === " " || k === "arrowright") { e.preventDefault(); proxima(); }
  if (k === "arrowleft") voltar();
});
