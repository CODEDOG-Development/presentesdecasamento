# Lista de Presentes dos Noivos — Ivan & Tai

Site feito a partir do catálogo criado pela Tai no Canva.

## Estrutura

```
lista-presentes/
├── index.html          → página da lista (os 24 cartões)
├── pix.html            → página de pagamento (abre ao clicar num presente)
├── css/style.css       → todo o visual (cores, fontes, cartões, responsivo)
├── js/presentes.js     → textos, preços e fotos dos presentes
├── js/config-pix.js    → ⭐ SEUS DADOS DO PIX (único arquivo obrigatório de editar)
├── js/lista.js         → cria os cartões na página inicial
├── js/pix.js           → monta o QR Code / Pix Copia e Cola
├── js/vendor/qrcode.js → biblioteca que desenha o QR Code (licença MIT)
├── fonts/              → fontes gratuitas parecidas com as do Canva (SIL OFL)
└── img/
    ├── ornamentos/     → arabescos, alianças e divisor recortados do PDF
    ├── presentes/      → fotos dos cartões (01-sofa.jpg … 24-se-deus-tocar.jpg)
    └── pix/            → coloque aqui a imagem do QR Code, se usar a Opção B
```

## Como ativar o Pix

Abra `js/config-pix.js` e escolha:

- **Opção A (recomendada):** preencha `chave`, `nomeRecebedor` e `cidade`.
  O site gera um QR Code e um "Copia e Cola" **com o valor de cada presente**.
- **Opção B:** salve a imagem do QR Code do banco em `img/pix/qrcode.png`
  e coloque `qrCodeImagem: "img/pix/qrcode.png"`. O convidado digita o valor.

Depois de configurar, **faça um Pix de teste de R$ 1** para vocês mesmos
antes de divulgar o link.

## Como mudar um presente

Edite o item em `js/presentes.js`. Para um presente novo, copie um bloco
`{ ... }`, troque o `id` (sem espaço nem acento) e coloque a foto em
`img/presentes/`.

## Publicar

É um site estático: funciona em GitHub Pages, Netlify, Vercel ou qualquer
hospedagem FTP. Basta enviar a pasta inteira.
