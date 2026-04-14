const projetos = [
  {
    nome: "Site de Loja",
    descricao: "Um site simples"
  },
  {
    nome: "App de Tarefas",
    descricao: "Lista de tarefas"
  },
  {
    nome: "Portfólio",
    descricao: "Meu primeiro site"
  }
];

const lista = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <h3>${projeto.nome}</h3>
    <p>${projeto.descricao}</p>
  `;

  lista.appendChild(card);
});