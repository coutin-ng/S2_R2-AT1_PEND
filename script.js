let nomeUsuario = document.querySelector('#nomeUsuario');
let btnEntrar = document.querySelector('#btnEntrar');
let mensagem = document.getElementById('mensagem')

btnEntrar.addEventListener('click', () => {

    mensagem.innerText = `Olá ${nomeUsuario.value}!`
    mensagem.className = 'text success fw-bold'

});
