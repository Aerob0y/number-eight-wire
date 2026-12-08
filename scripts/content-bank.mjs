// Every question bank the game can serve, for content checks.
import { QUESTIONS } from '../src/data.js';
import { EASY_NZ_QUESTIONS, TRAVEL_QUESTIONS } from '../src/travel-data.js';

export const ALL_QUESTIONS = [...QUESTIONS, ...EASY_NZ_QUESTIONS, ...TRAVEL_QUESTIONS];
