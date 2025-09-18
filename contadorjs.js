const botao = document.getElementById("botao");
const botaoZerar = document.getElementById("zerar");
const contador = document.getElementById("contador");

let numeroCliques = 0;

// Cores diferentes pra mudar a cada clique
const cores = ["blue", "green", "purple", "orange", "pink"];

function aumentarContador() {
  numeroCliques++;
  contador.textContent = numeroCliques;

  // Mudar cor aleatória
  const corAleatoria = cores[Math.floor(Math.random() * cores.length)];
  contador.style.color = corAleatoria;
}

function zerarContador() {
  numeroCliques = 0;
  contador.textContent = numeroCliques;

  // Adiciona a animação
  contador.classList.add("animacao");

  // Remove a animação depois de 300ms
  setTimeout(() => {
    contador.classList.remove("animacao");
    contador.style.color = "black"; // volta a cor padrão
  }, 300);
}

botao.addEventListener("click", aumentarContador);
botaoZerar.addEventListener("click", zerarContador);
