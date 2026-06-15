let totalProjeto = 0;

function adicionarTarefa(){

    const nome = document.getElementById("nome").value;
    const horas = Number(document.getElementById("horas").value);
    const valorHora = Number(document.getElementById("valorHora").value);

    if(nome === "" || horas <= 0 || valorHora <= 0){
        alert("Preencha todos os campos.");
        return;
    }

    const valorTarefa = horas * valorHora;

    totalProjeto += valorTarefa;

    const lista = document.getElementById("listaTarefas");

    lista.innerHTML += `
        <div class="tarefa">
            <h3>${nome}</h3>
            <p>Horas: ${horas}</p>
            <p>Valor por hora: R$ ${valorHora.toFixed(2)}</p>
            <p><strong>Total: R$ ${valorTarefa.toFixed(2)}</strong></p>
        </div>
    `;

    document.getElementById("total").innerHTML =
        `Total: R$ ${totalProjeto.toFixed(2)}`;

    document.getElementById("nome").value = "";
    document.getElementById("horas").value = "";
    document.getElementById("valorHora").value = "";
}

function resetar(){
    totalProjeto = 0;

    document.getElementById("listaTarefas").innerHTML = "";

    document.getElementById("total").innerHTML =
        "Total: R$ 0,00";
}