// Opdracht: Loops and objects
// Ik maak hier een klasse met 3 private properties
// Daarna maak ik 5 objecten en laat ik ze zien
// Daarna pas ik 2 properties aan met een loop

class GameCharacter {
  // 3 private properties
  #name;
  #health;
  #level;

  constructor(name, health, level) {
    this.#name = name;
    this.#health = health;
    this.#level = level;
  }

  // getters om de waardes op te halen
  getName() {
    return this.#name;
  }

  getHealth() {
    return this.#health;
  }

  getLevel() {
    return this.#level;
  }

  // setters om de waardes aan te passen
  setHealth(newHealth) {
    this.#health = newHealth;
  }

  setLevel(newLevel) {
    this.#level = newLevel;
  }

  // deze heb ik erbij gezet maar gebruik ik niet in de loop
  setName(newName) {
    this.#name = newName;
  }
}

// Hier maak ik een lijst met 5 objecten
let characters = [];
characters.push(new GameCharacter("Lynn", 100, 1));
characters.push(new GameCharacter("Tom", 85, 2));
characters.push(new GameCharacter("Sofia", 120, 1));
characters.push(new GameCharacter("Demi", 90, 3));
characters.push(new GameCharacter("Nazli", 75, 2));

// Overzicht laten zien
console.log("Alle characters voor de aanpassing:");

for (let i = 0; i < characters.length; i++) {
  let c = characters[i];
  console.log((i + 1) + ". Naam: " + c.getName() + " | Health: " + c.getHealth() + " | Level: " + c.getLevel());
}

// Loop die bij elk object 2 van de 3 properties aanpast
for (let i = 0; i < characters.length; i++) {
  let c = characters[i];

  // property 1 aanpassen: health wordt 15 minder
  let nieuweHealth = c.getHealth() - 15;
  c.setHealth(nieuweHealth);

  // property 2 aanpassen: level wordt 1 hoger
  let nieuwLevel = c.getLevel() + 1;
  c.setLevel(nieuwLevel);
}

// Overzicht opnieuw laten zien
console.log("Alle characters na de aanpassing:");

for (let i = 0; i < characters.length; i++) {
  let c = characters[i];
  console.log((i + 1) + ". Naam: " + c.getName() + " | Health: " + c.getHealth() + " | Level: " + c.getLevel());
}
