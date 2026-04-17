import { test, expect } from '../fixtures/secretFixture';

const POST_URL = 'https://jsonplaceholder.typicode.com/posts';

const payload = {
  title: 'Test Post',
  body: 'This is a test post body.',
  userId: 1,
};

test.describe('Posts API Tests', () => {
  test('POST /posts - should create a new post', { annotation: { type: 'API', description: 'Validate post creation' } }, async ({ request, logSecret }) => {
    const startTime = Date.now();
    const response = await request.post(POST_URL, { data: payload });
    const responseTime = Date.now() - startTime;

    expect(response.status()).toBe(201);
    expect(responseTime).toBeLessThan(10000);

    const body = await response.json();
    expect(typeof body.id).toBe('number');
    expect(body).toHaveProperty('title', payload.title);
    expect(body).toHaveProperty('body', payload.body);
    expect(body).toHaveProperty('userId', payload.userId);

    console.log(`Test finished at: ${new Date().toISOString()}`);
  });
});
