// Victoria De Moraes Villanes N29 

class Produto {
    constructor(nome, preco, quantidade) {
        this.nome = nome;
        this.preco = preco;
        this.quantidade = quantidade;
    }

    mostrarProduto() {
        console.log(`Produto: ${this.nome}, Preço: R$${this.preco.toFixed(2)}, Quantidade: ${this.quantidade}`);
    }
}

class Carrinho {
    constructor() {
        this.produtos = [];
    }

    adicionarProduto(produto) {
        this.produtos.push(produto);
        console.log(`Produto ${produto.nome} adicionado ao carrinho.`);
    }

    calcularTotal() {
        let total = 0;
        for (let produto of this.produtos) {
            total += produto.preco * produto.quantidade;
        }
        return total;
    }

    removerProduto(nome) {
    for (let i = 0; i < this.produtos.length; i++) {
        if (this.produtos[i].nome === nome) {
            this.produtos.splice(i, 1);
            console.log(`Produto ${nome} removido.`);
            return;
        }
    }

    console.log(`Produto ${nome} não foi encontrado.`);
}
}

var produto1 = new Produto("Camiseta", 50.99, 2);
var produto2 = new Produto("Calça", 140.99, 1);

var carrinho = new Carrinho();
carrinho.adicionarProduto(produto1);
carrinho.adicionarProduto(produto2);

console.log("Produtos no carrinho:");
for (let produto of carrinho.produtos) {
    produto.mostrarProduto();
}
console.log(`Total do carrinho: R$${carrinho.calcularTotal().toFixed(2)}`);

carrinho.removerProduto("Camiseta");

console.log(`Total após remoção: R$${carrinho.calcularTotal().toFixed(2)}`);