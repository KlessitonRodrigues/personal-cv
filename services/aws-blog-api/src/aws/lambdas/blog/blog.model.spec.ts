import {
  DeleteCommand,
  GetCommand,
  PutCommand,
  ScanCommand,
  UpdateCommand,
} from '@aws-sdk/lib-dynamodb';

import { docClient } from '../../../config/dynamoDb';
import { BlogModel, BlogPost } from './blog.model';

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

describe('BlogModel', () => {
  const model = new BlogModel();
  let sendMock: jest.SpyInstance;

  beforeEach(() => {
    sendMock = jest.spyOn(docClient, 'send').mockResolvedValue({} as never);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('findAll gathers all scan pages', async () => {
    sendMock
      .mockResolvedValueOnce({ Items: [post], LastEvaluatedKey: { id: post.id } } as never)
      .mockResolvedValueOnce({
        Items: [{ ...post, id: 'post-2' }],
      } as never);

    const result = await model.findAll();

    expect(result).toHaveLength(2);
    expect(sendMock).toHaveBeenCalledTimes(2);
    expect(sendMock.mock.calls[0][0]).toBeInstanceOf(ScanCommand);
  });

  it('findById returns a post or null', async () => {
    sendMock.mockResolvedValueOnce({ Item: post } as never);
    await expect(model.findById(post.id)).resolves.toEqual(post);
    expect(sendMock.mock.calls[0][0]).toBeInstanceOf(GetCommand);

    sendMock.mockResolvedValueOnce({} as never);
    await expect(model.findById('missing')).resolves.toBeNull();
  });

  it('create stores a new post with generated id and timestamps', async () => {
    const result = await model.create({
      name: post.name,
      category: post.category,
      url: post.url,
      content: post.content,
      icon: post.icon,
    });

    expect(result.id).toBeDefined();
    expect(result.createdAt).toBeDefined();
    expect(result.updatedAt).toBeDefined();
    expect(sendMock.mock.calls[0][0]).toBeInstanceOf(PutCommand);
  });

  it('update returns the updated post', async () => {
    sendMock.mockResolvedValueOnce({ Attributes: { ...post, name: 'Updated' } } as never);

    const result = await model.update(post.id, { name: 'Updated' });

    expect(result?.name).toBe('Updated');
    expect(sendMock.mock.calls[0][0]).toBeInstanceOf(UpdateCommand);
  });

  it('update returns null when the post does not exist', async () => {
    sendMock.mockRejectedValueOnce({ name: 'ConditionalCheckFailedException' } as never);

    await expect(model.update(post.id, { name: 'Updated' })).resolves.toBeNull();
  });

  it('delete returns whether an item was removed', async () => {
    sendMock.mockResolvedValueOnce({ Attributes: post } as never);
    await expect(model.delete(post.id)).resolves.toBe(true);
    expect(sendMock.mock.calls[0][0]).toBeInstanceOf(DeleteCommand);

    sendMock.mockResolvedValueOnce({} as never);
    await expect(model.delete(post.id)).resolves.toBe(false);
  });
});
