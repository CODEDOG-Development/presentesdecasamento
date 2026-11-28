/* =========================================================
   config-pix.js — ⭐ O ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR ⭐
   ---------------------------------------------------------
   Aqui ficam os dados da conta que vai receber o Pix.
   Escolha UMA das opções abaixo (a Opção A é a recomendada).

   OPÇÃO A — Chave Pix (recomendada)
     Preencha "chave", "nomeRecebedor" e "cidade".
     O site gera sozinho um QR Code e um "Pix Copia e Cola"
     JÁ COM O VALOR de cada presente. O convidado só confirma.

   OPÇÃO B — Imagem de QR Code pronta
     Salve a imagem do QR Code do seu banco em img/pix/
     e coloque o caminho em "qrCodeImagem".
     Nesse caso o convidado digita o valor no app do banco.

   Enquanto nada estiver preenchido, a página do Pix mostra
   um aviso de "QR Code em breve" — o site não quebra.
   ========================================================= */

const PIX_CONFIG = {
  // Chave Pix: aleatória (ex.: "123e4567-e89b-12d3-a456-426614174000"),
  // e-mail, celular no formato "+5531999999999" ou CPF só com números.
  chave: "",

  // Nome do titular da conta, SEM acento, até 25 letras.
  // (O app do banco mostra esse nome para o convidado conferir.)
  nomeRecebedor: "NOME DO TITULAR",

  // Cidade do titular, SEM acento, até 15 letras.
  cidade: "BELO HORIZONTE",

  // Opção B: caminho da imagem do QR Code (deixe "" se usar a Opção A).
  // Exemplo: "img/pix/qrcode.png"
  qrCodeImagem: "",
};
