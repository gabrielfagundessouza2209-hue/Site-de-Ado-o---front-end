const caes = [
  {
    id: 1,
    nome: "Thor",
    idade: "2 anos",
    porte: "grande",
    descricao:
      "Dócil, brincalhão e ótimo para quem tem quintal ou gosta de caminhadas longas.",
    foto: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    nome: "Pipoca",
    idade: "1 ano",
    porte: "pequeno",
    descricao:
      "Carinhosa, animada e perfeita para apartamentos ou famílias com crianças.",
    foto: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    nome: "Amora",
    idade: "4 anos",
    porte: "medio",
    descricao:
      "Calma, companheira e já acostumada com comandos básicos e passeios na coleira.",
    foto: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    nome: "Bidu",
    idade: "3 anos",
    porte: "pequeno",
    descricao: "Curioso, esperto e adora sonecas no sofá depois de brincar.",
    foto: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    nome: "Mel",
    idade: "5 anos",
    porte: "medio",
    descricao:
      "Tranquila, afetuosa e ideal para quem busca uma presença serena no dia a dia.",
    foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzJ8pikJsL4kYgpESGHd5scbuSQWzN9Rrmh6CSoCTZmg&s=10",
  },
  {
    id: 6,
    nome: "Rex",
    idade: "2 anos",
    porte: "grande",
    descricao:
      "Leal, ativo e muito atento; gosta de rotinas estruturadas e brincadeiras de buscar.",
    foto: "https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=600&q=80",
  },
];

const rotulosPorte = {
  pequeno: "Pequeno",
  medio: "Médio",
  grande: "Grande",
};

const filtroPorte = document.querySelector("#filtro-porte");
const mensagemStatus = document.querySelector("#mensagem-status");
const listaCaes = document.querySelector("#lista-caes");
const templateCao = document.querySelector("#template-cao");
const formAdocao = document.querySelector("#form-adocao");
const campoCaoEscolhido = document.querySelector("#cao-escolhido");
const campoNome = document.querySelector("#nome");

function formatarPorte(porte) {
  return rotulosPorte[porte] || porte;
}

function atualizarMensagemStatus(quantidade, porteSelecionado) {
  if (!mensagemStatus) return;

  if (quantidade === 0) {
    mensagemStatus.textContent =
      "Nenhum cão encontrado para o filtro selecionado.";
    return;
  }

  const sufixo = quantidade === 1 ? "cão disponível" : "cães disponíveis";

  if (porteSelecionado === "todos") {
    mensagemStatus.textContent = `Exibindo ${quantidade} ${sufixo}.`;
  } else {
    mensagemStatus.textContent = `Exibindo ${quantidade} ${sufixo} de porte ${formatarPorte(porteSelecionado).toLowerCase()}.`;
  }
}

function selecionarCaoParaAdocao(nomeCao) {
  if (campoCaoEscolhido) {
    campoCaoEscolhido.value = nomeCao;
  }

  const secaoAdocao = document.querySelector("#adocao");
  if (secaoAdocao) {
    secaoAdocao.scrollIntoView({ behavior: "smooth" });
  }

  if (campoNome) {
    campoNome.focus({ preventScroll: true });
  }
}

function criarCartaoCao(cao) {
  const fragmento = templateCao.content.cloneNode(true);

  const foto = fragmento.querySelector(".cao-foto");
  const nome = fragmento.querySelector(".cao-nome");
  const idade = fragmento.querySelector(".cao-idade");
  const porte = fragmento.querySelector(".cao-porte");
  const descricao = fragmento.querySelector(".cao-descricao");
  const botao = fragmento.querySelector(".btn-selecionar");
  if (foto) {
    foto.src = cao.foto;
    foto.alt = `Foto de ${cao.nome}, cão de porte ${formatarPorte(cao.porte).toLowerCase()}`;
    foto.onerror = () => {
      foto.onerror = null;
      foto.src =
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzJ8pikJsL4kYgpESGHd5scbuSQWzN9Rrmh6CSoCTZmg&s=10";
    };
  }

  if (nome) nome.textContent = cao.nome;
  if (idade) idade.textContent = cao.idade;
  if (porte) porte.textContent = formatarPorte(cao.porte);
  if (descricao) descricao.textContent = cao.descricao;

  if (botao) {
    botao.addEventListener("click", () => {
      selecionarCaoParaAdocao(cao.nome);
    });
  }

  return fragmento;
}

function renderizarCaes(porteSelecionado = "todos") {
  if (!listaCaes || !templateCao) return;

  const caesFiltrados =
    porteSelecionado === "todos"
      ? caes
      : caes.filter((cao) => cao.porte === porteSelecionado);

  listaCaes.replaceChildren();

  caesFiltrados.forEach((cao) => {
    listaCaes.appendChild(criarCartaoCao(cao));
  });

  atualizarMensagemStatus(caesFiltrados.length, porteSelecionado);
}

if (filtroPorte) {
  filtroPorte.addEventListener("change", (evento) => {
    renderizarCaes(evento.target.value);
  });
}

if (formAdocao) {
  formAdocao.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const dados = new FormData(formAdocao);
    const nomeUsuario = String(dados.get("nome") || "").trim();
    const caoInteresse = String(dados.get("caoEscolhido") || "").trim();

    alert(
      `Obrigado, ${nomeUsuario}! Recebemos seu pedido de adoção referente a "${caoInteresse}".`,
    );

    formAdocao.reset();
  });
}

renderizarCaes();
