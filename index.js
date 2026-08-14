// Objetos dos personagens
const capitao = {
  nome: "Steve Rogers",
  codinome: "Capitão América",
  armaPrincipal: "Escudo americano",
  armaSecundaria: "",
  velocidade: 85,
  forca: 75,
  resistencia: 80,
  descricao: function () {
    return `Nome: ${this.nome}\nCodinome: ${this.codinome}\nArma: ${this.armaPrincipal}\nForça: ${this.forca}\nVelocidade: ${this.velocidade}\nResistência: ${this.resistencia}`;
  }
};

const homemDeFerro = {
  nome: "Tony Stark",
  codinome: "Homem de Ferro",
  armaPrincipal: "Armadura tecnológica",
  armaSecundaria: "Mísseis",
  velocidade: 90,
  forca: 85,
  resistencia: 80,
  descricao: function () {
    return `Nome: ${this.nome}\nCodinome: ${this.codinome}\nArma: ${this.armaPrincipal}\nForça: ${this.forca}\nVelocidade: ${this.velocidade}\nResistência: ${this.resistencia}`;
  }
};

const thor = {
  nome: "Thor Odinson",
  codinome: "Thor",
  armaPrincipal: "Mjolnir",
  armaSecundaria: "Tempestades",
  velocidade: 80,
  forca: 95,
  resistencia: 90,
  descricao: function () {
    return `Nome: ${this.nome}\nCodinome: ${this.codinome}\nArma: ${this.armaPrincipal}\nForça: ${this.forca}\nVelocidade: ${this.velocidade}\nResistência: ${this.resistencia}`;
  }
};

const hulk = {
  nome: "Bruce Banner",
  codinome: "Hulk",
  armaPrincipal: "Força bruta",
  armaSecundaria: "",
  velocidade: 70,
  forca: 100,
  resistencia: 95,
  descricao: function () {
    return `Nome: ${this.nome}\nCodinome: ${this.codinome}\nArma: ${this.armaPrincipal}\nForça: ${this.forca}\nVelocidade: ${this.velocidade}\nResistência: ${this.resistencia}`;
  }
};

const viuvaNegra = {
  nome: "Natasha Romanoff",
  codinome: "Viúva Negra",
  armaPrincipal: "Artes marciais",
  armaSecundaria: "Armas leves",
  velocidade: 90,
  forca: 70,
  resistencia: 75,
  descricao: function () {
    return `Nome: ${this.nome}\nCodinome: ${this.codinome}\nArma: ${this.armaPrincipal}\nForça: ${this.forca}\nVelocidade: ${this.velocidade}\nResistência: ${this.resistencia}`;
  }
};

const gaviaoArqueiro = {
  nome: "Clint Barton",
  codinome: "Gavião Arqueiro",
  armaPrincipal: "Arco e flechas",
  armaSecundaria: "Combate corpo a corpo",
  velocidade: 85,
  forca: 65,
  resistencia: 70,
  descricao: function () {
    return `Nome: ${this.nome}\nCodinome: ${this.codinome}\nArma: ${this.armaPrincipal}\nForça: ${this.forca}\nVelocidade: ${this.velocidade}\nResistência: ${this.resistencia}`;
  }
};

const thanos = {
  nome: "Thanos",
  codinome: "Titã Louco",
  armaPrincipal: "Manopla do Infinito",
  armaSecundaria: "Força bruta",
  velocidade: 75,
  forca: 98,
  resistencia: 95,
  descricao: function () {
    return `Nome: ${this.nome}\nCodinome: ${this.codinome}\nArma: ${this.armaPrincipal}\nForça: ${this.forca}\nVelocidade: ${this.velocidade}\nResistência: ${this.resistencia}`;
  }
};

// Array com todos os personagens
const personagens = [capitao, homemDeFerro, thor, hulk, viuvaNegra, gaviaoArqueiro, thanos];

// Comparação entre personagens
for (let i = 0; i < personagens.length; i++) {
  for (let j = i + 1; j < personagens.length; j++) {
    let p1 = personagens[i];
    let p2 = personagens[j];

    console.log("Comparando:");
    console.log(p1.descricao());
    console.log(p2.descricao());

    // Comparar atributos
    console.log("Resultado da comparação:");
    console.log(p1.codinome + " vs " + p2.codinome);

    if (p1.forca > p2.forca) console.log(p1.codinome + " vence em Força!");
    else if (p2.forca > p1.forca) console.log(p2.codinome + " vence em Força!");

    if (p1.velocidade > p2.velocidade) console.log(p1.codinome + " vence em Velocidade!");
    else if (p2.velocidade > p1.velocidade) console.log(p2.codinome + " vence em Velocidade!");

    if (p1.resistencia > p2.resistencia) console.log(p1.codinome + " vence em Resistência!");
    else if (p2.resistencia > p1.resistencia) console.log(p2.codinome + " vence em Resistência!");

    console.log("---------------------------------------------------");
  }
}
