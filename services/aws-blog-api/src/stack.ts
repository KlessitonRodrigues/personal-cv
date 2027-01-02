import './config/dotenv'; // sort-imports-ignore

import * as cdk from 'aws-cdk-lib';
import * as gateway from 'aws-cdk-lib/aws-apigateway';

import * as blogLambdas from './aws/lambdas/blog/blog.lambda';

import { resourceNames } from './constants/resources';
import dotenv from './constants/dotenv';
import { BlogAPIGateway } from './aws/gateway/blog.gateway';
import { BlogTable } from './aws/dynamodb/blog.table';
import { SwaggerCloudFront } from './aws/cloudfront/swagger.cloudfront';
import { addCorsPreflight } from './utils/aws';
import { environment } from './utils/lambda';

export class NodeTemplateStack extends cdk.Stack {
  constructor(scope: cdk.App, props?: cdk.StackProps) {
    super(scope, dotenv.STACK_NAME, props);

    // DynamoDB
    const blogTable = new BlogTable(this);

    // Log Group
    const logGroup = new cdk.aws_logs.LogGroup(this, resourceNames.logGroup, {
      logGroupName: resourceNames.logGroup,
      retention: cdk.aws_logs.RetentionDays.ONE_WEEK,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // Lambda Functions
    const env: environment = {
      STACK_NAME: dotenv.STACK_NAME,
      BLOG_TABLE_NAME: dotenv.BLOG_TABLE_NAME,
      PASS_KEY: dotenv.PASS_KEY,
    };

    const getBlogsLambda = new blogLambdas.GetBlogsLambda(this, env, logGroup);
    const createBlogLambda = new blogLambdas.CreateBlogLambda(this, env, logGroup);
    const getBlogLambda = new blogLambdas.GetBlogLambda(this, env, logGroup);
    const updateBlogLambda = new blogLambdas.UpdateBlogLambda(this, env, logGroup);
    const deleteBlogLambda = new blogLambdas.DeleteBlogLambda(this, env, logGroup);

    // API Gateway
    const blogApi = new BlogAPIGateway(this);

    // API Routes
    // /blog?search=&page=
    const blogRoute = blogApi.root.addResource('blog');
    blogRoute.addMethod('GET', new gateway.LambdaIntegration(getBlogsLambda));
    blogRoute.addMethod('POST', new gateway.LambdaIntegration(createBlogLambda));
    // /blog/{id}
    const blogIdRoute = blogRoute.addResource('{id}');
    blogIdRoute.addMethod('GET', new gateway.LambdaIntegration(getBlogLambda));
    blogIdRoute.addMethod('PUT', new gateway.LambdaIntegration(updateBlogLambda));
    blogIdRoute.addMethod('DELETE', new gateway.LambdaIntegration(deleteBlogLambda));

    // Permissions
    blogTable.table.grantReadWriteData(getBlogsLambda);
    blogTable.table.grantReadWriteData(createBlogLambda);
    blogTable.table.grantReadWriteData(getBlogLambda);
    blogTable.table.grantReadWriteData(updateBlogLambda);
    blogTable.table.grantReadWriteData(deleteBlogLambda);

    // API Preflight
    addCorsPreflight(blogRoute);
    addCorsPreflight(blogIdRoute);

    // Swagger CloudFront
    new SwaggerCloudFront(this);
  }
}

const app = new cdk.App();

new NodeTemplateStack(app);
