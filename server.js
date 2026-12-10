// =============================================
// Pokédex BR - API backend em Node.js
// Consome a PokeAPI (https://pokeapi.co) e devolve os dados em português.
// Não precisa instalar nada: usa só módulos que já vêm no Node 18+.
// =============================================

const http = require("http");

const PORTA = 3000;
const URL_POKEAPI = "https://pokeapi.co/api/v2/pokemon";

// Tradução dos tipos para português
const tipos = {
  normal: "Normal", fire: "Fogo", water: "Água", grass: "Planta",
  electric: "Elétrico", ice: "Gelo", fighting: "Lutador", poison: "Venenoso",
  ground: "Terra", flying: "Voador", psychic: "Psíquico", bug: "Inseto",
  rock: "Pedra", ghost: "Fantasma", dragon: "Dragão", dark: "Sombrio",
  steel: "Aço", fairy: "Fada"
};

// Tradução dos atributos
const atributos = {
  hp: "vida", attack: "ataque", defense: "defesa",
  "special-attack": "ataque_especial", "special-defense": "defesa_especial",
  speed: "velocidade"
};

// >>> AQUI O CÓDIGO CHAMA A API <<<
// Busca um pokémon na PokeAPI e devolve um objeto simplificado em português
async function buscarPokemon(nomeOuId) {
  const resposta = await fetch(`${URL_POKEAPI}/${String(nomeOuId).toLowerCase()}`);

  if (!resposta.ok) {
    return null; // pokémon não existe
  }

  const p = await resposta.json();

  const status = {};
  let total = 0;
  p.stats.forEach(s => {
    status[atributos[s.stat.name]] = s.base_stat;
    total += s.base_stat;
  });

  return {
    id: p.id,
    nome: p.name,
    tipos: p.types.map(t => tipos[t.type.name] || t.type.name),
    altura_m: p.height / 10,   // a API manda em decímetros
    peso_kg: p.weight / 10,    // a API manda em hectogramas
    habilidades: p.abilities.map(a => a.ability.name),
    status: status,
    total_status: total,
    imagem: p.sprites.other["official-artwork"].front_default
  };
}

// Função auxiliar para responder em JSON
function responderJSON(res, codigo, dados) {
  res.writeHead(codigo, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*"
  });
  res.end(JSON.stringify(dados, null, 2));
}

// Servidor e rotas
const servidor = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORTA}`);
  const partes = url.pathname.split("/").filter(Boolean); // ex: ["pokemon", "pikachu"]

  console.log(`${req.method} ${req.url}`);

  try {
    // GET /  -> lista as rotas disponíveis
    if (partes.length === 0) {
      return responderJSON(res, 200, {
        mensagem: "Bem-vindo à Pokédex BR! 🔴⚪",
        rotas: {
          "GET /pokemon/:nome": "Dados de um pokémon (ex: /pokemon/pikachu ou /pokemon/25)",
          "GET /aleatorio": "Um pokémon aleatório",
          "GET /batalha?a=pikachu&b=charmander": "Compara dois pokémon e diz quem venceria"
        }
      });
    }

    // GET /pokemon/:nome
    if (partes[0] === "pokemon" && partes[1]) {
      const pokemon = await buscarPokemon(partes[1]);
      if (!pokemon) return responderJSON(res, 404, { erro: "Pokémon não encontrado" });
      return responderJSON(res, 200, pokemon);
    }

    // GET /aleatorio
    if (partes[0] === "aleatorio") {
      const id = Math.floor(Math.random() * 1025) + 1;
      return responderJSON(res, 200, await buscarPokemon(id));
    }

    // GET /batalha?a=...&b=...
    if (partes[0] === "batalha") {
      const a = url.searchParams.get("a");
      const b = url.searchParams.get("b");
      if (!a || !b) {
        return responderJSON(res, 400, { erro: "Informe dois pokémon: /batalha?a=pikachu&b=charmander" });
      }

      const [p1, p2] = await Promise.all([buscarPokemon(a), buscarPokemon(b)]);
      if (!p1 || !p2) return responderJSON(res, 404, { erro: "Um dos pokémon não foi encontrado" });

      let vencedor = "Empate!";
      if (p1.total_status > p2.total_status) vencedor = p1.nome;
      if (p2.total_status > p1.total_status) vencedor = p2.nome;

      return responderJSON(res, 200, {
        lutador_1: { nome: p1.nome, total_status: p1.total_status },
        lutador_2: { nome: p2.nome, total_status: p2.total_status },
        vencedor: vencedor
      });
    }

    responderJSON(res, 404, { erro: "Rota não encontrada. Acesse / para ver as rotas." });
  } catch (erro) {
    console.error(erro);
    responderJSON(res, 500, { erro: "Erro ao acessar a PokeAPI" });
  }
});

servidor.listen(PORTA, () => {
  console.log(`Pokédex BR rodando em http://localhost:${PORTA}`);
});
