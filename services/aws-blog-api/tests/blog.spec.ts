import '../src/config/dotenv'; // sort-imports-ignore

import axios from 'axios';
import { randomUUID } from 'crypto';

import dotenv from '../src/constants/dotenv';

const baseURL = dotenv.TEST_API_URL;
const passKey = dotenv.PASS_KEY;
const api = axios.create({ baseURL, validateStatus: () => true });

const testId = randomUUID().replace(/-/g, '');
const payload = {
  name: `test_${testId}`,
  category: 'test_category',
  url: `blog/test-${testId}`,
  content: `# Test ${testId}`,
  icon: 'notebook',
};

let postId: string | undefined;

describe('Blog API integration', () => {
  afterAll(async () => {
    if (postId) {
      await api.delete(`/blog/${postId}`, { headers: { 'x-pass-key': passKey } });
    }
  });

  it('GET /blog returns paginated posts', async () => {
    const response = await api.get('/blog', { params: { page: 1 } });

    expect(response.status).toBe(200);
    expect(Array.isArray(response.data.items)).toBe(true);
    expect(response.data.page).toBe(1);
  });

  it('POST /blog requires a pass key', async () => {
    const response = await api.post('/blog', payload);

    expect(response.status).toBe(401);
  });

  it('POST /blog validates the body with a valid pass key', async () => {
    const response = await api.post('/blog', { name: '' }, { headers: { 'x-pass-key': passKey } });

    expect(response.status).toBe(400);
  });

  it('POST /blog creates a post', async () => {
    const response = await api.post('/blog', payload, {
      headers: { 'x-pass-key': passKey },
    });

    expect(response.status).toBe(201);
    expect(response.data).toMatchObject(payload);
    expect(response.data.id).toBeDefined();
    postId = response.data.id;
  });

  it('GET /blog supports search', async () => {
    const response = await api.get('/blog', { params: { search: testId, page: 1 } });

    expect(response.status).toBe(200);
    expect(response.data.items).toHaveLength(1);
    expect(response.data.items[0].id).toBe(postId);
  });

  it('GET /blog/{id} returns the post', async () => {
    const response = await api.get(`/blog/${postId}`);

    expect(response.status).toBe(200);
    expect(response.data.id).toBe(postId);
  });

  it('PUT /blog/{id} requires a pass key', async () => {
    const response = await api.put(`/blog/${postId}`, { name: 'Updated name' });

    expect(response.status).toBe(401);
  });

  it('PUT /blog/{id} updates the post', async () => {
    const response = await api.put(
      `/blog/${postId}`,
      { name: 'Updated name' },
      { headers: { 'x-pass-key': passKey } },
    );

    expect(response.status).toBe(200);
    expect(response.data.name).toBe('Updated name');
  });

  it('DELETE /blog/{id} requires a pass key', async () => {
    const response = await api.delete(`/blog/${postId}`);

    expect(response.status).toBe(401);
  });

  it('DELETE /blog/{id} removes the post', async () => {
    const deletedId = postId;
    const response = await api.delete(`/blog/${postId}`, {
      headers: { 'x-pass-key': passKey },
    });

    expect(response.status).toBe(200);
    expect(response.data.message).toBe('Deleted successfully');
    postId = undefined;

    const deletedResponse = await api.get(`/blog/${deletedId}`);
    expect(deletedResponse.status).toBe(404);
  });
});
