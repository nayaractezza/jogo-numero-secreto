/*let titulo = document.querySelector('h1');
titulo.innerHTML = 'Jogo do número secreto';

let paragrafo = document.querySelector('p');
paragrafo.innerHTML = 'Tente adivinhar o número secreto entre 0 e 10';*/

let listaNumeros = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio(); 
let tentativas = 1;


//funcao com parametro, sem retorno 
function exibirMensagemTela(tag, texto) {
  let campo = document.querySelector(tag);
  campo.innerHTML =  texto;
  responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate: 1.2});
}

exibirMensagemTela('h1', 'Jogo do número secreto'); 
exibirMensagemTela('p', 'Tente adivinhar o número secreto entre 1 e 10'); 

//funcao sem parametro, com retorno
function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeElementosLista = listaNumeros.length;

    if(quantidadeElementosLista == numeroLimite){
        listaNumeros = []; //limpa a lista  
    }

    if(listaNumeros.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    }else{
        listaNumeros.push(numeroEscolhido); ///insere o numero no final do array
        console.log(listaNumeros);
        return numeroEscolhido;
    }

}

//funcao sem parametro, sem retorno
function verificarChute() {
    let chute = document.querySelector('input').value;
    if(chute ==numeroSecreto){
        exibirMensagemTela('h1', 'Parabéns, você acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let exibirMensagemTentativas = `Você acertou na '${tentativas} ${palavraTentativa} '!`;
        exibirMensagemTela('p', exibirMensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');

    }else{
        if(chute > numeroSecreto){
            exibirMensagemTela('h1', 'O número secreto é menor');
            exibirMensagemTela('p', 'Tente novamente!');
        }else{
            exibirMensagemTela('h1', 'O número secreto é maior');
        }

        tentativas++;
        limparCampo();

    }
}

function limparCampo() {
   chute = document.querySelector('input');
   chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();

    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}

function exibirMensagemInicial(){
    exibirMensagemTela('h1', 'Jogo do número secreto');
    exibirMensagemTela('p', 'Tente adivinhar o número secreto entre 1 e 10');
}
