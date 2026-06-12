const dadosPessoais = {
  nome: "Gregory"
};

const dadosProfissionais = {
  cargo: "Desenvolvedor"
};

const usuario = {
  ...dadosPessoais,
  ...dadosProfissionais
};

console.log(usuario);