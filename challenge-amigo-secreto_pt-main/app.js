let nomes = []

function adicionarAmigo() {
    let nome = document.getElementById('amigo').value
    if (nome === '') {
        alert("Por favor, insira um nome.")
    } {nomes.push(nome)
    document.querySelector('input').value = ''
    mostrarAmigos()}
}

function mostrarAmigos() {
  let lista = document.getElementById('listaAmigos');
  lista.innerHTML = '';

  if (nomes.length > 0) {
    for (let i = 0; i < nomes.length; i++) {
      lista.innerHTML += `<li>${nomes[i]}</li>`;
    }
  } else {
    lista.innerHTML = '<li>Nenhum amigo adicionado.</li>';
  }
}

function sortearAmigo() {
    if (nomes == '') {
        alert("Adicione pelo menos um nome para sortear.");
    } else {
        numeroLimite = nomes.length;
        let sorteado = Math.floor(Math.random() * numeroLimite);
        let nomeSorteado = nomes[sorteado];
        let resultado = document.getElementById('resultado');
        resultado.innerHTML = `O amigo secreto sorteado foi: <strong>${nomeSorteado}</strong>`;
    }

}

