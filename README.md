# 🔴⚪ Pokédex BR (API backend)

API feita em **Node.js** que consome a **[PokeAPI](https://pokeapi.co)** e devolve os dados dos pokémon **simplificados e em português** (tipos traduzidos, altura em metros, peso em kg). Também tem uma rota de **batalha** que compara dois pokémon.

- **API usada:** [PokeAPI](https://pokeapi.co), gratuita e sem chave
- **Arquivo principal:** `server.js`
- **Onde a API é chamada:** `server.js`, na função `buscarPokemon()` (usa `fetch`)

---

## ✅ Pré-requisitos

Só precisa do **Node.js versão 18 ou mais nova** (o projeto usa o `fetch` que já vem no Node).

Para conferir a versão, abra o terminal e digite:

```bash
node --version
```

Se não tiver o Node, baixe em: https://nodejs.org (versão LTS).

> Não é preciso rodar `npm install`: o projeto não usa nenhuma biblioteca externa.

---

## ▶️ Como rodar

**1. Baixe o projeto**

```bash
git clone https://github.com/leonardobraghinbello-afk/pokedex-api.git
cd pokedex-api
```

(ou clique em **Code → Download ZIP** no GitHub, extraia e abra a pasta no terminal)

**2. Inicie o servidor**

```bash
npm start
```

ou

```bash
node server.js
```

Vai aparecer no terminal:

```
Pokédex BR rodando em http://localhost:3000
```

**3. Teste no navegador** (com o servidor rodando):

| Rota | O que faz | Exemplo |
|------|-----------|---------|
| `GET /` | Mostra as rotas disponíveis | http://localhost:3000/ |
| `GET /pokemon/:nome` | Dados de um pokémon (nome ou número) | http://localhost:3000/pokemon/pikachu |
| `GET /aleatorio` | Um pokémon aleatório | http://localhost:3000/aleatorio |
| `GET /batalha?a=X&b=Y` | Compara dois pokémon pela soma dos status | http://localhost:3000/batalha?a=pikachu&b=charmander |

Para parar o servidor: `Ctrl + C` no terminal.

---

## 📦 Exemplo de resposta

`GET /pokemon/pikachu`

```json
{
  "id": 25,
  "nome": "pikachu",
  "tipos": ["Elétrico"],
  "altura_m": 0.4,
  "peso_kg": 6,
  "habilidades": ["static", "lightning-rod"],
  "status": {
    "vida": 35,
    "ataque": 55,
    "defesa": 40,
    "ataque_especial": 50,
    "defesa_especial": 50,
    "velocidade": 90
  },
  "total_status": 320,
  "imagem": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
}
```

---

## ⚠️ Problemas comuns

- **`fetch is not defined`**: seu Node é antigo. Atualize para a versão 18 ou mais nova.
- **`EADDRINUSE: address already in use :::3000`**: a porta 3000 já está em uso. Feche o outro programa ou troque o valor de `PORTA` no `server.js`.
- **`Erro ao acessar a PokeAPI`**: confira sua conexão com a internet.
