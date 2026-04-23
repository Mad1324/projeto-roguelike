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
  { name: "Faísca", level: 1, cost: 3, power: 1 },
  { name: "Bola de Fogo", level: 2, cost: 5, power: 1.5 },
  { name: "Gelo", level: 2, cost: 5, power: 1.4 },
  { name: "Raio", level: 3, cost: 7, power: 2 },
  { name: "Explosao Arcana", level: 4, cost: 10, power: 2.5 },
  { name: "Tempestade", level: 5, cost: 15, power: 3 }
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

        let dmg = Math.floor(
          player.intelligence * spell.power * (1 + player.level * 0.3)
        );

        enemy.hp -= dmg;

        console.log(`Magia causou ${dmg}`);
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
    console.log(`${i + 1} - ${s.name} (Nivel ${s.level})`)
  );

  const choice = prompt("> ");
  const spell = available[choice - 1];

  if (spell) {
    player.spells.push(spell);
    console.log(`Aprendeu ${spell.name}`);
  }
}

// ==========================
// LOOT PHASE
// ==========================
function generateItem(level) {
  const types = ["weapon", "armor", "relic", "spell"];
  const type = types[Math.floor(Math.random() * types.length)];

  if (type === "spell") {
    const spell = allSpells[Math.floor(Math.random() * allSpells.length)];

    return {
      type: "spell",
      name: `Tomo de ${spell.name}`,
      spell
    };
  }

  return {
    type: "relic",
    stat: "attack",
    value: 1 + level
  };
}

function lootPhase(player) {
  const item = generateItem(player.level);

  console.log(`Item: ${item.name || item.type}`);

  if (prompt("1 pegar / 2 ignorar > ") == "1") {
    if (item.type === "spell") {
      if (item.spell.level <= player.level) {
        player.spells.push(item.spell);
        console.log(`Aprendeu ${item.spell.name}`);
      } else {
        console.log("Magia muito forte para seu nivel.");
      }
    }

    if (item.type === "relic") {
      player[item.stat] += item.value;
    }
  }
}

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