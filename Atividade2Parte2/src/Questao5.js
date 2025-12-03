const pedidosJSON = `{
    "pedidos": [
        {"id": 1, "cliente": "Fernanda", "total": 120.50, "status": "entregue"},
        {"id": 2, "cliente": "Roberto", "total": 89.90, "status": "processando"},
        {"id": 3, "cliente": "Carla", "total": 45.30, "status": "entregue"}
    ]
}`;

// Função deve retornar: "2 pedidos entregues, 1 em processamento. Valor total: R$
//255,70"

function resumo(json) {
    const data = JSON.parse(json);
    let entregues = 0;
    let processando = 0;
    let total = 0;

    data.pedidos.forEach(pedido => {
    if (pedido.status === "entregue") {
      entregues++;
    } else if (pedido.status === "processando") {
      processando++;
    }
    total += pedido.total;
  });

  return `${entregues} pedidos entregues, ${processando} em processamento. Valor total: R$ ${total}`;
}
