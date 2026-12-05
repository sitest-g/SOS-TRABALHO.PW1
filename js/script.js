

const botoesFiltro = document.querySelectorAll(".botao-filtro");
const cartoes = document.querySelectorAll(".cartao-coluna");
const botaoTema = document.getElementById("botaoTema");
const pagina = document.documentElement;

function filtrarRelogios(filtro) {
  cartoes.forEach((cartao) => {
    const mostrar = filtro === "todos" || cartao.dataset.tipo === filtro;
    cartao.classList.toggle("oculto", !mostrar);
  });
}

function marcarBotaoAtivo(botaoClicado) {
  botoesFiltro.forEach((botao) => botao.classList.remove("ativo"));
  botaoClicado.classList.add("ativo");
}

function alternarTema() {
  const novoTema = pagina.dataset.tema === "escuro" ? "claro" : "escuro";
  pagina.dataset.tema = novoTema;
  botaoTema.textContent = novoTema === "escuro" ? "Tema claro" : "Tema escuro";
}

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    filtrarRelogios(botao.dataset.filtro);
    marcarBotaoAtivo(botao);
  });
});

botaoTema.addEventListener("click", alternarTema);
