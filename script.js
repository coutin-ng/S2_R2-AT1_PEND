let inputTarefa = document.querySelector('#inputTarefa');
let btnAdicionar = document.querySelector('#btnAdicionar');
let listaTarefas = document.getElementById('listaTarefas');
let mensagem = document.querySelector('#mensagem');

btnAdicionar.addEventListener('click', () => {

    if (inputTarefa.value == '') {
        mensagem.innerText = 'Tarefa vazia'
        mensagem.className = 'text-danger fw-bold'
    }
    else {

        const li = document.createElement('li')

        let btnExcluir = document.createElement('button')
        btnExcluir.innerText = 'Remover';
        btnExcluir.classList.add('btn','btn-danger', 'btn-sm', 'ms-3');

        li.innerText = inputTarefa.value

        li.appendChild(btnExcluir)

        listaTarefas.appendChild(li)

        inputTarefa.value = ''

        mensagem.innerText = 'Tarefa adicionada com sucesso!'
        mensagem.className = 'text-success fw-bold'

        btnExcluir.addEventListener('click', () => {
            li.remove()
        });
    }
});