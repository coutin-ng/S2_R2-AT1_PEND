let inputTarefa = document.querySelector('#inputTarefa');
let btnAdicionar = document.querySelector('#btnAdicionar');
let listaTarefas = document.getElementById('listaTarefas');
let mensagem = document.querySelector('#mensagem');

btnAdicionar.addEventListener('click', () => {

    if (inputTarefa.value == '') {
        mensagem.innerText = 'Tarefa vazia';
        mensagem.className = 'text-danger fw-bold';
    }
    else {

        const li = document.createElement('li');

        let checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.classList.add('ms-3');

        let btnExcluir = document.createElement('button');
        btnExcluir.innerText = 'Remover';
        btnExcluir.classList.add('btn','btn-danger', 'btn-sm', 'ms-3');

        li.innerText = inputTarefa.value;

        li.appendChild(checkbox);

        li.appendChild(btnExcluir);

        listaTarefas.appendChild(li);

        inputTarefa.value = '';

        mensagem.innerText = 'Tarefa adicionada com sucesso!';
        mensagem.className = 'text-success fw-bold';

        checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
                li.className = 'text-success fw-bold';
            }
            else{
                li.className = '';
            }
        });

        btnExcluir.addEventListener('click', () => {
            li.remove();
        });
    }
});