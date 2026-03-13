let inputTarefa = document.querySelector('#inputTarefa');
let btnAdicionar = document.querySelector('#btnAdicionar');
let listaTarefas = document.getElementById('listaTarefas');
let mensagem = document.querySelector('#mensagem');

btnAdicionar.addEventListener('click', () => {

    if (inputTarefa.value == '') {
        mensagem.innerText = 'Tarefa vazia'
        mensagem.className = 'text-danger fw-bold'
    }
    else{

    const li = document.createElement('li')

    li.innerText = inputTarefa.value
    
    listaTarefas.appendChild(li)

    inputTarefa.value = ''
    
    mensagem.innerText = 'Tarefa adicionada com sucesso!'
    mensagem.className = 'text-success fw-bold'
    }

});