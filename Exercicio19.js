const configuracao = {
  tema: "dark",
  idioma: "pt-BR"
};

const copia = {
  ...configuracao
};

copia.tema = "light";

console.log(configuracao);
console.log(copia);