const button = document.querySelector(".button-add-task");
const input = document.querySelector(".input-task");
const listaCompleta = document.querySelector(".list-tasks");
const contador = document.querySelector(".contador");

let minhaListaItens = []; //a lista inicia vazia, até o usuário inserir to do no input.value

function limiteInput() {
  input.addEventListener("input", () => {
    const totalDigitado = input.value.length;
    contador.textContent = `${totalDigitado}/100`;
  });
}
limiteInput();

function adicionarNovaTarefa() {
  if (input.value.trim() == "") {
    alert("Não é possível adicionar um to do vazio");
  } else {
    minhaListaItens.push({
      tarefa: input.value,
      concluida: false,
    });
    input.value = ""; //deixa o input vazio após adicionar um to do
    contador.textContent = `0/100`; //deixa o "contador" zerado após clicar no botão adicionar.
    mostrarTarefas();
  }
}

function mostrarTarefas() {
  let novaLi = ""; //inicia vazia
  minhaListaItens.forEach((item, index) => {
    novaLi =
      novaLi +
      `
            <li class="task ${item.concluida ? "done" : ""}">
                <img src="./img/checked.png" alt="check-na-tarefa" onclick = concluirTarefa(${index})>
                <p>${item.tarefa}</p>
                <img src="./img/trash.png" alt="tarefa-trash" onclick = "deletarItem(${index})">
            </li>
        `;
  });

  listaCompleta.innerHTML = novaLi;

  localStorage.setItem("lista", JSON.stringify(minhaListaItens)); //localstorage só aceita string, usa-se stringfy para converter objeto para string
}

function concluirTarefa(index) {
  minhaListaItens[index].concluida = !minhaListaItens[index].concluida;
  mostrarTarefas();
}

function deletarItem(index) {
  minhaListaItens.splice(index, 1);
  mostrarTarefas();
  //console.log(index)
}

function recarregarTarefas() {
  const tarefasLocalStorage = localStorage.getItem("lista");

  if (tarefasLocalStorage) {
    minhaListaItens = JSON.parse(tarefasLocalStorage);
    mostrarTarefas();
  }
}

recarregarTarefas(); //função para maner as tarefas salvas mesmo que atualize a página.
button.addEventListener("click", adicionarNovaTarefa);
