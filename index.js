const modo = document.getElementById("modo");
modo.addEventListener("change", () => {
    document.body.classList.toggle("dark");
});

const cards = document.querySelectorAll(".card");

const modal = document.getElementById("modal");

const fechar = document.getElementById("fechar");

cards.forEach((card) => {

  card.addEventListener("click", () => {

    modal.style.display = "flex"; 

  });

});

fechar.addEventListener("click", () => {

  modal.style.display = "none";

});

window.addEventListener("click", (e) => {

  if (e.target === modal) {

    modal.style.display = "none";

  }

});

function mascara_TELEFONE() {
  const telInput = document.getElementById('tel');
  let valor = telInput.value.replace(/\D/g, "");

  if (valor.length > 11) valor = valor.slice(0, 11);

  if (valor.length >= 2) valor = "(" + valor.slice(0, 2) + ")" + valor.slice(2);
  if (valor.length >= 9) valor = valor.slice(0, 9) + "-" + valor.slice(9);

  telInput.value = valor;
}

function mascara_CPF(input) {
  let v = input.value.replace(/\D/g, "");
  if (v.length > 11) v = v.slice(0, 11);

  if (v.length >= 3) v = v.slice(0,3) + "." + v.slice(3);
  if (v.length >= 7) v = v.slice(0,7) + "." + v.slice(7);
  if (v.length >= 11) v = v.slice(0,11) + "-" + v.slice(11);

  input.value = v;
}

function mascara_RG(input) {
  let v = input.value.replace(/\D/g, "");
  if (v.length > 9) v = v.slice(0, 9);

  if (v.length >= 2) v = v.slice(0,2) + "." + v.slice(2);
  if (v.length >= 6) v = v.slice(0,6) + "." + v.slice(6);
  if (v.length >= 10) v = v.slice(0,10) + "-" + v.slice(10);

  input.value = v;
}

window.mascara_TELEFONE = mascara_TELEFONE;
window.mascara_CPF = mascara_CPF;
window.mascara_RG = mascara_RG;

const form = document.getElementById("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const dadosForm = {
    nome: document.getElementById("nome").value.trim(),
    endereco: document.getElementById("end").value.trim(),
    telefone: document.getElementById("tel").value.trim(),
    cpf: document.getElementById("cpf").value.trim(),
    idade: document.getElementById("idade").value.trim(),
    rg: document.getElementById("rg").value.trim()
  };

  localStorage.setItem("dadosUsuario", JSON.stringify(dadosForm));

  window.location.href = "dados.html";
});
