// Perguntas do quiz. Para editar: troque os textos abaixo.
// "certa" é a posição da resposta certa: 0 = primeira, 1 = segunda, 2 = terceira.
// "imagem" (opcional) mostra uma foto grande junto da pergunta.
// Uma opção pode ter "imagem" no lugar do emoji.

const TEMAS = {
  origem: { nome: "A origem do dinheiro", cor: "#ff7a00" },
  dia:    { nome: "Dinheiro no dia a dia", cor: "#1e88e5" },
  economizar: { nome: "Economizar", cor: "#43a047" },
  educacao: { nome: "Educação financeira", cor: "#8e24aa" },
};

const PERGUNTAS = [
  // ---------- A origem do dinheiro ----------
  {
    tema: "origem",
    pergunta: "Antes do dinheiro existir, como as pessoas conseguiam as coisas?",
    emoji: "🐟 🔄 🌽",
    opcoes: [
      { emoji: "💳", texto: "Com cartão" },
      { emoji: "🔄", texto: "Trocando coisas" },
      { emoji: "📱", texto: "Pelo celular" },
    ],
    certa: 1,
    explica: "As pessoas trocavam coisas. Isso se chama ESCAMBO.",
  },
  {
    tema: "origem",
    pergunta: "Qual destas coisas já foi usada como dinheiro?",
    opcoes: [
      { emoji: "🧂", texto: "Sal" },
      { emoji: "🎮", texto: "Videogame" },
      { emoji: "📺", texto: "Televisão" },
    ],
    certa: 0,
    explica: "Sal, conchas, gado e metais já valeram como dinheiro!",
  },
  {
    tema: "origem",
    pergunta: "As primeiras moedas eram feitas de quê?",
    emoji: "🪙",
    opcoes: [
      { emoji: "🍫", texto: "Chocolate" },
      { emoji: "🧸", texto: "Plástico" },
      { emoji: "✨", texto: "Metal, como ouro e prata" },
    ],
    certa: 2,
    explica: "Há mais de 2.500 anos, pedaços de metal ganharam marcas e viraram moedas.",
  },
  {
    tema: "origem",
    pergunta: "Por que as moedas foram uma boa ideia?",
    opcoes: [
      { emoji: "🎒", texto: "Duram muito e são fáceis de carregar" },
      { emoji: "☀️", texto: "Derretem no sol" },
      { emoji: "🍬", texto: "Dá para comer" },
    ],
    certa: 0,
    explica: "Moedas duram muito, são fáceis de carregar e todos aceitam!",
  },
  {
    tema: "origem",
    pergunta: "Como se chama o dinheiro de papel?",
    imagem: "img/nota-20-reais.jpg",
    opcoes: [
      { emoji: "🐚", texto: "Concha" },
      { emoji: "💵", texto: "Cédula" },
      { emoji: "🪙", texto: "Moeda" },
    ],
    certa: 1,
    explica: "É a CÉDULA, também chamada de nota. Ela é mais leve que as moedas!",
  },

  // ---------- Dinheiro no dia a dia ----------
  {
    tema: "dia",
    pergunta: "Que moeda é esta?",
    imagem: "img/moeda-1-real.jpg",
    opcoes: [
      { emoji: "🔟", texto: "10 reais" },
      { emoji: "5️⃣", texto: "5 centavos" },
      { emoji: "1️⃣", texto: "1 real" },
    ],
    certa: 2,
    explica: "É a moeda de 1 real! Ela tem duas cores: prateada e dourada.",
  },
  {
    tema: "dia",
    pergunta: "Que nota é esta?",
    imagem: "img/nota-50-reais.jpg",
    opcoes: [
      { emoji: "", texto: "50 reais" },
      { emoji: "", texto: "5 reais" },
      { emoji: "", texto: "100 reais" },
    ],
    certa: 0,
    explica: "É a nota de 50 reais! No verso dela tem uma onça-pintada. 🐆",
  },
  {
    tema: "dia",
    pergunta: "Qual destas notas vale MAIS?",
    opcoes: [
      { imagem: "img/nota-10-reais.jpg", texto: "10 reais" },
      { imagem: "img/nota-100-reais.jpg", texto: "100 reais" },
      { imagem: "img/nota-2-reais.jpg", texto: "2 reais" },
    ],
    certa: 1,
    explica: "A nota de 100 reais vale mais. Ela é azul e tem uma garoupa (peixe) no verso.",
  },
  {
    tema: "dia",
    pergunta: "Quantos centavos fazem 1 real?",
    imagem: "img/moeda-1-real.jpg",
    opcoes: [
      { emoji: "", texto: "10 centavos" },
      { emoji: "", texto: "100 centavos" },
      { emoji: "", texto: "5 centavos" },
    ],
    certa: 1,
    explica: "100 centavos = 1 real. Duas moedas de 50 centavos também fazem 1 real!",
  },
  {
    tema: "dia",
    pergunta: "De onde vem o dinheiro que a família usa?",
    opcoes: [
      { emoji: "🌳", texto: "Nasce em árvore" },
      { emoji: "☁️", texto: "Cai do céu" },
      { emoji: "👩‍🔧", texto: "Do trabalho" },
    ],
    certa: 2,
    explica: "O dinheiro vem do trabalho das pessoas. Por isso devemos cuidar bem dele!",
  },

  // ---------- Economizar ----------
  {
    tema: "economizar",
    pergunta: "Onde podemos guardar moedas para economizar?",
    opcoes: [
      { emoji: "🐷", texto: "No cofrinho" },
      { emoji: "🗑️", texto: "No lixo" },
      { emoji: "👖", texto: "No bolso furado" },
    ],
    certa: 0,
    explica: "No cofrinho! Guardando um pouquinho de cada vez, o dinheiro vai juntando.",
  },
  {
    tema: "economizar",
    pergunta: "Qual atitude ajuda a economizar em casa?",
    opcoes: [
      { emoji: "🚿", texto: "Deixar a torneira aberta" },
      { emoji: "💡", texto: "Apagar a luz ao sair do quarto" },
      { emoji: "📺", texto: "Deixar a TV ligada sem ninguém" },
    ],
    certa: 1,
    explica: "Apagar a luz economiza energia, e a conta fica mais barata!",
  },
  {
    tema: "economizar",
    pergunta: "Você quer um brinquedo de 20 reais, mas só tem 5. O que fazer?",
    emoji: "🧸",
    opcoes: [
      { emoji: "😭", texto: "Chorar até ganhar" },
      { emoji: "🙅", texto: "Desistir para sempre" },
      { emoji: "🐷", texto: "Guardar um pouco toda semana" },
    ],
    certa: 2,
    explica: "Guardando um pouco toda semana, você junta o dinheiro e compra o brinquedo!",
  },

  // ---------- Educação financeira ----------
  {
    tema: "educacao",
    pergunta: "O que a família PRECISA comprar primeiro?",
    emoji: "🛒",
    opcoes: [
      { emoji: "🍚", texto: "Comida" },
      { emoji: "🍭", texto: "Muitos doces" },
      { emoji: "🎈", texto: "Balões de festa" },
    ],
    certa: 0,
    explica: "Primeiro o que precisamos (comida, roupa, remédio). Depois o que queremos.",
  },
  {
    tema: "educacao",
    pergunta: "Você ganhou 10 reais da vovó. Qual é a atitude mais esperta?",
    imagem: "img/nota-10-reais.jpg",
    opcoes: [
      { emoji: "💸", texto: "Gastar tudo na hora" },
      { emoji: "🐷", texto: "Guardar uma parte e usar outra" },
      { emoji: "🙈", texto: "Esquecer onde deixou" },
    ],
    certa: 1,
    explica: "Guardar uma parte e usar outra: assim você aproveita hoje e amanhã!",
  },
];
