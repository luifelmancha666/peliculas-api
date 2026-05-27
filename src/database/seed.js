// src/database/seed.js
const Pelicula = require('../models/Pelicula');

const peliculasIniciales = [
  {
    title: 'Die Hard',
    year: 1988,
    director: 'John McTiernan',
    rating: 8.2,
    duration: 132,
    protagonist: 'Bruce Willis',
    franchise: null,
    description: 'Un policía solo contra terroristas en un rascacielos.',
  },
  {
    title: 'The Dark Knight',
    year: 2008,
    director: 'Christopher Nolan',
    rating: 9.0,
    duration: 152,
    protagonist: 'Christian Bale',
    franchise: 'Batman',
    description: 'Batman enfrenta al caótico Joker en Gotham City.',
  },
  {
    title: 'Mad Max: Fury Road',
    year: 2015,
    director: 'George Miller',
    rating: 8.1,
    duration: 120,
    protagonist: 'Tom Hardy',
    franchise: 'Mad Max',
    description: 'Una épica persecución por un mundo postapocalíptico.',
  },
  {
    title: 'John Wick',
    year: 2014,
    director: 'Chad Stahelski',
    rating: 7.4,
    duration: 101,
    protagonist: 'Keanu Reeves',
    franchise: 'John Wick',
    description: 'Un asesino retirado busca venganza por su perro.',
  },
  {
    title: 'Terminator 2: Judgment Day',
    year: 1991,
    director: 'James Cameron',
    rating: 8.6,
    duration: 137,
    protagonist: 'Arnold Schwarzenegger',
    franchise: 'Terminator',
    description: 'Un T-800 protege a John Connor de un T-1000.',
  },
  {
    title: 'Gladiator',
    year: 2000,
    director: 'Ridley Scott',
    rating: 8.5,
    duration: 155,
    protagonist: 'Russell Crowe',
    franchise: null,
    description: 'Un general romano traicionado busca venganza como gladiador.',
  },
  {
    title: 'The Matrix',
    year: 1999,
    director: 'The Wachowskis',
    rating: 8.7,
    duration: 136,
    protagonist: 'Keanu Reeves',
    franchise: 'Matrix',
    description: 'Un hacker descubre que el mundo es una simulación.',
  },
  {
    title: 'Mission: Impossible – Fallout',
    year: 2018,
    director: 'Christopher McQuarrie',
    rating: 7.7,
    duration: 147,
    protagonist: 'Tom Cruise',
    franchise: 'Mission: Impossible',
    description: 'Ethan Hunt en su misión más peligrosa.',
  },
  {
    title: 'Top Gun: Maverick',
    year: 2022,
    director: 'Joseph Kosinski',
    rating: 8.3,
    duration: 130,
    protagonist: 'Tom Cruise',
    franchise: 'Top Gun',
    description: 'Maverick regresa para entrenar a una nueva generación.',
  },
  {
    title: 'Avengers: Endgame',
    year: 2019,
    director: 'Russo Brothers',
    rating: 8.4,
    duration: 181,
    protagonist: 'Robert Downey Jr.',
    franchise: 'Avengers',
    description: 'Los héroes se unen para revertir el chasquido de Thanos.',
  },
];

const seed = async () => {
  const count = await Pelicula.count();
  if (count === 0) {
    await Pelicula.bulkCreate(peliculasIniciales);
    console.log(`✅ ${peliculasIniciales.length} películas insertadas en la base de datos.`);
  } else {
    console.log('ℹ️  La base de datos ya tiene datos. Seed omitido.');
  }
};

module.exports = seed;
