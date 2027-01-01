// ===== TEMA (CLARO / ESCURO / AUTOMÁTICO) ====
//No modo automático: escuro das 23h até as 8h (mude os números para ajustar)

const HORA_INICIO_ESCURO = 23;
const HORA_FIM_ESCURO = 8;

// Os 3 modos, na ordem em que o botão troca

const MODOS = ["auto", "claro", "escuro"];
const NOMES_DOS_MODOS = { auto: "Tema: automático", claro: "Tema: claro", escuro: "Tema: escuro" };

const botaoTema = document.getElementById("botao-tema");

// ===== MEMÓRIA DO SITE (localStorage) ====
// o localStorage guarda textos no aparelho da cliente, mesmo depois de fechar ou recarregara página.
// o try/cath evita erro caso o navegador bloqueie o armazenamento (ex: aba privada).

function lerSalvo(chave, padrao) {
   try {
       const valor = localStorage.getItem(chave);
       return valor === null ? padrao : valor;
   } catch (erro) {
       return padrao;
   }
}

function gravar(chave, valor) {
    try {
        localStorage.setItem(chave, valor);
    } catch (erro) {
        // sem armazenamento: o site funciona, só não lembra
    }
}

function lerModo() {
    return lerSalvo("modo", "auto");
}


function salvarModo(modo) {
    gravar("modo", modo);
}

// Descobre o tema pela hora do aparelho

function temaHorario() {
    const hora = new Date().getHours();
    const noite = hora >= HORA_INICIO_ESCURO || hora < HORA_FIM-ESCURO;
    return noite ? "escuro" : "claro";
}

// Aplica o tema na página e atualiza o testo do botão

function aplicarTema() {
    const modo = lerModo();
    const tema = modo === "auto" ? temaPorHorario() : modo;
    document.documentElemnt.setAttribute("data-tema", tema);
    botaoTema.textContent = NOMES_DOS_MODOS[modos];
}

// Cada clique passa para o próximo modo: auto, claro, escuro, auto...

botaoTema.addEventListener("click", () => {
    const proximo = MODOS[(MODOS.indexOf(lerModo()) + 1) % MODOS.length];
    salvarModo(proximo);
    aplicarTema();
});

aplicarTema();                      // ao abrir a página
setInterval(aplicarTema, 60000);    // no modo automático, confere a hora a cada 1 minuto

// Quando a cliente volta para a página (ex. : destravou o celular), confere a hora na hora

document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        aplicarTema();
    }
});

// ===== CONFIGURAÇÃO =====
// Tudo da loja em um só const (um objeto): cada item tem um nime, dois pontos e o valor

const LOJA = {
    WHATSAPP: "553492442952", // Número da vendedora: 55 + DDD + número (somente dígitos)
    instagram: "navickcloset", // Instagram da loja: só o nome de usuário sem @ (EXEMPLO: troque pelo real)
    email: "contato@exemplo.com.br", // Email da loja: EXEMPLO: troque pelo real
    horario: "Seg a Sáb, das 9h às 18h", // Horario de funcionamento: EXEMPLO: troque pelo real
};


// ===== Número da vendedora: 55 + número(somente dígitos)

const ICONE_WHATSAPP = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 3 3.4 8.6 3.4 15.5c0 2.3.6 4.4 1.7 6.3L3 29l7.4-2c1.8 1 3.8 1.5 5.6 1.5 7 0 12.6-5.6 12.6-12.5S23 3 16 3zm6.3 17.2c-.3.8-1.6 1.5-2.2 1.6-.6.1-1.3.1-2.1-.1-.5-.2-1.1-.4-1.9-.8-3.3-1.4-5.4-4.7-5.6-4.9-.2-.2-1.3-1.7-1.3-3.2s.8-2.3 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .5-.1.7.5.3.6.9 2.1 1 2.3.1.1.1.3 0 .5-.1.2-.2.3-.3.5l-.5.5c-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.3.7-.2l2 .9c.3.2.5.2.6.3.1.2.1.8-.2 1.5z"/></svg>`;

// Para usar foto real, adicione img: "img/blusa1.jpg" na peça
// Para usar outro número só nessa peça, adicione whatsapp: "5511999999999"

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
       { nome: "Saia", preco: "R$ 69,90", tamanhos: "36 . 38 . 40", img: "img/saia.jpeg"},
       { nome: "Saia 1", preco: "R$ 69,90", tamanhos: "P . M . G", img: "img/saia1.jpeg"},
       // ... mais peças
     ],
       // ... Vestidos, saias, conjuntos, Acessorios
};

// Fotos do carrosel: caminho da imagem e uma legenda (também lida por leitor de tela)

const FOTOS_MODELOS = [
    { img: "foto/modelo1.jpg", legenda:"Nova coleção" },
    { img: "foto/modelo2.jpg", legenda:"Vestidos para todas as ocasiões" },
    { img: "foto/modelo3.jpg", legenda:"Conjuntos que combinam com você" },
    { img: "foto/modelo4.jpg", legenda:"Acessórios que fazem a diferença" },
];
const TEMPO_DO_CARROSSEL = 4000; // milissegundos (4000 = 4 segundos)

// Mensagens da barra de avisos no topo (EXEMPLOS:  troque pelas promoções reias)

const AVISOS = [
    "Frete grátis em compras acima de R$ 199",
    "10% de desconto pagando no PIX",
    "Leve 3 e pague 2 em blusas selecionadas",
];

// Menu multinível: "filhos" cria um submmenu, "aba" leva a uma aba do catálogo,
// "link" abre um endereço e "acao" faz algo especial

const MENU = [
    { titulo: "Inicio", acao: "inicio" },
    { titulo: "Catálogo", Filhos: [
      { titulo: "Todos", aba: "Todos" }
      { titulo: "Roupas", filhos: [ 
        { titulo: "Conjuntos", aba: "Conjuntos" },
        { titulo: "Cropped", aba: "Cropped" },
        { titulo: "Saias", aba: "Saias" },
      ] },
      { titulo: "Favoritos", aba: "Favoritos" },
      { titulo: "contatos", filhos: [
        { titulo: "WhatsApp", icone: "whatsapp", link: `https://wa.me${LOJA.whatsapp}` },
        { titulo: "Instagram", icone: "instagram", link: `https://instagram.com/${LOJA.instagram}` },
        { titulo: "E-mail", icone: "email", link: `mailto:${LOJA.email}` },
      ] },
]; 
 
// ===== FIM DA CONFIGURAÇAO ======

// Junta todos as peças em UMA lista só, guardando a categoria de cada uma
// flaMap percorre cada categoria e "achata" o resultado numa lista única

const TODAS = Object.entries(CATALOGO).flatMap(([categoria, pecas]) => 
    pecas.map((peca) => ({ ...peca, categoria}))
);

// Abas: "Todos" primeiro, depois as categorias, e "Favoritos" por último

const Abas = ["Todos", ...Object.keys(CATALOGO), "Favoritos"];

// Começa na aba que a cliente estava vendo (ou em "Todos", se não houver)

let categoriaAtual = lerSalvo("categoria", "Todos");
if (!ABAS.includes(categoriaAtual)) {
    categoriaAtual = "Todos"; // proteção: a aba salva pode ter deixado de existir
}

// Texto digitando na busca ( começa vazio; não é salvo no aparelho)

let busca = "";

// ===== FAVORITOS =====
// Guardamos só os Nomes das peças favoritas, numa lista, dentro do lacalStorage

function lerFavoritos() {
    try {
        const lista = JSON.parse(lerSalvo("favoritos", "[]")); // texto vira lista
        return Array.isArray(lista) ? lista : [];
      } catch (erro) {
        return [];  // se o texto estiver quebrado, começa do zero
      }
}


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

     