const produtosJSON = `{
  "produtos": [
    {"nome": "Mouse", "preco": 25.90},
    {"nome": "Teclado", "preco": 89.90},
    {"nome": "Monitor", "preco": 450.00},
    {"nome": "Cabo USB", "preco": 15.00}
  ]
}`;

function ProdutosAcimaDe50(jsonString) {
  
  const obj = JSON.parse(jsonString);

  return obj.produtos
    .filter(produto => produto.preco > 50)
    .map(produto => produto.nome);
}

