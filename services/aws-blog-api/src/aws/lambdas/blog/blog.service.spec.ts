import dotenv from '../../../constants/dotenv';
import { BlogModel, BlogPost } from './blog.model';
import {
  createBlogService,
  deleteBlogService,
  getBlogService,
  getBlogsService,
  updateBlogService,
} from './blog.service';

const originalPassKey = dotenv.PASS_KEY;

const post: BlogPost = {
  id: 'post-id',
  name: 'blog_javascript',
  category: 'blog_category_language',
  url: 'blog/javascript',
  content: '# JavaScript',
  icon: 'javascript',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

const parseBody = (response: any) => JSON.parse(response.body);

const event = (overrides: Record<string, any> = {}) => ({
  body: '{}',
  headers: {},
  pathParameters: {},
  queryStringParameters: {},
  ...overrides,
});

describe('Blog service', () => {
  beforeEach(() => {
    dotenv.PASS_KEY = 'test-pass-key';
    jest.spyOn(BlogModel.prototype, 'findAll').mockResolvedValue([]);
    jest.spyOn(BlogModel.prototype, 'findById').mockResolvedValue(null);
    jest.spyOn(BlogModel.prototype, 'create').mockResolvedValue(post);
    jest.spyOn(BlogModel.prototype, 'update').mockResolvedValue(null);
    jest.spyOn(BlogModel.prototype, 'delete').mockResolvedValue(false);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  afterAll(() => {
    dotenv.PASS_KEY = originalPassKey;
  });

  describe('getBlogsService', () => {
    it('returns paginated posts', async () => {
      const posts = [
        post,
        { ...post, id: 'post-2', name: 'blog_react', category: 'blog_category_framework' },
        { ...post, id: 'post-3', name: 'blog_sql' },
      ];
      jest.spyOn(BlogModel.prototype, 'findAll').mockResolvedValue(posts);

      const response = await getBlogsService(
        event({ queryStringParameters: { search: 'react', page: '1', pageSize: '1' } }),
      );
      const body = parseBody(response);

      expect(response.statusCode).toBe(200);
      expect(body.items).toHaveLength(1);
      expect(body.items[0].name).toBe('blog_react');
      expect(body.total).toBe(1);
      expect(body.page).toBe(1);
      expect(body.pageSize).toBe(1);
      expect(body.totalPages).toBe(1);
    });

    it('uses default pagination values', async () => {
      jest.spyOn(BlogModel.prototype, 'findAll').mockResolvedValue([post]);

      const response = await getBlogsService(event());
      const body = parseBody(response);

      expect(response.statusCode).toBe(200);
      expect(body.page).toBe(1);
      expect(body.pageSize).toBe(10);
      expect(body.total).toBe(1);
    });

    it('returns 400 for invalid page', async () => {
      const response = await getBlogsService(event({ queryStringParameters: { page: '0' } }));

      expect(response.statusCode).toBe(400);
    });
  });

  describe('createBlogService', () => {
    const input = {
      name: post.name,
      category: post.category,
      url: post.url,
      content: post.content,
      icon: post.icon,
    };

    it('returns 401 without a pass key', async () => {
      const response = await createBlogService(event({ body: JSON.stringify(input) }));

      expect(response.statusCode).toBe(401);
    });

    it('returns 401 with an invalid pass key', async () => {
      const response = await createBlogService(
        event({
          body: JSON.stringify(input),
          headers: { 'x-pass-key': 'wrong' },
        }),
      );

      expect(response.statusCode).toBe(401);
    });

    it('returns 400 for invalid body with a valid pass key', async () => {
      const response = await createBlogService(
        event({
          body: JSON.stringify({ name: '' }),
          headers: { 'x-pass-key': dotenv.PASS_KEY },
        }),
      );

      expect(response.statusCode).toBe(400);
    });

    it('returns 201 with a valid pass key header', async () => {
      const response = await createBlogService(
        event({
          body: JSON.stringify(input),
          headers: { 'x-pass-key': dotenv.PASS_KEY },
        }),
      );

      expect(response.statusCode).toBe(201);
      expect(parseBody(response)).toMatchObject(post);
    });

    it('accepts the pass key in the body', async () => {
      const response = await createBlogService(
        event({ body: JSON.stringify({ ...input, passKey: dotenv.PASS_KEY }) }),
      );

      expect(response.statusCode).toBe(201);
    });
  });

  describe('getBlogService', () => {
    it('returns 400 when id is missing', async () => {
      const response = await getBlogService(event());

      expect(response.statusCode).toBe(400);
    });

    it('returns 404 when post does not exist', async () => {
      const response = await getBlogService(event({ pathParameters: { id: 'missing-id' } }));

      expect(response.statusCode).toBe(404);
    });

    it('returns 200 with the post', async () => {
      jest.spyOn(BlogModel.prototype, 'findById').mockResolvedValue(post);

      const response = await getBlogService(event({ pathParameters: { id: post.id } }));

      expect(response.statusCode).toBe(200);
      expect(parseBody(response)).toMatchObject(post);
    });
  });

  describe('updateBlogService', () => {
    it('returns 401 without a pass key', async () => {
      const response = await updateBlogService(
        event({
          pathParameters: { id: post.id },
          body: JSON.stringify({ name: 'Updated' }),
        }),
      );

      expect(response.statusCode).toBe(401);
    });

    it('returns 400 when body is empty', async () => {
      const response = await updateBlogService(
        event({
          pathParameters: { id: post.id },
          body: JSON.stringify({}),
          headers: { 'x-pass-key': dotenv.PASS_KEY },
        }),
      );

      expect(response.statusCode).toBe(400);
    });

    it('returns 404 when post does not exist', async () => {
      const response = await updateBlogService(
        event({
          pathParameters: { id: post.id },
          body: JSON.stringify({ name: 'Updated' }),
          headers: { 'x-pass-key': dotenv.PASS_KEY },
        }),
      );

      expect(response.statusCode).toBe(404);
    });

    it('returns 200 with the updated post', async () => {
      const updatedPost = { ...post, name: 'Updated', updatedAt: '2026-01-02T00:00:00.000Z' };
      jest.spyOn(BlogModel.prototype, 'update').mockResolvedValue(updatedPost);

      const response = await updateBlogService(
        event({
          pathParameters: { id: post.id },
          body: JSON.stringify({ name: 'Updated' }),
          headers: { 'x-pass-key': dotenv.PASS_KEY },
        }),
      );

      expect(response.statusCode).toBe(200);
      expect(parseBody(response)).toMatchObject(updatedPost);
    });
  });

  describe('deleteBlogService', () => {
    it('returns 401 without a pass key', async () => {
      const response = await deleteBlogService(event({ pathParameters: { id: post.id } }));

      expect(response.statusCode).toBe(401);
    });

    it('returns 401 with an invalid pass key', async () => {
      const response = await deleteBlogService(
        event({
          pathParameters: { id: post.id },
          headers: { 'x-pass-key': 'wrong' },
        }),
      );

      expect(response.statusCode).toBe(401);
    });

    it('returns 404 when post does not exist', async () => {
      const response = await deleteBlogService(
        event({
          pathParameters: { id: post.id },
          headers: { 'x-pass-key': dotenv.PASS_KEY },
        }),
      );

      expect(response.statusCode).toBe(404);
    });

    it('returns 200 when post is deleted', async () => {
      jest.spyOn(BlogModel.prototype, 'delete').mockResolvedValue(true);

      const response = await deleteBlogService(
        event({
          pathParameters: { id: post.id },
          headers: { 'x-pass-key': dotenv.PASS_KEY },
        }),
      );

      expect(response.statusCode).toBe(200);
      expect(parseBody(response)).toMatchObject({ message: 'Deleted successfully' });
    });
  });
});
