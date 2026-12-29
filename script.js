const texto = document.getElementById('texto')
const botao = document.getElementById('botao')


function completaTexto() {
    texto.textContent = 'Code is great'
}

botao.addEventListener('click', () => {
    completaTexto()
})