import * as cdk from 'aws-cdk-lib';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as nodeLambda from 'aws-cdk-lib/aws-lambda-nodejs';

import { lambdaPackages, resourceNames } from '../../../constants/resources';
import { environment } from '../../../utils/lambda';

const entry = __dirname + '/blog.service.ts';
const runtime = lambda.Runtime.NODEJS_22_X;
const timeout = cdk.Duration.seconds(10);

export class GetBlogsLambda extends nodeLambda.NodejsFunction {
  constructor(scope: cdk.Stack, environment: environment, logGroup?: cdk.aws_logs.LogGroup) {
    super(scope, resourceNames.getBlogsLambda, {
      runtime,
      timeout,
      entry,
      environment,
      logGroup,
      handler: 'getBlogsService',
      functionName: resourceNames.getBlogsLambda,
      bundling: { environment, nodeModules: lambdaPackages },
    });
  }
}

export class CreateBlogLambda extends nodeLambda.NodejsFunction {
  constructor(scope: cdk.Stack, environment: environment, logGroup?: cdk.aws_logs.LogGroup) {
    super(scope, resourceNames.createBlogLambda, {
      runtime,
      timeout,
      entry,
      environment,
      logGroup,
      handler: 'createBlogService',
      functionName: resourceNames.createBlogLambda,
      bundling: { environment, nodeModules: lambdaPackages },
    });
  }
}

export class GetBlogLambda extends nodeLambda.NodejsFunction {
  constructor(scope: cdk.Stack, environment: environment, logGroup?: cdk.aws_logs.LogGroup) {
    super(scope, resourceNames.getBlogLambda, {
      runtime,
      timeout,
      entry,
      environment,
      logGroup,
      handler: 'getBlogService',
      functionName: resourceNames.getBlogLambda,
      bundling: { environment, nodeModules: lambdaPackages },
    });
  }
}

export class UpdateBlogLambda extends nodeLambda.NodejsFunction {
  constructor(scope: cdk.Stack, environment: environment, logGroup?: cdk.aws_logs.LogGroup) {
    super(scope, resourceNames.updateBlogLambda, {
      runtime,
      timeout,
      entry,
      environment,
      logGroup,
      handler: 'updateBlogService',
      functionName: resourceNames.updateBlogLambda,
      bundling: { environment, nodeModules: lambdaPackages },
    });
  }
}

export class DeleteBlogLambda extends nodeLambda.NodejsFunction {
  constructor(scope: cdk.Stack, environment: environment, logGroup?: cdk.aws_logs.LogGroup) {
    super(scope, resourceNames.deleteBlogLambda, {
      runtime,
      timeout,
      entry,
      environment,
      logGroup,
      handler: 'deleteBlogService',
      functionName: resourceNames.deleteBlogLambda,
      bundling: { environment, nodeModules: lambdaPackages },
    });
  }
}
