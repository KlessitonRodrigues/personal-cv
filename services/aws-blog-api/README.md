# AWS Blog API

Serverless blog API built with TypeScript, AWS CDK, API Gateway, Lambda, and DynamoDB.

## Stack

- DynamoDB table: `personal-page-blog-table`
- API Gateway REST API with `/blog` and `/blog/{id}`
- Five Lambda functions sharing `blog.service.ts`
- Local Express server on port `3005`

## Environment Variables

```dotenv
STACK_NAME=personal-page-blog
BLOG_TABLE_NAME=personal-page-blog-table
PASS_KEY=replace-with-a-secret-pass-key
AWS_REGION=us-east-1
TEST_API_URL=http://localhost:3005
```

## Endpoints

| Method | Path | Description |
| ------ | ---- | ----------- |
| GET | `/blog?search=&page=1` | List blog metadata with search and pagination |
| POST | `/blog` | Create a blog entry |
| GET | `/blog/{id}` | Get a blog entry by ID |
| PUT | `/blog/{id}` | Update a blog entry by ID |
| DELETE | `/blog/{id}` | Delete a blog entry by ID |

`POST /blog`, `PUT /blog/{id}` and `DELETE /blog/{id}` require the `PASS_KEY` value in the `x-pass-key` header (or as `passKey` in the request body).

Blog entries have the following fields:

```json
{
  "id": "uuid",
  "name": "blog_javascript",
  "category": "blog_category_language",
  "url": "blog/javascript",
  "content": "# JavaScript",
  "icon": "javascript",
  "createdAt": "2026-01-01T00:00:00.000Z",
  "updatedAt": "2026-01-01T00:00:00.000Z"
}
```

### List Response

```json
{
  "items": [],
  "page": 1,
  "pageSize": 10,
  "total": 0,
  "totalPages": 0
}
```

List query parameters:

- `search`: filters by `name`, `category`, and `url`
- `page`: 1-based page number, defaults to `1`
- `pageSize`: items per page, defaults to `10`, max `100`

## Commands

```bash
yarn dev              # local Express API
yarn test             # unit tests
yarn test:integration # integration tests against TEST_API_URL
yarn seed             # seed table with the existing blog list entries
yarn cdk-synt   # synthesize CDK stack
yarn cdk-deploy # deploy stack
yarn format     # format source
```

The local API runs from `src/local.api.ts`.

The complete API contract lives in [`swagger-2.0.yaml`](./swagger-2.0.yaml). Deployment publishes a Swagger UI page through CloudFront, exposed as the stack's `SwaggerUrl` output.
