// =========================
// CARRINHO TECHSTORE
// =========================

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

// Salva no localStorage
function salvarCarrinho() {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

// Atualiza contador do carrinho
function atualizarContador() {

    const contador = document.getElementById("contadorCarrinho");

    if (!contador) return;

    let total = 0;

    carrinho.forEach(produto => {
        total += produto.quantidade;
    });

    contador.textContent = total;
}

// Adicionar produto
function adicionarProduto(produto) {

    const existente = carrinho.find(item => item.id == produto.id);

    if (existente) {

        existente.quantidade++;

    } else {

        produto.quantidade = 1;
        carrinho.push(produto);

    }

    salvarCarrinho();
    atualizarContador();

    alert("Produto adicionado ao carrinho!");
}

// Eventos dos botões
const botoes = document.querySelectorAll(".btn-carrinho");

botoes.forEach(botao => {

    botao.addEventListener("click", () => {

        adicionarProduto({

            id: botao.dataset.id,
            nome: botao.dataset.nome,
            preco: Number(botao.dataset.preco),
            imagem: botao.dataset.imagem

        });

    });

});

atualizarContador();


// =====================================
// CÓDIGO DA PÁGINA carrinho.html
// =====================================

function carregarCarrinho() {

    const lista = document.getElementById("listaCarrinho");

    if (!lista) return;

    lista.innerHTML = "";

    let total = 0;

    carrinho.forEach(produto => {

        total += produto.preco * produto.quantidade;

        lista.innerHTML += `

        <div class="item-carrinho">

            <img src="${produto.imagem}">

            <div class="info">

                <h3>${produto.nome}</h3>

                <p>R$ ${produto.preco.toLocaleString('pt-BR')}</p>

                <div class="quantidade">

                    <button onclick="diminuir(${produto.id})">-</button>

                    <span>${produto.quantidade}</span>

                    <button onclick="aumentar(${produto.id})">+</button>

                </div>

            </div>

            <button class="remover" onclick="remover(${produto.id})">

                🗑️

            </button>

        </div>

        `;

    });

    const totalElemento = document.getElementById("total");

    if (totalElemento) {

        totalElemento.innerHTML =
            "R$ " + total.toLocaleString("pt-BR", {
                minimumFractionDigits: 2
            });

    }

}

function aumentar(id){

    const produto = carrinho.find(p=>p.id==id);

    produto.quantidade++;

    salvarCarrinho();

    carregarCarrinho();

    atualizarContador();

}

function diminuir(id){

    const produto = carrinho.find(p=>p.id==id);

    produto.quantidade--;

    if(produto.quantidade<=0){

        carrinho = carrinho.filter(p=>p.id!=id);

    }

    salvarCarrinho();

    carregarCarrinho();

    atualizarContador();

}

function remover(id){

    carrinho = carrinho.filter(p=>p.id!=id);

    salvarCarrinho();

    carregarCarrinho();

    atualizarContador();

}

carregarCarrinho();