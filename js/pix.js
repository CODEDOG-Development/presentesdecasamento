/* =========================================================
   pix.js — Página de pagamento de um presente
   ---------------------------------------------------------
   Fluxo:
   1. Lê o "id" do endereço (pix.html?id=vinho)
   2. Procura esse presente no array PRESENTES
   3. Preenche o cartão da esquerda
   4. Monta o Pix conforme o config-pix.js (Opção A, B ou "em breve")
   ========================================================= */

/* ---------- 1) Qual presente foi escolhido? ---------- */
const parametros = new URLSearchParams(window.location.search);
const idEscolhido = parametros.get("id");
const presente = PRESENTES.find((p) => p.id === idEscolhido);

// Se alguém abrir pix.html sem id (ou com id errado), volta para a lista.
if (!presente) {
  window.location.replace("index.html");
} else {
  preencherPresente(presente);
  montarPagamento(presente);
}

/* ---------- 2) Cartão do presente ---------- */
function preencherPresente(p) {
  document.title = `${p.titulo} · Presentear via Pix`;

  const foto = document.getElementById("presente-foto");
  foto.src = p.imagem;

  document.getElementById("presente-titulo").textContent = p.titulo;
  document.getElementById("presente-texto").textContent = p.texto;
  document.getElementById("presente-preco").textContent = formatarPreco(p.valor);
  document.getElementById("passo-valor").textContent = formatarPreco(p.valor);
}

/* ---------- 3) Decide qual opção de Pix mostrar ---------- */
function montarPagamento(p) {
  const caixaQr = document.getElementById("pix-qr");
  const chave = (PIX_CONFIG.chave || "").trim();
  const imagemQr = (PIX_CONFIG.qrCodeImagem || "").trim();

  if (chave) {
    // OPÇÃO A: gera o código Pix com o valor do presente embutido
    const codigo = gerarCodigoPix({
      chave,
      nome: PIX_CONFIG.nomeRecebedor,
      cidade: PIX_CONFIG.cidade,
      valor: p.valor,
    });

    desenharQrCode(caixaQr, codigo);
    mostrarCampo("bloco-copia-cola", "copia-cola", codigo);
    mostrarCampo("bloco-chave", "chave-pix", chave);
  } else if (imagemQr) {
    // OPÇÃO B: mostra a imagem do QR Code do banco
    const img = document.createElement("img");
    img.src = imagemQr;
    img.alt = "QR Code Pix dos noivos";
    caixaQr.appendChild(img);
    // Com QR fixo o valor não vem junto, então avisamos no passo 3
    document.getElementById("pix-passos").lastElementChild.innerHTML =
      `Digite o valor de <strong>${formatarPreco(p.valor)}</strong> e confirme. Pronto! 🥂`;
  } else {
    // NADA CONFIGURADO AINDA: aviso amigável no lugar do QR
    caixaQr.classList.add("pix__qr--vazio");
    caixaQr.innerHTML =
      "<span>QR Code<br>em breve</span>";
  }
}

/* Mostra um bloco escondido (hidden) e coloca o texto no campo */
function mostrarCampo(idBloco, idCampo, valor) {
  document.getElementById(idCampo).value = valor;
  document.getElementById(idBloco).hidden = false;
}

/* ---------- 4) Desenha o QR Code em SVG ---------- */
function desenharQrCode(destino, texto) {
  // typeNumber 0 = a biblioteca escolhe o tamanho sozinha
  // "M" = correção de erro média (aguenta ~15% do QR danificado)
  const qr = qrcode(0, "M");
  qr.addData(texto);
  qr.make();
  destino.innerHTML = qr.createSvgTag({
    cellSize: 4,
    margin: 2,
    scalable: true, // SVG se adapta ao tamanho da caixa (CSS manda)
    alt: "QR Code Pix com o valor do presente",
  });
}

/* =========================================================
   GERADOR DO "PIX COPIA E COLA" (padrão BR Code do Banco Central)
   ---------------------------------------------------------
   O código Pix é uma sequência de campos no formato:
       ID (2 dígitos) + TAMANHO (2 dígitos) + CONTEÚDO
   Ex.: "5303986" = campo 53, tamanho 03, conteúdo "986" (Real).
   No final vem um CRC16, uma "soma de verificação" que o app
   do banco usa para saber se o código não foi corrompido.
   ========================================================= */
function gerarCodigoPix({ chave, nome, cidade, valor }) {
  // Monta um campo: id + tamanho com 2 dígitos + conteúdo
  const campo = (id, conteudo) =>
    id + String(conteudo.length).padStart(2, "0") + conteudo;

  // Nome e cidade: sem acento, maiúsculos e no tamanho máximo do padrão
  const limpar = (texto, max) =>
    (texto || "")
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "") // remove acentos
      .replace(/[^A-Za-z0-9 ]/g, "")   // remove símbolos
      .toUpperCase()
      .trim()
      .slice(0, max);

  const contaPix = campo("00", "br.gov.bcb.pix") + campo("01", chave);

  const semCrc =
    campo("00", "01") +                        // versão do padrão
    campo("26", contaPix) +                    // dados da conta Pix
    campo("52", "0000") +                      // categoria (não se aplica)
    campo("53", "986") +                       // moeda: 986 = Real
    campo("54", Number(valor).toFixed(2)) +    // valor, ex.: "150.00"
    campo("58", "BR") +                        // país
    campo("59", limpar(nome, 25) || "NOIVOS") +
    campo("60", limpar(cidade, 15) || "BRASIL") +
    campo("62", campo("05", "***")) +          // identificador: *** = livre
    "6304";                                    // início do campo do CRC

  return semCrc + crc16(semCrc);
}

/* CRC16-CCITT (polinômio 0x1021, valor inicial 0xFFFF),
   exatamente o cálculo exigido pelo Banco Central. */
function crc16(texto) {
  let crc = 0xffff;
  for (let i = 0; i < texto.length; i++) {
    crc ^= texto.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit++) {
      crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
      crc &= 0xffff; // mantém só 16 bits
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

/* ---------- 5) Botões "Copiar" ---------- */
document.querySelectorAll("[data-copiar]").forEach((botao) => {
  botao.addEventListener("click", async () => {
    const campo = document.getElementById(botao.dataset.copiar);
    try {
      await navigator.clipboard.writeText(campo.value);
    } catch {
      // Plano B para navegadores antigos ou páginas sem HTTPS
      campo.select();
      document.execCommand("copy");
    }
    const textoOriginal = botao.textContent;
    botao.textContent = "Copiado ✓";
    document.getElementById("aviso-copiado").textContent =
      "Copiado! Agora é só colar no app do seu banco.";
    setTimeout(() => (botao.textContent = textoOriginal), 2000);
  });
});
