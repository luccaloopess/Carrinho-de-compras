let subTotal = 0;
limpar();

function adicionar(){
    //buscar referencia de valores
    let produto = document.getElementById('produto').value;
    console.log(produto);
    let nomeProduto = produto.split('-')[0]
    console.log(nomeProduto);
    let valorProduto = produto.split('R$')[1];
    console.log(valorProduto);
    let quantidade = document.getElementById('quantidade').value;
    console.log(quantidade);
    while(isNaN(quantidade) || quantidade <= 0 ){
        alert('Defina uma quantidade válida!');
        return quantidade;
    }

    //calcular o preco (unitario x quantidade)
    let valorTotal = quantidade * valorProduto;
    console.log(valorTotal);

    //adicionar na classe do carrinho
    let listaCarrinho = document.getElementById('lista-produtos');
    listaCarrinho.innerHTML = listaCarrinho.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul"> ${quantidade}x </span>${nomeProduto}<span class="texto-azul">R$ ${valorProduto}</span>
        </section>`;

    //atualizar valor
    subTotal = subTotal + valorTotal;
    let campoTotal = document.getElementById('valor-total');
    campoTotal.textContent = `R$ ${subTotal}`;

    
    document.getElementById('quantidade').value = 1
}

    
function limpar(){
    subTotal = 0;
    document.getElementById('quantidade').value = 1;
    document.getElementById('lista-produtos').innerHTML = '';
    campoTotal = document.getElementById('valor-total').textContent = 'R$ 0,00';
}