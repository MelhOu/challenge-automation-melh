import { test, expect } from '../fixtures/secretFixture';
import { readTestData } from '../helpers/excelReader';

const POKEMON_API = 'https://pokeapi.co/api/v2/pokemon';
const data = readTestData();

const validatePokemon = async (request: any, idOrName: number | string) => {
  const startTime = Date.now();
  const response = await request.get(`${POKEMON_API}/${idOrName}`);
  const responseTime = Date.now() - startTime;

  expect(response.status()).toBe(200);
  expect(responseTime).toBeLessThan(10000);

  const body = await response.json();
  expect(typeof body.id).toBe('number');
  expect(typeof body.name).toBe('string');
  expect(Array.isArray(body.abilities) && body.abilities.length).toBeTruthy();
  expect(Array.isArray(body.types) && body.types.length).toBeTruthy();
  expect(Array.isArray(body.stats) && body.stats.length).toBeTruthy();
  expect(body).toHaveProperty('base_experience');
  expect(body).toHaveProperty('height');
  expect(body).toHaveProperty('weight');

  console.log(`Test finished at: ${new Date().toISOString()}`);
};

test.describe('Pokemon API Tests', () => {
  data.forEach(({ id, name }) => {
    test(`GET pokemon by ID: ${id}`,
      { annotation: { type: 'API', description: `Validate pokemon with id ${id}` } },
      async ({ request, logSecret }) => {
        await validatePokemon(request, id);
      });

    test(`GET pokemon by Name: ${name}`,
      { annotation: { type: 'API', description: `Validate pokemon with name ${name}` } },
      async ({ request, logSecret }) => {
        await validatePokemon(request, name);
      });
  });
});
