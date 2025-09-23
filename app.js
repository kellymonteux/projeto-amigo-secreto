// Variável para armazenar a lista de amigos
let amigos = [];

// Lista temporária de nomes para o sorteio
let amigosParaSorteio = [];

// Função para adicionar amigos à lista
function adicionarAmigo() {
    let nomeAmigo = document.getElementById('amigo').value;
    let lista = document.getElementById('listaAmigos');
    
    // Validação para evitar nomes vazios ou repetidos
    if (nomeAmigo.trim() === '') {
        alert('Por favor, digite um nome válido!');
        return;
    }
    
    if (amigos.includes(nomeAmigo)) {
        alert('Este nome já foi adicionado!');
        return;
    }
    
    amigos.push(nomeAmigo);
    
    let itemLista = document.createElement('li');
    itemLista.textContent = nomeAmigo;
    lista.appendChild(itemLista);
    
    document.getElementById('amigo').value = '';
}

// Função para sortear um amigo por vez
function sortearAmigo() {
    if (amigosParaSorteio.length === 0) {
        if (amigos.length === 0) {
            alert('Adicione pelo menos um amigo para fazer o sorteio!');
            return;
        }
        // Cria uma cópia da lista de amigos para o sorteio
        amigosParaSorteio = [...amigos];
    }
    
    let resultadoElemento = document.getElementById('resultado');
    
    // Limpa o resultado anterior antes de exibir o novo
    resultadoElemento.innerHTML = ''; 

    let indiceAleatorio = Math.floor(Math.random() * amigosParaSorteio.length);
    let amigoSorteado = amigosParaSorteio[indiceAleatorio];

    // Remove o amigo sorteado da lista temporária para que ele não seja sorteado novamente
    amigosParaSorteio.splice(indiceAleatorio, 1);

    let listaAmigosElemento = document.getElementById('listaAmigos');
    listaAmigosElemento.innerHTML = '';

    let itemResultado = document.createElement('li');
    itemResultado.textContent = `O amigo sorteado foi: ${amigoSorteado}`;
    
    resultadoElemento.appendChild(itemResultado);

    // Define um temporizador para remover o nome depois de 3 segundos
    setTimeout(function() {
        resultadoElemento.innerHTML = '';
    }, 3000); // 3000 milissegundos = 3 segundos
}

// Função para reiniciar o sorteio
function reiniciar() {
    amigos = [];
    amigosParaSorteio = [];
    document.getElementById('listaAmigos').innerHTML = '';
    document.getElementById('resultado').innerHTML = '';
    document.getElementById('amigo').value = '';
}