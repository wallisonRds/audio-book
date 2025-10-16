// const botaoPlayPause = document.getElementById("play-pause");
// const audio = document.getElementById("audio-capitulo");
// const botaoPlay = document.getElementById("play");
// const botaoPause = document.getElementById("pause");

// botaoPlayPause.addEventListener("click", () => {
//   // verifica se o audio está pausado e retorna um valor boleano
//   if (audio.paused) {
//     // se estiver pausado então toque a musica
//     audio.play();
//   } else {
//     // se estiver tocando a musica então pause
//     audio.pause();
//   }

//   // guardo o valor do boleano do audio pausado e faço uma verifição no proprio classList.toggle
//   const isPaused = audio.paused;

//   // quando a condição for diferente de pausado ou seja estiver tocando.
//   // isPaused é por natuzeza verdadeiro enquanto o audio estiver pausado.
//   botaoPlay.classList.toggle("pause", !isPaused);
//   botaoPause.classList.toggle("pause", isPaused);
// });

/*
const botaoPlayPause = document.getElementById("play-pause"); 
const audio = document.getElementById("audio-capitulo"); 
botaoPlayPause.addEventListener("click", () =>  { 
  tocarOuPausar(); 
  }); 
  
  function tocarOuPausar() { 
  const botaoPlay = document.getElementById("play"); c
  onst botaoPause = document.getElementById("pause"); 
  
  botaoPlay.classList.toggle("pause");
   botaoPause.classList.toggle("pause"); 
   
   if (botaoPlay.classList.contains("pause")) { 
   audio.play();
   } else { 
      audio.pause(); 
    } 
      }

*/

const botaoPlayPause = document.getElementById("play-pause");
const botaoProximoCapitulo = document.getElementById("proximo");
const botaoCapituloAnterior = document.getElementById("anterior");
const audio = document.getElementById("audio-capitulo");
const botaoPlay = document.getElementById("play");
const botaoPause = document.getElementById("pause");
const textoCapitulo = document.getElementById("capitulo");
const qtdCapitulos = 10;

let capituloAtual = 1;

botaoPlayPause.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
});

audio.addEventListener("play", () => {
  botaoPlay.classList.add("pause");
  botaoPause.classList.remove("pause");
});

audio.addEventListener("pause", () => {
  botaoPlay.classList.remove("pause");
  botaoPause.classList.add("pause");
});

function proximoCapitulo() {
  audio.pause();
  if (capituloAtual < qtdCapitulos) {
    capituloAtual = capituloAtual + 1;
  } else {
    capituloAtual = 1;
  }

  audio.src = "./audios/" + capituloAtual + ".mp3";
  textoCapitulo.textContent = `Capitulo ${capituloAtual}`;
  botaoPlay.classList.toggle("pause");
  botaoPause.classList.toggle("pause");
}

function capituloAnterior() {
  audio.pause();
  if (capituloAtual === qtdCapitulos) {
    capituloAtual = qtdCapitulos;
  } else {
    capituloAtual = capituloAtual - 1;
  }

  audio.src = "./audios/" + capituloAtual + ".mp3";
  textoCapitulo.textContent = `Capitulo ${capituloAtual}`;
  botaoPlay.classList.toggle("pause");
  botaoPause.classList.toggle("pause");
}

botaoProximoCapitulo.addEventListener("click", proximoCapitulo);
botaoCapituloAnterior.addEventListener("click", capituloAnterior);
