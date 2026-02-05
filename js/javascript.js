window.addEventListener("scroll", function () {
  let scrollY = window.scrollY;
  let maxScroll = document.body.scrollHeight - window.innerHeight;

  let porcentaje = scrollY / maxScroll;

  let blanco = Math.floor(255 * (1 - porcentaje));
  let gris = Math.floor(255 * porcentaje);

  let gradiente = `linear-gradient(to bottom, rgb(${blanco}, ${blanco}, ${blanco}), rgb(${gris}, ${gris}, ${gris}))`;

  let texto = document.querySelector(".nombre");

  texto.style.background = gradiente;
  texto.style.backgroundClip = "text";
  texto.style.webkitBackgroundClip = "text";
  texto.style.webkitTextFillColor = "transparent";
});

window.addEventListener("scroll", function () {
  let scrollY = window.scrollY;
  let maxScroll = document.body.scrollHeight - window.innerHeight;

  let porcentaje = scrollY / maxScroll;

  let foto = document.querySelector(".estilo-yo");
  
  if (foto) {
    foto.style.transform = `translateY(-${porcentaje * 50}%)`;
  }
});
let lastScrollTop = 0;

window.addEventListener("scroll", function () {
  let cosas = document.querySelector(".cosas");
  let textoHola = document.querySelector(".texto-hola");
  let textoEstudiando = document.querySelector(".texto-estudiando");
  let conocimiento = document.querySelector(".conocimiento");
  let divNuevo = document.querySelector(".nuevo-div");
  let textoNuevo = document.querySelector(".texto-nuevo2");
  let tarjetas = document.querySelectorAll('.tarjeta');
  
  let scrollTop = window.scrollY;
  let windowHeight = window.innerHeight;

  function isVisible(element, offset = 0.7) {
    let rect = element.getBoundingClientRect();
    return rect.top < windowHeight * offset;
  }


  if (scrollTop > lastScrollTop) {
    if (isVisible(cosas, 0.7)) cosas.classList.add("visible");
    if (isVisible(textoHola, 0.85)) textoHola.classList.add("visible");
    if (isVisible(textoEstudiando, 0.95)) textoEstudiando.classList.add("visible");
    if (isVisible(conocimiento, 0.65)) conocimiento.classList.add("visible");
    if (isVisible(divNuevo, 0.75)) divNuevo.classList.add("visible");

   
    if (textoNuevo.getBoundingClientRect().top < 50) {
      textoNuevo.classList.add("fijo");
    }

    let lastTarjeta = tarjetas[tarjetas.length - 1];
    let lastTarjetaBottom = lastTarjeta.getBoundingClientRect().bottom;

    let umbral = lastTarjetaBottom - windowHeight * 0.005;
    let porcentaje = Math.min((scrollTop - umbral) / windowHeight, 1); 
    
    if (scrollTop > umbral) {
      textoNuevo.style.opacity = 1 - porcentaje; 
    } else {
      textoNuevo.style.opacity = 1; 
    }
  } 

  else {
    if (cosas.getBoundingClientRect().top > windowHeight) cosas.classList.remove("visible");
    if (textoHola.getBoundingClientRect().top > windowHeight) textoHola.classList.remove("visible");
    if (textoEstudiando.getBoundingClientRect().top > windowHeight) textoEstudiando.classList.remove("visible");
    if (conocimiento.getBoundingClientRect().top > windowHeight) conocimiento.classList.remove("visible");
    if (divNuevo.getBoundingClientRect().top > windowHeight) divNuevo.classList.remove("visible");

   
    if (textoNuevo.getBoundingClientRect().top > 150) {
      textoNuevo.classList.remove("fijo");
    }

    textoNuevo.style.opacity = 1;
  }

  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});


window.addEventListener('scroll', function () {
  const tarjetas = document.querySelectorAll('.tarjeta');
  const scrollY = window.scrollY; 
  const alturaPantalla = window.innerHeight; 
  const distanciaEntreTarjetas = 50; 

  tarjetas.forEach((tarjeta, index) => {
    const posicionInicial = tarjeta.offsetTop; 

    if (scrollY >= posicionInicial - alturaPantalla) {
      tarjeta.style.zIndex = index + 2; 
    } else {
      tarjeta.style.zIndex = 1; 
    }
  });
});
