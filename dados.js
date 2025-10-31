
const toggle2 = document.getElementById('modo2');

toggle2.addEventListener('change', () => {
  document.body.classList.toggle('dark');
});

const dadosSalvosJSON = localStorage.getItem("dadosUsuario");
let dadosSalvos = {};

if (dadosSalvosJSON) {
  try {
    dadosSalvos = JSON.parse(dadosSalvosJSON);
  } catch (err) {
    console.error("Erro ao ler localStorage:", err);
  }
}

const dadosGrid = document.getElementById("dadosGrid");

function criaItem(titulo, valor) {
  const item = document.createElement("div");
  item.classList.add("dados-item");

  const label = document.createElement("span");
  label.classList.add("dados-label");
  label.textContent = titulo;

  const conteudo = document.createElement("span");
  conteudo.classList.add("dados-valor");
  conteudo.textContent = valor || "-";

  item.appendChild(label);
  item.appendChild(conteudo);

  return item;
}

dadosGrid.appendChild(criaItem("Nome", dadosSalvos.nome));
dadosGrid.appendChild(criaItem("Endereço", dadosSalvos.endereco));
dadosGrid.appendChild(criaItem("Telefone", dadosSalvos.telefone));
dadosGrid.appendChild(criaItem("CPF", dadosSalvos.cpf));
dadosGrid.appendChild(criaItem("Idade", dadosSalvos.idade));
dadosGrid.appendChild(criaItem("RG", dadosSalvos.rg));

const modalDados = document.getElementById("modal-dados");
const fechar2 = document.getElementById("fechar2");

fechar2.addEventListener("click", () => {
  modalDados.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modalDados) {
    modalDados.style.display = "none";
  }
});

const voltarBtn = document.getElementById("voltarBtn");
voltarBtn.addEventListener("click", () => {
  window.location.href = "index.html";
});
