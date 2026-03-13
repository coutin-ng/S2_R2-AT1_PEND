let itemLista = document.querySelector('#itemLista')
let btnAdd = document.querySelector('#btnAdd');
let lista = document.getElementById('lista')

btnAdd.addEventListener('click', () => {

    const li = document.createElement('li')

    li.innerText = itemLista.value
    
    lista.appendChild(li)

});