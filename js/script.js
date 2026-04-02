//PEGANDO ELEMENTOS DO DCOM
const formDados = document.querySelector('#form-cadastro')
const divLista = document.querySelector('#lista-dados')

//CRIANDO ARRAY
const dadosPessoa = []

//FUNÇÃO CAPTURAR O EVENTO SUBMIT
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const objDados = new FormData(formDados)

    const dados = {
        nome: objDados.get('nome'),
        cpf: objDados.get('cpf'),
        telefone: objDados.get('telefone')
    }

    lista(dados)

    formDados.reset()

})

//FUNÇÃO LISTAR DADOS
const lista = (objDado) => {
    
    dadosPessoa.push(objDado)

    divLista.innerHTML = ''

    dadosPessoa.forEach((elem, i)=>{
        const divItemDado = document.createElement('div')
        divItemDado.setAttribute('class','item-dado')
        divItemDado.innerHTML = `<span> ${i + 1} </span> - <span> ${elem.nome} </span> - <span> ${elem.cpf} </span> - <span> ${elem.telefone} </span>`

        divLista.appendChild(divItemDado)
    })
    
}