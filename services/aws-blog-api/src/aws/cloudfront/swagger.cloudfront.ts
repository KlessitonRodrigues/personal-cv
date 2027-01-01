import * as cdk from 'aws-cdk-lib';
import * as cloudFront from 'aws-cdk-lib/aws-cloudfront';
import * as origins from 'aws-cdk-lib/aws-cloudfront-origins';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as s3Deploy from 'aws-cdk-lib/aws-s3-deployment';
import * as fs from 'fs';
import * as path from 'path';

import { resourceNames } from '../../constants/resources';

const swaggerYamlPath = path.resolve(__dirname, '../../../swagger-2.0.yaml');

const swaggerHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Personal Page Blog API</title>
    <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
    <script>
      window.onload = () => {
        window.ui = SwaggerUIBundle({
          url: '/swagger-2.0.yaml',
          dom_id: '#swagger-ui',
          deepLinking: true,
        });
      };
    </script>
  </body>
</html>
`;

export class SwaggerCloudFront {
  public readonly distribution: cloudFront.Distribution;

  constructor(scope: cdk.Stack) {
    const bucket = new s3.Bucket(scope, resourceNames.swaggerBucket, {
      bucketName: resourceNames.swaggerBucket,
      autoDeleteObjects: true,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    const originAccessIdentity = new cloudFront.OriginAccessIdentity(
      scope,
      resourceNames.swaggerOriginAccessIdentity,
    );
    bucket.grantRead(originAccessIdentity);

    this.distribution = new cloudFront.Distribution(scope, resourceNames.swaggerCloudFront, {
      defaultRootObject: 'index.html',
      defaultBehavior: {
        origin: origins.S3BucketOrigin.withOriginAccessIdentity(bucket, {
          originAccessIdentity,
        }),
        viewerProtocolPolicy: cloudFront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        compress: true,
      },
    });

    new s3Deploy.BucketDeployment(scope, resourceNames.swaggerBucketDeployment, {
      sources: [
        s3Deploy.Source.data('index.html', swaggerHtml),
        s3Deploy.Source.data('swagger-2.0.yaml', fs.readFileSync(swaggerYamlPath, 'utf8')),
      ],
      destinationBucket: bucket,
      distribution: this.distribution,
      distributionPaths: ['/*'],
    });

    new cdk.CfnOutput(scope, 'SwaggerUrl', {
      value: `https://${this.distribution.distributionDomainName}`,
    });
  }
}
