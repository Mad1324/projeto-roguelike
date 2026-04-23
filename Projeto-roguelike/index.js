const prompt = require("prompt-sync")({ sigint: true });

// ==========================
// CLASSES
// ==========================
const classes = {
  1: {
    name: "Guerreiro",
    stats: { hp: 120, mana: 20, attack: 10, defense: 8, agility: 3, intelligence: 2 }
  },
  2: {
    name: "Ladino",
    stats: { hp: 90, mana: 25, attack: 7, defense: 4, agility: 10, intelligence: 3 }
  },
  3: {
    name: "Mago",
    stats: { hp: 80, mana: 50, attack: 4, defense: 3, agility: 4, intelligence: 10 }
  },
  4: {
    name: "Arqueiro",
    stats: { hp: 100, mana: 25, attack: 8, defense: 4, agility: 8, intelligence: 4 }
  }
};

// ==========================
// MAGIC
// ==========================
const allSpells = [
  // ===== DANO =====
  { name: "Faísca", level: 1, cost: 3, power: 1, type: "damage" },
  { name: "Bola de Fogo", level: 2, cost: 5, power: 1.5, type: "damage" },
  { name: "Gelo", level: 2, cost: 5, power: 1.4, type: "damage" },
  { name: "Raio", level: 3, cost: 7, power: 2, type: "damage" },
  { name: "Explosao Arcana", level: 4, cost: 10, power: 2.5, type: "damage" },
  { name: "Tempestade", level: 5, cost: 15, power: 3, type: "damage" },

  // ===== BUFF =====
  { name: "Forca Arcana", level: 1, cost: 4, type: "buff", effect: "attack", value: 3 },
  { name: "Pele de Pedra", level: 2, cost: 5, type: "buff", effect: "defense", value: 4 },
  { name: "Velocidade", level: 2, cost: 5, type: "buff", effect: "agility", value: 4 },
  { name: "Mente Clara", level: 3, cost: 6, type: "buff", effect: "intelligence", value: 5 },

  // ===== DEBUFF =====
  { name: "Fraqueza", level: 1, cost: 4, type: "debuff", effect: "attack", value: 3 },
  { name: "Quebrar Armadura", level: 2, cost: 5, type: "debuff", effect: "defense", value: 4 },
  { name: "Lentidao", level: 2, cost: 5, type: "debuff", effect: "agility", value: 4 },
  { name: "Confusao", level: 3, cost: 6, type: "debuff", effect: "attack", value: 5 }
];

// ==========================
// PLAYER
// ==========================
class Player {
  constructor(classId) {
    const base = classes[classId].stats;

    this.className = classes[classId].name;

    this.hp = base.hp;
    this.maxHp = base.hp;

    this.mana = base.mana;
    this.maxMana = base.mana;

    this.attack = base.attack;
    this.defense = base.defense;
    this.agility = base.agility;
    this.intelligence = base.intelligence;
    this.luck = 1;

    this.level = 1;
    this.xp = 1;
    this.xpToLevel = 2;

    this.spells = [allSpells[0]];
  }
}

// ==========================
// CLASS CHOICE
// ==========================
function chooseClass() {
  console.log("\nEscolha sua classe:");
  console.log("1 - Guerreiro");
  console.log("2 - Ladino");
  console.log("3 - Mago");
  console.log("4 - Arqueiro");

  let choice = prompt("> ");
  if (!classes[choice]) choice = "1";

  return choice;
}

// ==========================
// ENEMIES
// ==========================
const enemiesData = [
  // ===== NIVEL 1 =====
  { name: "Goblin", level: 1, hp: 30, attack: 6, defense: 2, agility: 6 },
  { name: "Slime", level: 1, hp: 40, attack: 4, defense: 5, agility: 1 },
  { name: "Bandit", level: 1, hp: 30, attack: 8, defense: 3, agility: 7 },
  { name: "Rato Gigante", level: 1, hp: 25, attack: 5, defense: 2, agility: 8 },
  { name: "Morcego", level: 1, hp: 20, attack: 4, defense: 1, agility: 10 },
  { name: "Zumbi", level: 1, hp: 50, attack: 5, defense: 6, agility: 1 },

  // ===== NIVEL 2 =====
  { name: "Orc", level: 2, hp: 50, attack: 10, defense: 5, agility: 2 },
  { name: "Aranha Gigante", level: 2, hp: 35, attack: 7, defense: 3, agility: 9 },
  { name: "Esqueleto", level: 2, hp: 40, attack: 8, defense: 4, agility: 4 },
  { name: "Caçador", level: 2, hp: 35, attack: 9, defense: 3, agility: 7 },
  { name: "Ladrão Sombrio", level: 2, hp: 30, attack: 10, defense: 2, agility: 10 },
  { name: "Mago Aprendiz", level: 2, hp: 25, attack: 12, defense: 2, agility: 3 },

  // ===== NIVEL 3 =====
  { name: "Cavaleiro", level: 3, hp: 60, attack: 8, defense: 10, agility: 2 },
  { name: "Vampiro", level: 3, hp: 45, attack: 9, defense: 5, agility: 8 },
  { name: "Lobisomem", level: 3, hp: 60, attack: 12, defense: 4, agility: 7 },
  { name: "Assassino", level: 3, hp: 35, attack: 11, defense: 3, agility: 10 },
  { name: "Elemental de Fogo", level: 3, hp: 50, attack: 13, defense: 4, agility: 5 },
  { name: "Elemental de Gelo", level: 3, hp: 55, attack: 10, defense: 6, agility: 3 },

  // ===== NIVEL 4 =====
  { name: "Demônio", level: 4, hp: 70, attack: 14, defense: 6, agility: 4 },
  { name: "Bruxo", level: 4, hp: 40, attack: 15, defense: 3, agility: 4 },
  { name: "Guardião", level: 4, hp: 80, attack: 10, defense: 12, agility: 1 },
  { name: "Dragão Jovem", level: 4, hp: 90, attack: 16, defense: 8, agility: 3 },
  { name: "Cavaleiro Negro", level: 4, hp: 75, attack: 13, defense: 9, agility: 3 },

  // ===== NIVEL 5 =====
  { name: "Dragão", level: 5, hp: 120, attack: 20, defense: 10, agility: 5 },
  { name: "Lich", level: 5, hp: 60, attack: 22, defense: 5, agility: 4 },
  { name: "Titã", level: 5, hp: 150, attack: 18, defense: 12, agility: 2 },
  { name: "Anjo Caído", level: 5, hp: 100, attack: 17, defense: 9, agility: 6 },
  { name: "Devorador de Almas", level: 5, hp: 80, attack: 21, defense: 6, agility: 7 }
];

class Enemy {
  constructor(level) {
    let pool = enemiesData.filter(e => e.level === level);
    if (pool.length === 0) pool = enemiesData;

    const base = pool[Math.floor(Math.random() * pool.length)];

    this.name = base.name;
    this.level = base.level;
    this.hp = base.hp;
    this.attack = base.attack;
    this.defense = base.defense;
    this.agility = base.agility;
  }
}

// ==========================
// BATTLE PHASE
// ==========================

function battle(player) {
  const enemy = new Enemy(player.level);

  console.log(`\nInimigo: ${enemy.name}`);

  while (enemy.hp > 0 && player.hp > 0) {
    console.log("\n1 atacar | 2 magia");

    const choice = prompt("> ");

    if (choice == "1") {
      let dmg = Math.floor(player.attack * (20 / (20 + enemy.defense)));
      enemy.hp -= dmg;
      console.log(`Dano: ${dmg}`);
    }

    if (choice == "2") {
      console.log("Magias:");
      player.spells.forEach((s, i) =>
        console.log(`${i + 1} - ${s.name} (custo ${s.cost})`)
      );

      const spell = player.spells[prompt("> ") - 1];

      if (spell && player.mana >= spell.cost) {
  player.mana -= spell.cost;

  // ======================
  // DANO
  // ======================
  if (spell.type === "damage") {
    let dmg = Math.floor(
      player.intelligence * spell.power * (1 + player.level * 0.3)
    );

    enemy.hp -= dmg;
    console.log(`Magia causou ${dmg}`);
  }

  else if (spell.type === "buff") {
    player[spell.effect] += spell.value;
    console.log(`Seu ${spell.effect} aumentou em ${spell.value}`);
  }

  else if (spell.type === "debuff") {
    enemy[spell.effect] -= spell.value;
    if (enemy[spell.effect] < 0) enemy[spell.effect] = 0;

    console.log(`Inimigo perdeu ${spell.value} de ${spell.effect}`);
  }
}
}

    if (enemy.hp > 0) {
      let dmg = Math.floor(enemy.attack * (20 / (20 + player.defense)));
      player.hp -= dmg;
      console.log(`Recebeu ${dmg}`);
    }
  }

  if (player.hp > 0) {
    player.xp += 2;
    console.log("Vitoria");
  } else {
    console.log("Derrota");
  }
}

// ==========================
// LEARN MAGIC
// ==========================
function learnSpell(player) {
  const available = allSpells.filter(
    s =>
      s.level <= player.level &&
      !player.spells.find(ps => ps.name === s.name)
  );

  if (available.length === 0) {
    console.log("Nenhuma magia nova disponivel.");
    return;
  }

  console.log("\nMagias disponiveis:");
  available.forEach((s, i) =>
    console.log(`${i + 1} - ${s.name} (Nivel ${s.level}, custo ${s.cost})`)
  );

  const input = prompt("> ");
  const choice = parseInt(input);

  if (isNaN(choice) || choice < 1 || choice > available.length) {
    console.log("Escolha invalida.");
    return;
  }

  const spell = available[choice - 1];

  player.spells.push(spell);

  console.log(`Voce aprendeu ${spell.name}.`);
}

// ==========================
// LOOT PHASE
// ==========================
function lootPhase(player) {
  console.log("\n=== LOOT ===");

  const item = generateItem(player.level);

  console.log(`Voce encontrou: ${item.name}`);

  console.log("\n1 - Pegar");
  console.log("2 - Ignorar");

  const choice = prompt("> ");

  if (choice != "1") {
    console.log("Voce ignorou o item.");
    return;
  }

  // ==========================
// ITEM GENERATION (CORREÇÃO)
// ==========================
function generateItem(level) {
  const types = ["weapon", "armor", "relic", "spell"];
  const type = types[Math.floor(Math.random() * types.length)];

  const scale = 1 + level * 0.5;

  // ======================
  // RELIQUIAS
  // ======================
  if (type === "relic") {
    const relics = [
      { name: "Amuleto de Forca", effect: p => p.attack += 2 * scale },
      { name: "Escudo Antigo", effect: p => p.defense += 2 * scale },
      { name: "Botas do Vento", effect: p => p.agility += 2 * scale },
      { name: "Orbe Arcano", effect: p => p.intelligence += 2 * scale },

      { name: "Coracao Vital", effect: p => {
        p.maxHp += 10 * scale;
        p.hp = p.maxHp;
      }},

      { name: "Cristal de Mana", effect: p => {
        p.maxMana += 10 * scale;
        p.mana = p.maxMana;
      }},

      { name: "Reliquia do Caos", effect: p => {
        p.attack += 1 * scale;
        p.agility += 1 * scale;
        p.intelligence += 1 * scale;
      }}
    ];

    const relic = relics[Math.floor(Math.random() * relics.length)];

    return {
      type: "relic",
      name: relic.name,
      apply: relic.effect
    };
  }

  // ======================
  // SPELL
  // ======================
  if (type === "spell") {
    const spell = allSpells[Math.floor(Math.random() * allSpells.length)];

    return {
      type: "spell",
      name: `Tomo de ${spell.name}`,
      spell
    };
  }

  // ======================
  // ARMAS VARIADAS
  // ======================
  if (type === "weapon") {
    const weapons = [
      { name: "Espada", attack: 3 },
      { name: "Machado", attack: 5 },
      { name: "Adaga", attack: 2, agility: 2 },
      { name: "Arco", attack: 3, agility: 2 },
      { name: "Besta", attack: 4 },
      { name: "Cajado", intelligence: 3 },
      { name: "Grimorio", intelligence: 4 }
    ];

    const base = weapons[Math.floor(Math.random() * weapons.length)];

    return {
      type: "weapon",
      name: base.name,
      attack: Math.floor((base.attack || 0) * scale),
      agility: Math.floor((base.agility || 0) * scale),
      intelligence: Math.floor((base.intelligence || 0) * scale)
    };
  }

  // ======================
  // ARMADURA
  // ======================
  return {
    type: "armor",
    name: "Armadura",
    defense: Math.floor(4 * scale)
  };
}};

// ==========================
// REST PHASE
// ==========================
function restPhase(player) {
  console.log("\n=== DESCANSO ===");
  console.log(`HP: ${player.hp}/${player.maxHp}`);
  console.log(`MP: ${player.mana}/${player.maxMana}`);

  console.log("\nEscolha uma ação:");
  console.log("1 - Descansar (recupera HP e MP)");
  console.log("2 - Treinar Ataque");
  console.log("3 - Treinar Defesa");
  console.log("4 - Treinar Agilidade");
  console.log("5 - Treinar Inteligencia");
  console.log("6 - Aprender Magia");

  const choice = prompt("> ");

  if (choice == "1") {
    player.hp = player.maxHp;
    player.mana = player.maxMana;
    console.log("Voce descansou e recuperou tudo.");
  }

  if (choice == "2") {
    player.attack++;
    console.log("Ataque aumentado.");
  }

  if (choice == "3") {
    player.defense++;
    console.log("Defesa aumentada.");
  }

  if (choice == "4") {
    player.agility++;
    console.log("Agilidade aumentada.");
  }

  if (choice == "5") {
    player.intelligence++;
    console.log("Inteligencia aumentada.");
  }

  if (choice == "6") {
    learnSpell(player);
  }
}

// ==========================
// LOOP
// ==========================
function gameLoop() {
  while (true) {
    const player = new Player(chooseClass());

    while (player.hp > 0) {
      restPhase(player);
      battle(player);

      if (player.hp <= 0) break;

      lootPhase(player);
    }

    if (prompt("Jogar novamente? 1 sim / 2 nao > ") != "1") break;
  }
}

gameLoop();