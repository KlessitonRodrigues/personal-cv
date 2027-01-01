import './config/dotenv'; // sort-imports-ignore

import * as blogService from './aws/lambdas/blog/blog.service';

import * as bodyparser from 'body-parser';
import { expressToLambdaEvent } from './utils/express';

const express = require('express');
const cors = require('cors');

const localRoutes = () => {
  const router = express.Router();
  router.get('/blog', expressToLambdaEvent(blogService.getBlogsService));
  router.post('/blog', expressToLambdaEvent(blogService.createBlogService));
  router.get('/blog/:id', expressToLambdaEvent(blogService.getBlogService));
  router.put('/blog/:id', expressToLambdaEvent(blogService.updateBlogService));
  router.delete('/blog/:id', expressToLambdaEvent(blogService.deleteBlogService));
  return router;
};

const localApi = async () => {
  const app = express();
  const routes = localRoutes();
  const port = 3005;

  app.use(bodyparser.urlencoded({ extended: false }));
  app.use(bodyparser.json());
  app.use(
    cors({
      credentials: true,
      origin: (_: any, callback: any) => callback(null, true),
    }),
  );
  app.use(routes);
  app.listen(port, () => console.log('Running at: http://localhost:' + port));
};

localApi();
