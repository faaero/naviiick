// ===== CONFIGURAÇÃO =====
// ===== Número da vendedora: 55 + número(somente dígitos)

const WHATSAPP = "553492442952";

const ICONE_WHATSAPP = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 3 3.4 8.6 3.4 15.5c0 2.3.6 4.4 1.7 6.3L3 29l7.4-2c1.8 1 3.8 1.5 5.6 1.5 7 0 12.6-5.6 12.6-12.5S23 3 16 3zm6.3 17.2c-.3.8-1.6 1.5-2.2 1.6-.6.1-1.3.1-2.1-.1-.5-.2-1.1-.4-1.9-.8-3.3-1.4-5.4-4.7-5.6-4.9-.2-.2-1.3-1.7-1.3-3.2s.8-2.3 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .5-.1.7.5.3.6.9 2.1 1 2.3.1.1.1.3 0 .5-.1.2-.2.3-.3.5l-.5.5c-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.3.7-.2l2 .9c.3.2.5.2.6.3.1.2.1.8-.2 1.5z"/></svg>`;

// Para usar foto real, adicione img: "img/blusa1.jpg" na peça

const CATALOGO = {
    "Vestidos": [
       { nome: "Vestido Tomara Que Caia Rosa", preco: "R$ 79,90", tamanhos: "P . M . G", img: "img/roupa.jpeg" },
       { nome: "Vestido Tomara Que Caia Marrom", preco: "R$ 69,90", tamanhos: "P . M . G", img: "img/vestido.jpeg" },
       { nome: "Vestido Componesa Azul", preco: "R$ 79,90", tamanhos: "P . M . G", img: "img/vestido-componesa.jpeg" },
       // ... mais peças
     ],
     "Conjuntos": [
       { nome: "Conjuto Listrado", preco: "R$ 79,90", tamanhos: "P . M . G", img: "img/conjunto-listrado.jpeg" },
       { nome: "Conjunto Poa", preco: "R$ 79, 90", tamanhos: "P . M . G", img: "img/conjunto-poa.jpeg" },
       { nome: "Conjunto Três Peças", preco: "R$ 79, 90", tamanhos: "P . M . G", img: "img/conjunto-tres-pecas.jpeg"},
       { nome: "Conjunto Vertical Amarelo", preco: "R$ 79, 90", tamanhos: "P . M . G", img: "img/conjunto-vertical-amarelo.jpeg"},
     ],
     "Cropped": [
       { nome: "Cropped", preco: "R$ 79,90", tamanhos: "P . M . G", img: "img/cropped1.jpeg"},
       { nome: "Croppede", preco: "R$ 79,90", tamanhos: "P . M . G", img: "img/croppede.jpeg"},
     ],
     "Saias": [
       { nome: "Saia", preco: "R$ 69,90", tamanhos: "P. M . G", img: "img/saia.jpeg"},
       { nome: "Saia 1", preco: "R$ 69,90", tamanhos: "P . M . G", img: "img/saia1.jpeg"},
       // ... mais peças
     ],
       // ... Vestidos, saias, conjuntos, Acessorios
};
 
// ===== FIM DA CONFIGURAÇAO ======

const categorias = Object.keys(CATALOGO);
let categoriaAtual = categorias[0];

//Monta o link do Whatsapp com mensagem pronta

function linkWhatsapp(mensagem){
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
}

// Desenha os botoes de categoria

function desenharAbas() {
    const abas = document.getElementById("abas");
    abas.innerHTML = "";
    categorias.forEach((nome) => {
        const botao = document.createElement("button");
        botao.className = "tab";
        botao.textContent = nome;
        botao.setAttribute("aria-pressed", nome === categoriaAtual);
        botao.addEventListener("click", () => {
            categoriaAtual = nome;
            desenhar();
          });
          abas.appendChild(botao);
        });
}

// Desenhar os cartoes das peças da categoria atual

function desenharPecas() {
    const pecas = CATALOGO[categoriaAtual];
    document.getElementById("titulo").textContent = categoriaAtual;
    document.getElementById("contagem").textContent = pecas.length + (pecas.length === 1 ? " modelo" : " modelos");
   
    const grade = document.getElementById("grade");
    grade.innerHTML = "";
    pecas.forEach((peca) => {
        const mensagem =`Óla! Tenho interesse em: ${peca.nome} (${categoriaAtual}). Ainda tem disponivel?`;
        const fundo = peca.img ? `style="background-image: url('${peca.img}');"` : "";
        grade.innerHTML +=`
          <article class="item">
            <div class="ph" ${fundo} role="img" aria-label="${peca.nome}"></div>
            <div class="info">
              <h3>${peca.nome}</h3>
              <span class="sz">Tamanhos: ${peca.tamanhos}</span>
              <span class="pr">${peca.preco}</span>
              <a class="buy" target="_blank" rel="noopener" href="${linkWhatsapp(mensagem)}">${ICONE_WHATSAPP}Tenho interesse</a>
            </div>
           </article>`;
       });
}

function desenhar() {
    desenharAbas();
    desenharPecas();
}

// Botao verde fixo na tela
 
document.getElementById("Whatsapp-geral").href = linkWhatsapp(
"Olá! Vim pelo site da Na Vick Closet e gostaria de conversar sobre as peças."
);

desenhar();

document.querySelector('#ano').textContent = new Date().getFullYear();

     