const usuario = {
  nome: "Ana"
};

const telefone =
  usuario.telefone ??
  "Não informado";

console.log(telefone);