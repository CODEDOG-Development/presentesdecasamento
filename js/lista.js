/* =========================================================
   lista.js — Monta os cartões na página inicial
   ---------------------------------------------------------
   Para cada presente do array PRESENTES (presentes.js),
   criamos um <a> que leva para pix.html?id=<id-do-presente>.
   Usamos <a> (e não <div> com clique) porque link de verdade
   funciona com teclado, botão do meio do mouse, leitor de tela
   e "abrir em nova aba" sem nenhum código extra.
   ========================================================= */

const lista = document.getElementById("lista");

PRESENTES.forEach((presente, indice) => {
  // 1) O cartão inteiro é o link
  const cartao = document.createElement("a");
  cartao.className = "cartao";
  // encodeURIComponent protege o link caso um id tenha caractere especial
  cartao.href = "pix.html?id=" + encodeURIComponent(presente.id);
  cartao.setAttribute(
    "aria-label",
    `${presente.titulo} — ${formatarPreco(presente.valor)}. Presentear via Pix`
  );
  // Atraso escalonado da animação de entrada (efeito "cascata")
  cartao.style.setProperty("--atraso", `${(indice % 3) * 80}ms`);

  // 2) Foto
  const foto = document.createElement("img");
  foto.className = "cartao__foto";
  foto.src = presente.imagem;
  foto.alt = "";            // a foto é ilustrativa; o título já descreve o item
  foto.loading = "lazy";    // só baixa quando estiver perto de aparecer na tela
  foto.decoding = "async";

  // 3) Título
  const titulo = document.createElement("h2");
  titulo.className = "cartao__titulo";
  titulo.textContent = presente.titulo; // textContent (e não innerHTML) evita HTML injetado

  // 4) Descrição
  const texto = document.createElement("p");
  texto.className = "cartao__texto";
  texto.textContent = presente.texto;

  // 5) Preço
  const preco = document.createElement("p");
  preco.className = "cartao__preco";
  preco.textContent = formatarPreco(presente.valor);

  cartao.append(foto, titulo, texto, preco);
  lista.appendChild(cartao);
});

/* ---------------------------------------------------------
   Animação de entrada: os cartões aparecem suavemente
   quando chegam na tela. Quem configurou o sistema para
   "reduzir movimento" não vê a animação (acessibilidade).
   --------------------------------------------------------- */
const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduzirMovimento && "IntersectionObserver" in window) {
  document.body.classList.add("com-animacao");

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
          observador.unobserve(entrada.target); // anima só uma vez
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".cartao").forEach((c) => observador.observe(c));
}
