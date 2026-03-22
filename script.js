document.addEventListener("DOMContentLoaded", () => {
  const textoInput = document.getElementById("texto");
  const textoCartao = document.getElementById("textoCartao");
  const cartao = document.getElementById("cartao");
  const imagem = document.getElementById("imagem");

  textoInput.addEventListener("input", () => {
    textoCartao.textContent = textoInput.value;
  });

  document.querySelectorAll('input[name="corFundo"]').forEach(radio => {
    radio.addEventListener("change", () => {
      cartao.style.backgroundColor = radio.value;
    });
  });

  document.querySelectorAll('input[name="corTexto"]').forEach(radio => {
    radio.addEventListener("change", () => {
      textoCartao.style.color = radio.value;
    });
  });

  document.getElementById("fontSizeButton").addEventListener("input", (e) => {
    textoCartao.style.fontSize = e.target.value + "px";
  });

  imagem.addEventListener("change", (e) => {
    if (e.target.value) {
      cartao.style.backgroundImage = `url(${e.target.value})`;
      cartao.style.backgroundSize = "cover";
    } else {
      cartao.style.backgroundImage = "none";
    }
  });
});
