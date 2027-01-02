import { apiMessage } from '../../../constants/apiMessages';
import dotenv from '../../../constants/dotenv';
import {
  APIGatewayHandler,
  badRequest,
  createResponse,
  internalError,
} from '../../../utils/lambda';
import { ErrorDto, SuccessDto } from '../common/common.dto';
import { CreateBlogDto, ListBlogsQueryDto, UpdateBlogDto } from './blog.dto';
import { BlogModel } from './blog.model';

const blogModel = new BlogModel();

const getId = (event: any) => event?.pathParameters?.id as string | undefined;

const hasValidPassKey = (event: any, body: any) => {
  const headers: Record<string, string> = event?.headers ?? {};
  const headerEntry = Object.entries(headers).find(([key]) => key.toLowerCase() === 'x-pass-key');
  const providedKey = headerEntry?.[1] || body?.passKey;
  return Boolean(dotenv.PASS_KEY && providedKey && providedKey === dotenv.PASS_KEY);
};

const unauthorized = () =>
  createResponse(401, ErrorDto.create({ message: apiMessage.UNAUTHORIZED }));

export const getBlogsService: APIGatewayHandler = async event => {
  try {
    const dtoResult = ListBlogsQueryDto.schema.safeParse(event?.queryStringParameters ?? {});
    if (!dtoResult.success) return badRequest(dtoResult.error.flatten());

    const { search, page, pageSize } = dtoResult.data;
    const query = search.trim().toLowerCase();
    const posts = await blogModel.findAll();

    const filtered = query
      ? posts.filter(post =>
          `${post.name} ${post.category} ${post.url}`.toLowerCase().includes(query),
        )
      : posts;

    const total = filtered.length;
    const totalPages = total === 0 ? 0 : Math.ceil(total / pageSize);
    const start = (page - 1) * pageSize;

    return createResponse(200, {
      items: filtered.slice(start, start + pageSize),
      page,
      pageSize,
      total,
      totalPages,
    });
  } catch (err: any) {
    return internalError(err);
  }
};

export const createBlogService: APIGatewayHandler = async event => {
  try {
    const body = JSON.parse(event.body || '{}');
    if (!hasValidPassKey(event, body)) return unauthorized();

    const dtoResult = CreateBlogDto.schema.safeParse(body);
    if (!dtoResult.success) return badRequest(dtoResult.error.flatten());

    const post = await blogModel.create(dtoResult.data);
    return createResponse(201, post);
  } catch (err: any) {
    return internalError(err);
  }
};

export const getBlogService: APIGatewayHandler = async event => {
  try {
    const id = getId(event);
    if (!id) return badRequest({ message: 'Missing id' });

    const post = await blogModel.findById(id);
    if (!post) return createResponse(404, ErrorDto.create({ message: apiMessage.NOT_FOUND }));

    return createResponse(200, post);
  } catch (err: any) {
    return internalError(err);
  }
};

export const updateBlogService: APIGatewayHandler = async event => {
  try {
    const id = getId(event);
    if (!id) return badRequest({ message: 'Missing id' });

    const body = JSON.parse(event.body || '{}');
    if (!hasValidPassKey(event, body)) return unauthorized();

    const dtoResult = UpdateBlogDto.schema.safeParse(body);
    if (!dtoResult.success) return badRequest(dtoResult.error.flatten());
    if (Object.keys(dtoResult.data).length === 0) {
      return badRequest({ message: 'At least one field is required' });
    }

    const post = await blogModel.update(id, dtoResult.data);
    if (!post) return createResponse(404, ErrorDto.create({ message: apiMessage.NOT_FOUND }));

    return createResponse(200, post);
  } catch (err: any) {
    return internalError(err);
  }
};

export const deleteBlogService: APIGatewayHandler = async event => {
  try {
    const id = getId(event);
    if (!id) return badRequest({ message: 'Missing id' });

    const body = JSON.parse(event.body || '{}');
    if (!hasValidPassKey(event, body)) return unauthorized();

    const deleted = await blogModel.delete(id);
    if (!deleted) return createResponse(404, ErrorDto.create({ message: apiMessage.NOT_FOUND }));

    return createResponse(200, SuccessDto.create({ message: apiMessage.DELETED_SUCCESSFULLY }));
  } catch (err: any) {
    return internalError(err);
  }
};
