import officialAnimalCrossing from '../assets/images/official_animal_crossing.jpg';
import officialAstroBot from '../assets/images/official_astro_bot.jpg';
import officialCeleste from '../assets/images/official_celeste.jpg';
import officialCyberpunk2077 from '../assets/images/official_cyberpunk_2077.jpg';
import officialDoom from '../assets/images/official_doom.jpg';
import officialEldenRing from '../assets/images/official_elden_ring.jpg';
import officialGodOfWar from '../assets/images/official_god_of_war.jpg';
import officialHades from '../assets/images/official_hades.jpg';
import officialHollowKnight from '../assets/images/official_hollow_knight.jpg';
import officialMetroidPrime from '../assets/images/official_metroid_prime.jpg';
import officialMinecraft from '../assets/images/official_minecraft.jpg';
import officialPokemonPlatinum from '../assets/images/official_pokemon_platinum.png';
import officialWitcher3 from '../assets/images/official_witcher_3.jpg';
import officialZeldaBotw from '../assets/images/official_zelda_botw.jpg';
import officialZeldaOcarina from '../assets/images/official_zelda_ocarina.jpg';
import type { Game } from '../types';

export const INITIAL_GAMES: Game[] = [
  {
    id: 'minecraft',
    name: 'Minecraft',
    genre: 'Sandbox',
    platform: 'Multiplataforma',
    year: 2011,
    cover: officialMinecraft,
    status: 'pendiente',
  },
  {
    id: 'hollow-knight',
    name: 'Hollow Knight',
    genre: 'Metroidvania',
    platform: 'Multiplataforma',
    year: 2017,
    cover: officialHollowKnight,
    status: 'pendiente',
  },
  {
    id: 'elden-ring',
    name: 'Elden Ring',
    genre: 'RPG',
    platform: 'PC / Consolas',
    year: 2022,
    cover: officialEldenRing,
    status: 'pendiente',
  },
  {
    id: 'metroid-prime',
    name: 'Metroid Prime',
    genre: 'Acción / Aventura',
    platform: 'Nintendo Switch',
    year: 2002,
    cover: officialMetroidPrime,
    status: 'pendiente',
  },
  {
    id: 'zelda-ocarina',
    name: 'The Legend of Zelda: Ocarina of Time',
    genre: 'Aventura',
    platform: 'Nintendo Switch',
    year: 1998,
    cover: officialZeldaOcarina,
    status: 'pendiente',
  },
  {
    id: 'zelda-botw',
    name: 'The Legend of Zelda: Breath of the Wild',
    genre: 'Aventura',
    platform: 'Nintendo Switch',
    year: 2017,
    cover: officialZeldaBotw,
    status: 'pendiente',
  },
  {
    id: 'doom',
    name: 'Doom',
    genre: 'Shooter',
    platform: 'PC / Consolas',
    year: 2016,
    cover: officialDoom,
    status: 'pendiente',
  },
  {
    id: 'god-of-war',
    name: 'God of War',
    genre: 'Acción / Aventura',
    platform: 'PlayStation / PC',
    year: 2018,
    cover: officialGodOfWar,
    status: 'pendiente',
  },
  {
    id: 'animal-crossing',
    name: 'Animal Crossing: New Horizons',
    genre: 'Simulación',
    platform: 'Nintendo Switch',
    year: 2020,
    cover: officialAnimalCrossing,
    status: 'pendiente',
  },
  {
    id: 'pokemon-platinum',
    name: 'Pokémon Platinum',
    genre: 'RPG',
    platform: 'Nintendo DS',
    year: 2008,
    cover: officialPokemonPlatinum,
    status: 'pendiente',
  },
  {
    id: 'astro-bot',
    name: 'Astro Bot',
    genre: 'Plataformas',
    platform: 'PlayStation 5',
    year: 2024,
    cover: officialAstroBot,
    status: 'pendiente',
  },
  {
    id: 'witcher-3',
    name: 'The Witcher 3: Wild Hunt',
    genre: 'RPG',
    platform: 'PC / Consolas',
    year: 2015,
    cover: officialWitcher3,
    status: 'pendiente',
  },
  {
    id: 'hades',
    name: 'Hades',
    genre: 'Roguelike',
    platform: 'Multiplataforma',
    year: 2020,
    cover: officialHades,
    status: 'pendiente',
  },
  {
    id: 'celeste',
    name: 'Celeste',
    genre: 'Plataformas',
    platform: 'Multiplataforma',
    year: 2018,
    cover: officialCeleste,
    status: 'pendiente',
  },
  {
    id: 'cyberpunk-2077',
    name: 'Cyberpunk 2077',
    genre: 'RPG',
    platform: 'PC / Consolas',
    year: 2020,
    cover: officialCyberpunk2077,
    status: 'pendiente',
  },
];
