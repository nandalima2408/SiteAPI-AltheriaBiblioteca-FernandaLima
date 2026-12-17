const campoPesquisa = document.getElementById("pesquisa-livro");
const botaoPesquisar = document.getElementById("botao-pesquisar");
const resultados = document.getElementById("resultados-livros");

botaoPesquisar.addEventListener("click", async function() {

try {
    const resposta = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(titulo)}`
    );

    const dados = await resposta.json();

    if (!resposta.ok) {
        resultados.innerHTML = "Não foi possível carregar os livros. Tente novamente mais tarde.";
        console.log(dados);
        return;
    }

    console.log(dados);

} catch (erro) {
    resultados.innerHTML = "Erro ao conectar com a biblioteca.";
    console.log(erro);
}
});