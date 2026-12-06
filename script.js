// Mantém o ano do rodapé atualizado sem precisar editar a página.
const ano = document.getElementById("ano");
if (ano) ano.textContent = new Date().getFullYear();
