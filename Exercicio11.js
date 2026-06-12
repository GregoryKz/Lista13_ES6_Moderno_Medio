const usuario = {
  nome: "Gregory",
  endereco: {
    cidade: "São Paulo"
  }
};

const copia = {
  ...usuario
};

console.log(copia);