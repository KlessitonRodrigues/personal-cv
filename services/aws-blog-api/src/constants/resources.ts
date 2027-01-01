import dotenv from './dotenv';

export const resourceNames = {
  blogTable: dotenv.BLOG_TABLE_NAME,
  blogAPIGateway: `${dotenv.STACK_NAME}-blog-api-gateway`,
  logGroup: `${dotenv.STACK_NAME}-log-group`,
  getBlogsLambda: `${dotenv.STACK_NAME}-get-blogs-lambda`,
  createBlogLambda: `${dotenv.STACK_NAME}-create-blog-lambda`,
  getBlogLambda: `${dotenv.STACK_NAME}-get-blog-lambda`,
  updateBlogLambda: `${dotenv.STACK_NAME}-update-blog-lambda`,
  deleteBlogLambda: `${dotenv.STACK_NAME}-delete-blog-lambda`,
};

export const lambdaPackages = ['zod'];

export const apiOrigins = ['http://localhost:3000', 'http://localhost:3001'];
