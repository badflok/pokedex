const pokemons = [
  {
    "id": 1,
    "name": "bulbasaur",
    "height": 0.7,
    "weight": 6.9,
    "types": [
      "grass",
      "poison"
    ],
    "stats": {
      "hp": 45,
      "attack": 49,
      "defense": 49,
      "speed": 45
    }
  },
  {
    "id": 2,
    "name": "ivysaur",
    "height": 1.0,
    "weight": 13.0,
    "types": [
      "grass",
      "poison"
    ],
    "stats": {
      "hp": 60,
      "attack": 62,
      "defense": 63,
      "speed": 60
    }
  },
  {
    "id": 3,
    "name": "venusaur",
    "height": 2.0,
    "weight": 100.0,
    "types": [
      "grass",
      "poison"
    ],
    "stats": {
      "hp": 80,
      "attack": 82,
      "defense": 83,
      "speed": 80
    }
  },
  {
    "id": 4,
    "name": "charmander",
    "height": 0.6,
    "weight": 8.5,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 39,
      "attack": 52,
      "defense": 43,
      "speed": 65
    }
  },
  {
    "id": 5,
    "name": "charmeleon",
    "height": 1.1,
    "weight": 19.0,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 58,
      "attack": 64,
      "defense": 58,
      "speed": 80
    }
  },
  {
    "id": 6,
    "name": "charizard",
    "height": 1.7,
    "weight": 90.5,
    "types": [
      "fire",
      "flying"
    ],
    "stats": {
      "hp": 78,
      "attack": 84,
      "defense": 78,
      "speed": 100
    }
  },
  {
    "id": 7,
    "name": "squirtle",
    "height": 0.5,
    "weight": 9.0,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 44,
      "attack": 48,
      "defense": 65,
      "speed": 43
    }
  },
  {
    "id": 8,
    "name": "wartortle",
    "height": 1.0,
    "weight": 22.5,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 59,
      "attack": 63,
      "defense": 80,
      "speed": 58
    }
  },
  {
    "id": 9,
    "name": "blastoise",
    "height": 1.6,
    "weight": 85.5,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 79,
      "attack": 83,
      "defense": 100,
      "speed": 78
    }
  },
  {
    "id": 10,
    "name": "caterpie",
    "height": 0.3,
    "weight": 2.9,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 45,
      "attack": 30,
      "defense": 35,
      "speed": 45
    }
  },
  {
    "id": 11,
    "name": "metapod",
    "height": 0.7,
    "weight": 9.9,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 50,
      "attack": 20,
      "defense": 55,
      "speed": 30
    }
  },
  {
    "id": 12,
    "name": "butterfree",
    "height": 1.1,
    "weight": 32.0,
    "types": [
      "bug",
      "flying"
    ],
    "stats": {
      "hp": 60,
      "attack": 45,
      "defense": 50,
      "speed": 70
    }
  },
  {
    "id": 13,
    "name": "weedle",
    "height": 0.3,
    "weight": 3.2,
    "types": [
      "bug",
      "poison"
    ],
    "stats": {
      "hp": 40,
      "attack": 35,
      "defense": 30,
      "speed": 50
    }
  },
  {
    "id": 14,
    "name": "kakuna",
    "height": 0.6,
    "weight": 10.0,
    "types": [
      "bug",
      "poison"
    ],
    "stats": {
      "hp": 45,
      "attack": 25,
      "defense": 50,
      "speed": 35
    }
  },
  {
    "id": 15,
    "name": "beedrill",
    "height": 1.0,
    "weight": 29.5,
    "types": [
      "bug",
      "poison"
    ],
    "stats": {
      "hp": 65,
      "attack": 90,
      "defense": 40,
      "speed": 75
    }
  },
  {
    "id": 16,
    "name": "pidgey",
    "height": 0.3,
    "weight": 1.8,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 40,
      "attack": 45,
      "defense": 40,
      "speed": 56
    }
  },
  {
    "id": 17,
    "name": "pidgeotto",
    "height": 1.1,
    "weight": 30.0,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 63,
      "attack": 60,
      "defense": 55,
      "speed": 71
    }
  },
  {
    "id": 18,
    "name": "pidgeot",
    "height": 1.5,
    "weight": 39.5,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 83,
      "attack": 80,
      "defense": 75,
      "speed": 101
    }
  },
  {
    "id": 19,
    "name": "rattata",
    "height": 0.3,
    "weight": 3.5,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 30,
      "attack": 56,
      "defense": 35,
      "speed": 72
    }
  },
  {
    "id": 20,
    "name": "raticate",
    "height": 0.7,
    "weight": 18.5,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 55,
      "attack": 81,
      "defense": 60,
      "speed": 97
    }
  },
  {
    "id": 21,
    "name": "spearow",
    "height": 0.3,
    "weight": 2.0,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 40,
      "attack": 60,
      "defense": 30,
      "speed": 70
    }
  },
  {
    "id": 22,
    "name": "fearow",
    "height": 1.2,
    "weight": 38.0,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 65,
      "attack": 90,
      "defense": 65,
      "speed": 100
    }
  },
  {
    "id": 23,
    "name": "ekans",
    "height": 2.0,
    "weight": 6.9,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 35,
      "attack": 60,
      "defense": 44,
      "speed": 55
    }
  },
  {
    "id": 24,
    "name": "arbok",
    "height": 3.5,
    "weight": 65.0,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 60,
      "attack": 95,
      "defense": 69,
      "speed": 80
    }
  },
  {
    "id": 25,
    "name": "pikachu",
    "height": 0.4,
    "weight": 6.0,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 35,
      "attack": 55,
      "defense": 40,
      "speed": 90
    }
  },
  {
    "id": 26,
    "name": "raichu",
    "height": 0.8,
    "weight": 30.0,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 60,
      "attack": 90,
      "defense": 55,
      "speed": 110
    }
  },
  {
    "id": 27,
    "name": "sandshrew",
    "height": 0.6,
    "weight": 12.0,
    "types": [
      "ground"
    ],
    "stats": {
      "hp": 50,
      "attack": 75,
      "defense": 85,
      "speed": 40
    }
  },
  {
    "id": 28,
    "name": "sandslash",
    "height": 1.0,
    "weight": 29.5,
    "types": [
      "ground"
    ],
    "stats": {
      "hp": 75,
      "attack": 100,
      "defense": 110,
      "speed": 65
    }
  },
  {
    "id": 29,
    "name": "nidoran-f",
    "height": 0.4,
    "weight": 7.0,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 55,
      "attack": 47,
      "defense": 52,
      "speed": 41
    }
  },
  {
    "id": 30,
    "name": "nidorina",
    "height": 0.8,
    "weight": 20.0,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 70,
      "attack": 62,
      "defense": 67,
      "speed": 56
    }
  }
];

export default pokemons;