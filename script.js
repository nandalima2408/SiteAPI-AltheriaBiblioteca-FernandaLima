const campoPesquisa = document.getElementById("pesquisa-livro");
const botaoPesquisar = document.getElementById("botao-pesquisar");
const resultados = document.getElementById("resultados-livros");

botaoPesquisar.addEventListener("click", async function() {
    const titulo = campoPesquisa.value.trim();

if (titulo === "") {
    resultados.innerHTML = "Digite o nome de um livro!";
    return;
}

try {
    const resposta = await fetch(
    `https://openlibrary.org/search.json?q=${encodeURIComponent(titulo)}`
);
    const dados = await resposta.json();

    if (!resposta.ok) {
     resultados.innerHTML = "Não foi possível carregar os livros. Tente novamente mais tarde.";
    console.log(dados);
    return;
    }

  resultados.innerHTML = "";

dados.docs.slice(0, 10).forEach(function(livro) {
    const capa = livro.cover_i
        ? `https://covers.openlibrary.org/b/id/${livro.cover_i}-M.jpg`
        : "";

    resultados.innerHTML += `
        <div class="livro">
      ${capa ? `<img src="${capa}" alt="Capa de ${livro.title}">` : "<p>Capa indisponível</p>"}

     <h3>${livro.title}</h3>
<p>Autor: ${livro.author_name ? livro.author_name[0] : "Não informado"}</p>
 <p>Ano de publicação: ${livro.first_publish_year || "Não informado"}</p>
 <button class="botao-detalhes" data-chave="${livro.key}">  Ver detalhes
 </button>
<button class="botao-salvar" data-titulo="${livro.title}">
    Adicionar à minha lista
</button>
    </div>
    `;

});

} catch (erro) {
    resultados.innerHTML = "Erro ao conectar com a biblioteca.";
    console.log(erro);
}
});
resultados.addEventListener("click", async function(event) {

 if (event.target.classList.contains("botao-detalhes")) {
 const chave = event.target.dataset.chave;
  try {
 const resposta = await fetch(
  `https://openlibrary.org${chave}.json`
 );
const dados = await resposta.json();
 const descricao = dados.description
 ? (typeof dados.description === "string"
      ? dados.description
         : dados.description.value)
     : "Descrição não disponível.";
  alert(descricao);
 } catch (erro) {
   alert("Não foi possível carregar os detalhes.");
     console.log(erro);
        }
    }
});
const livrosSalvos = document.getElementById("livros-salvos");

let minhaLista = JSON.parse(localStorage.getItem("minhaLista")) || [];

function mostrarLista() {
    livrosSalvos.innerHTML = "";

    if (minhaLista.length === 0) {
        livrosSalvos.innerHTML = "<p>Sua lista ainda está vazia.</p>";
        return;
    }

    minhaLista.forEach(function(livro) {
        livrosSalvos.innerHTML += `<p>${livro}</p>`;
    });
}

mostrarLista();

resultados.addEventListener("click", function(event) {
    if (event.target.classList.contains("botao-salvar")) {
        const titulo = event.target.dataset.titulo;

        if (minhaLista.includes(titulo)) {
            alert("Esse livro já está na sua lista!");
            return;
        }

        minhaLista.push(titulo);
        localStorage.setItem("minhaLista", JSON.stringify(minhaLista));

        mostrarLista();
    }
});