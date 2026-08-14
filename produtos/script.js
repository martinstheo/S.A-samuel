function adicionarCarrinho() {

    const quantidade = Number(
        document.getElementById("quantidade").value
    );

    const produto = {
        nome: "iPhone 15",
        preco: 4800,
        imagem: "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone_15_hero.png",
        quantidade: quantidade
    };

    let carrinho = JSON.parse(
        localStorage.getItem("carrinho")
    ) || [];

    // Verifica se o produto já está no carrinho
    const produtoExistente = carrinho.find(
        item => item.nome === produto.nome
    );

    if (produtoExistente) {

        produtoExistente.quantidade += quantidade;

    } else {

        carrinho.push(produto);

    }

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    alert("Produto adicionado ao carrinho!");

}