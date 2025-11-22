let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroSecreto();
let tentativas = 1;

let titulo = document.querySelector('h1');
titulo.innerHTML = 'Jogo do número secreto';

let paragrafo = document.querySelector('p');
paragrafo.innerHTML = 'Escolha um número entre 1 e 10';

function gerarNumeroSecreto() {
  // Gera número entre 1 e 10
  let numeroEscolhido = Math.floor(Math.random() * numeroLimite) + 1;
  let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;
  
  // Se já saiu antes, gera novamente
  if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
    return gerarNumeroSecreto();
  }
  
  // Recicla números já sorteados quando todos já tiverem sido sorteados
  if (quantidadeDeElementosNaLista == numeroLimite) {
    listaDeNumerosSorteados = [];
  }

  // Armazena e loga a lista de números sorteados
  listaDeNumerosSorteados.push(numeroEscolhido);
  console.log('Números sorteados:', listaDeNumerosSorteados);
  return numeroEscolhido;
}

function verificarChute() {
  let chute = document.querySelector('.container__input').value;
  if (chute > numeroSecreto) {
    paragrafo.innerHTML = 'O número é menor, tente novamente!';
  } else if (chute < numeroSecreto) {
    paragrafo.innerHTML = 'O número é maior, tente novamente!';
  } else if (chute == numeroSecreto) {
    let palavraTentativa = tentativas === 1 ? 'tentativa' : 'tentativas';
    paragrafo.innerHTML = `Parabéns! Você acertou! Você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`;
    let tentativasDiv = document.querySelector('.tentativas');
    tentativasDiv.innerHTML = `Tentativas: ${tentativas}`;
    tentativasDiv.style.display = 'block'; // Mostra o elemento
  document.getElementById('reiniciar').removeAttribute('disabled')
  }
  tentativas++;
  
}

function limparCampo() {
  const chuteInput = document.querySelector('.container__input');
  if (chuteInput) {
    chuteInput.value = '';
    chuteInput.focus(); // Foca no input para melhor UX
  }
}

// Handler para reiniciar o jogo: gera novo número, reseta tentativas e UI
const btnReiniciar = document.getElementById('reiniciar');
if (btnReiniciar) {
  btnReiniciar.addEventListener('click', function () {
    numeroSecreto = gerarNumeroSecreto(); // Gera novo número (e loga na lista)
    tentativas = 1;
    paragrafo.innerHTML = 'Escolha um número entre 1 e 10';
    const input = document.querySelector('.container__input');
    if (input) {
      input.value = '';
      input.focus();
    }
    const tentativasDiv = document.querySelector('.tentativas');
    if (tentativasDiv) tentativasDiv.style.display = 'none';
    // Desabilita o botão reiniciar novamente até o próximo acerto
    this.setAttribute('disabled', '');
  });
}