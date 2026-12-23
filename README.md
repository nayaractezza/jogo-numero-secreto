# Jogo do Número Secreto

**[Jogar online](https://nayaractezza.github.io/jogo-numero-secreto/)**

Jogo de adivinhação no navegador: descubra o número secreto entre 1 e 10. Fiz este projeto para praticar lógica de programação e funções em JavaScript.

<img src="img/ia.png" alt="Ilustração usada na tela do jogo" width="300">

## O que ele faz

- Sorteia um número de 1 a 10.
- Diz se o número secreto é maior ou menor que o seu chute.
- Conta as tentativas e mostra o total quando você acerta.
- Lê as mensagens em voz alta, em português.
- Permite jogar de novo sem repetir números, até que todos tenham sido sorteados.

## Como jogar

1. Clone o repositório e entre na pasta:

   ```bash
   git clone https://github.com/nayaractezza/jogo-numero-secreto.git
   cd jogo-numero-secreto
   ```

2. Abra o arquivo `index.html` no navegador, com acesso à internet. A voz e as fontes são carregadas de fora do projeto.
3. Digite um número e clique em **Chutar**.
4. Quando acertar, clique em **Novo jogo** para recomeçar.

## Como funciona

A lógica está no `app.js`. As principais funções são:

- `gerarNumeroAleatorio()`: sorteia o número e guarda os que já saíram, para não repetir.
- `verificarChute()`: compara o chute com o número secreto e dá a dica.
- `exibirMensagemTela()`: mostra o texto na tela e faz a leitura em voz alta.
- `reiniciarJogo()`: sorteia outro número e zera a contagem.

## Estrutura

```plaintext
jogo-numero-secreto/
├── index.html   # Estrutura da página
├── style.css    # Estilos
├── app.js       # Lógica do jogo
└── img/         # Imagens
```

## Tecnologias

`HTML` `CSS` `JavaScript` `ResponsiveVoice`
