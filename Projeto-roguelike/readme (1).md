# Roguelike Terminal em Node.js

## Descrição

Este projeto é um jogo roguelike executado no terminal utilizando Node.js.
O jogador enfrenta um ciclo infinito de desafios, evoluindo seu personagem até eventualmente ser derrotado.

O jogo foi originalmente baseado em uma estrutura de simulação, mas foi completamente transformado em um sistema de progressão com combate, loot e evolução.

---

## Objetivo do jogo

Sobreviver o máximo possível enquanto:

* enfrenta inimigos variados
* melhora seus atributos
* encontra equipamentos
* sobe de nível

O jogo termina apenas quando o jogador morre.

---

## Estrutura do jogo

O jogo funciona em um loop infinito dividido em 4 fases:

### 1. Descanso

Nesta fase o jogador pode escolher:

* Recuperar toda a vida
* Aumentar um atributo:

  * Ataque
  * Defesa
  * Agilidade
  * Sorte

---

### 2. Batalha

O jogador enfrenta um inimigo aleatório.

O combate utiliza um sistema baseado em **d20**:

* Um dado de 20 lados é rolado para jogador e inimigo
* O valor é somado à agilidade
* Quem tiver maior valor realiza a ação com sucesso

O dano é calculado com base em:

```
dano = ataque - defesa
```

Sempre causando pelo menos 1 de dano.

---

### 3. Loot

Após vencer uma batalha, o jogador pode encontrar um item:

Tipos de itens:

* Armas → aumentam ataque
* Armaduras → aumentam defesa
* Relíquias → aumentam atributos permanentemente

O jogador pode escolher pegar ou ignorar o item.

---

### 4. Level Up

Se o jogador tiver experiência suficiente:

* Sobe de nível
* Recebe **5 pontos de status** para distribuir livremente

A progressão de XP funciona assim:

* Começa com 1 XP
* Precisa de 2 XP para o primeiro nível
* A cada nível, o XP necessário **dobra**

---

## Atributos do jogador

O jogador possui os seguintes atributos:

* HP (vida)
* Ataque
* Defesa
* Agilidade (influencia no d20)
* Sorte (pode ser expandida futuramente)

---

## Inimigos

O jogo possui mais de 30 tipos de inimigos, cada um com características únicas, como:

* Alta defesa (Golem)
* Alta velocidade (Assassin, Spider)
* Alto dano (Berserker, Mage)
* Alto HP (Minotaur, Dragonling)

Os inimigos escalam com o nível do jogador, mantendo o desafio constante.

---

## Como executar

1. Instale as dependências:

```
npm install prompt-sync
```

2. Execute o jogo:

```
node index.js
```

---

## Possíveis melhorias futuras

* Sistema de habilidades
* Efeitos de status (veneno, stun, etc.)
* Classes de personagem
* Sistema de inventário
* Mapa explorável (dungeon em grid)
* Chefes especiais

---

## Conclusão

Este projeto evolui um simulador simples para um roguelike completo baseado em turnos, com progressão infinita e foco em tomada de decisão estratégica.

Cada partida é diferente devido aos elementos aleatórios, incentivando múltiplas tentativas e diferentes estilos de jogo.
