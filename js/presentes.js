/* =========================================================
   presentes.js — A "base de dados" da lista
   ---------------------------------------------------------
   Por que um arquivo só para os dados?
   Porque as DUAS páginas (index.html e pix.html) precisam
   das mesmas informações. Mantendo tudo aqui, para mudar
   um preço ou um texto você edita em um lugar só.

   Cada presente tem:
   - id ........ identificador único, usado no link (pix.html?id=...)
   - titulo .... texto em CAIXA ALTA do cartão
   - texto ..... a descrição engraçada
   - valor ..... número puro, sem "R$" (ex.: 1500, não "1.500")
   - imagem .... caminho da foto dentro de img/presentes/
   ========================================================= */

const PRESENTES = [
  {
    id: "sofa",
    titulo: "Ajude a escolher nosso sofá oficial de domingos",
    texto: "Para assistir séries, tirar cochilos, comer besteira e discutir por quem está ocupando mais espaço.",
    valor: 230,
    imagem: "img/presentes/01-sofa.jpg",
  },
  {
    id: "panelas",
    titulo: "Patrocine nosso primeiro jogo de panelas",
    texto: "Porque nem só de delivery vive o homem. Embora a gente ignore essa afirmação em alguns dias KKKKK",
    valor: 200,
    imagem: "img/presentes/02-panelas.jpg",
  },
  {
    id: "despensa",
    titulo: "Ajuda para abastecer a despensa dos recém-casados",
    texto: "O amor é lindo, mas infelizmente ainda não descobrimos como transformar carinho em comida. HAHAHA.",
    valor: 150,
    imagem: "img/presentes/03-despensa.jpg",
  },
  {
    id: "conta-de-luz",
    titulo: "Ajude a pagar nossa primeira conta de luz",
    texto: "Uma pequena contribuição para manter o banho de uma hora da Tai, com água fervendo, sem levar o Ivan à falência. 🚿😂",
    valor: 160,
    imagem: "img/presentes/04-conta-de-luz.jpg",
  },
  {
    id: "emergencia-casa",
    titulo: "Fundo de emergência para os imprevistos da casa",
    texto: "Porque sempre aparece alguma coisa para consertar. E, se não apareceu, é porque ainda não encontramos.",
    valor: 90,
    imagem: "img/presentes/05-emergencia-casa.jpg",
  },
  {
    id: "cervejinha",
    titulo: "Garanta a cervejinha do Ivan na lua de mel",
    texto: "Porque todo mundo sabe que o Ivan fica ainda mais feliz depois de uma cervejinha. 🍻",
    valor: 120,
    imagem: "img/presentes/06-cervejinha.jpg",
  },
  {
    id: "vinho",
    titulo: "Não deixe a taça de vinho da Tai esvaziar",
    texto: "Só cinquentinha mesmo, porque ela gosta de Pérgola, que é suco segundo alguns. KKKKK",
    valor: 50,
    imagem: "img/presentes/07-vinho.jpg",
  },
  {
    id: "jantar",
    titulo: "Patrocine um jantar romântico",
    texto: "Para que o casal possa comer à luz de velas sem precisar conferir o saldo bancário antes da sobremesa.",
    valor: 200,
    imagem: "img/presentes/08-jantar.jpg",
  },
  {
    id: "sobremesa",
    titulo: "Uma sobremesa porque ninguém é de ferro",
    texto: "A dieta começa na segunda. Qual segunda? Ainda estamos decidindo.",
    valor: 80,
    imagem: "img/presentes/09-sobremesa.jpg",
  },
  {
    id: "cafe-da-manha",
    titulo: "Um café da manhã especial para os pombinhos",
    texto: "Porque acordar juntinho é lindo, mas acordar com café da manhã servido é outro nível de romantismo.",
    valor: 130,
    imagem: "img/presentes/10-cafe-da-manha.jpg",
  },
  {
    id: "carregador",
    titulo: "Carregador portátil para a Tai não ficar sem bateria",
    texto: "O casamento pode até durar para sempre, mas a bateria do celular da Tai não dura nem até o almoço.",
    valor: 200,
    imagem: "img/presentes/11-carregador.jpg",
  },
  {
    id: "comprinhas",
    titulo: "Fundo para comprinhas da viagem",
    texto: "Para trazer recordações da viagem e algumas coisinhas que a Tai definitivamente não precisava comprar. KKKKK.",
    valor: 150,
    imagem: "img/presentes/12-comprinhas.jpg",
  },
  {
    id: "experiencia",
    titulo: "Patrocine uma experiência inesquecível",
    texto: "Algumas experiências não têm preço. Outras têm, e infelizmente são bem caras.",
    valor: 160,
    imagem: "img/presentes/13-experiencia.jpg",
  },
  {
    id: "miniatura-rpg",
    titulo: "Mais uma miniatura de RPG para a coleção do Ivan",
    texto: "Porque aparentemente nunca teremos espaço suficiente para todas as miniaturas que esse homem pretende colecionar. 😂",
    valor: 90,
    imagem: "img/presentes/14-miniatura-rpg.jpg",
  },
  {
    id: "warframe",
    titulo: "Liberação para o Ivan jogar Warframe durante a lua de mel",
    texto: "Uma contribuição para negociar algumas horinhas de paz gamer. O valor não garante que a Tai não vá reclamar.",
    valor: 1500,
    imagem: "img/presentes/15-warframe.jpg",
  },
  {
    id: "magic",
    titulo: "Autorização para uma partidinha de Magic depois da viagem",
    texto: "Porque depois de tantos dias de romance, nada mais justo",
    valor: 95,
    imagem: "img/presentes/16-magic.jpg",
  },
  {
    id: "so-mais-uma",
    titulo: "Fundo de emergência para quando o Ivan disser \"só mais uma partida\"",
    texto: "Sabemos que nunca é só mais uma. Estamos apenas tentando minimizar os danos.",
    valor: 130,
    imagem: "img/presentes/17-so-mais-uma.jpg",
  },
  {
    id: "chocolatinho",
    titulo: "Ajude o Ivan a domar a fera interior da Tai com um chocolatinho",
    texto: "Uma missão de alto risco. O treinamento é difícil, a recompensa é incerta e o Ivan já está precisando de ajuda. KKKKK.",
    valor: 100,
    imagem: "img/presentes/18-chocolatinho.jpg",
  },
  {
    id: "pizza",
    titulo: "Patrocine nossa primeira pizza depois de uma discussão sobre o jantar",
    texto: "Porque decidir o que comer pode ser o maior desafio da vida matrimonial. KKKKK.",
    valor: 130,
    imagem: "img/presentes/19-pizza.jpg",
  },
  {
    id: "cinema",
    titulo: "Vale-cinema para o marido não ir sozinho",
    texto: "Uma contribuição para a Tai continuar acompanhando esse homem em sua missão de assistir a todos os filmes que estreiam no cinema.",
    valor: 75,
    imagem: "img/presentes/20-cinema.jpg",
  },
  {
    id: "ivan-mimado",
    titulo: "Ajude a manter o Ivan bem alimentado e mimado",
    texto: "Uma esposa que cozinha bem é uma bênção. Um marido que come tudo e ainda pede mais é um incentivo.",
    valor: 96,
    imagem: "img/presentes/21-ivan-mimado.jpg",
  },
  {
    id: "bateria-social",
    titulo: "Garanta a bateria social da Tai até o último minuto",
    texto: "Porque a festa foi cara demais para acabar cedo! Precisamos de energia para aproveitar até o último rolê da lua de mel. KKKKK",
    valor: 160,
    imagem: "img/presentes/22-bateria-social.jpg",
  },
  {
    id: "nao-dei-nada",
    titulo: "Só pra não falar que não dei nada",
    texto: "O importante é participar! A intenção também conta. KKKKK.",
    valor: 50,
    imagem: "img/presentes/23-nao-dei-nada.jpg",
  },
  {
    id: "se-deus-tocar",
    titulo: "Se Deus tocar no seu coração",
    texto: "Não vamos questionar os planos do Senhor. Toda bênção será muito bem recebida! Amém! 🙏",
    valor: 3000,
    imagem: "img/presentes/24-se-deus-tocar.jpg",
  },
];

/* Formata o valor do jeito do design: "R$230", "R$1.500".
   Intl.NumberFormat cuida do ponto de milhar no padrão brasileiro.
   Se um dia houver centavos (ex.: 49.90), eles aparecem: "R$49,90". */
function formatarPreco(valor) {
  const temCentavos = !Number.isInteger(valor);
  const numero = new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: temCentavos ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(valor);
  return "R$" + numero;
}
