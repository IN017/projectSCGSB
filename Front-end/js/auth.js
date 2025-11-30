
//   VERIFICA SE O USUÁRIO ESTÁ LOGADO

const token = localStorage.getItem("token");

if (!token) {
  // Captura a página atual onde o usuário tentou entrar
  const paginaAtual = window.location.pathname.split("/").pop();

  // Guarda essa página para voltar após o login
  localStorage.setItem("paginaDestino", paginaAtual);

  // Redireciona para login
  window.location.href = "login.html";
}


//   FUNÇÃO PADRÃO PARA CHAMADAS AUTENTICADAS

async function apiPrivada(url, metodo = "GET", corpo = null) {
  const config = {
    method: metodo,
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    }
  };

  if (corpo) config.body = JSON.stringify(corpo);

  const resposta = await fetch(url, config);
  const dados = await resposta.json();

  // Se o token expirou ou é inválido
  if (resposta.status === 401) {
    alert("Sessão expirada. Faça login novamente!");
    localStorage.clear();
    window.location.href = "login.html";
  }

  return dados;
}