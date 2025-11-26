const frases = [
    "Acredite no seu potencial! 🚀",
    "Você é mais forte do que imagina! 💪",
    "Cada passo te aproxima do seu objetivo! ",
    "Persistência transforma sonhos em realidade! ",
    "Não é o mais forte que sobrevive, nem o mais inteligente, mas o que melhor se adapta às mudanças.",
    "Não busque desculpas, busque maneiras",
    
  ];
  
  function buscarFrase() {
    return new Promise(resolve => {
      setTimeout(() => {
        const frase = frases[Math.floor(Math.random() * frases.length)];
        resolve(frase);
      }, 2000); // simula tempo de resposta
    });
  }
  
  const mensagem = document.getElementById('mensagem');
  const botao = document.getElementById('btnGerar');
  
  async function gerarFrase() {
    mensagem.textContent = "⏳ Buscando frase...";
    botao.disabled = true;
  
    const resultado = await buscarFrase();
  
    mensagem.textContent = resultado;
    botao.disabled = false;
  }
  
  botao.addEventListener('click', gerarFrase);
  