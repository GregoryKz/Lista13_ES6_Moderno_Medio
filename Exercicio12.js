function media(
  ...numeros
) {

  const soma =
    numeros.reduce(
      (acc, n) => acc + n,
      0
    );

  return soma / numeros.length;

}

console.log(
  media(10, 8, 9)
);