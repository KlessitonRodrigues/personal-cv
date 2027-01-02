import {
  DeleteCommand,
  GetCommand,
  PutCommand,
  ScanCommand,
  UpdateCommand,
} from '@aws-sdk/lib-dynamodb';
import * as crypto from 'crypto';

import { docClient } from '../../../config/dynamoDb';
import dotenv from '../../../constants/dotenv';

export type BlogPost = {
  id: string;
  name: string;
  category: string;
  url: string;
  content: string;
  icon: string;
  createdAt: string;
  updatedAt: string;
};

export type BlogPostInput = Pick<BlogPost, 'name' | 'category' | 'url' | 'content' | 'icon'>;
export type BlogPostUpdate = Partial<BlogPostInput>;

export class BlogModel {
  private readonly tableName = dotenv.BLOG_TABLE_NAME;

  public async findAll(): Promise<BlogPost[]> {
    const items: BlogPost[] = [];
    let exclusiveStartKey: Record<string, unknown> | undefined;

    do {
      const result = await docClient.send(
        new ScanCommand({
          TableName: this.tableName,
          ExclusiveStartKey: exclusiveStartKey,
        }),
      );
      items.push(...((result.Items ?? []) as BlogPost[]));
      exclusiveStartKey = result.LastEvaluatedKey;
    } while (exclusiveStartKey);

    return items;
  }

  public async findById(id: string): Promise<BlogPost | null> {
    const result = await docClient.send(
      new GetCommand({
        TableName: this.tableName,
        Key: { id },
      }),
    );

    return (result.Item as BlogPost | undefined) ?? null;
  }

  public async create(input: BlogPostInput): Promise<BlogPost> {
    const now = new Date().toISOString();
    const post: BlogPost = {
      id: crypto.randomUUID(),
      ...input,
      createdAt: now,
      updatedAt: now,
    };

    await docClient.send(
      new PutCommand({
        TableName: this.tableName,
        Item: post,
      }),
    );

    return post;
  }

  public async update(id: string, changes: BlogPostUpdate): Promise<BlogPost | null> {
    const names: Record<string, string> = { '#id': 'id', '#updatedAt': 'updatedAt' };
    const values: Record<string, unknown> = { ':updatedAt': new Date().toISOString() };
    const expressions = ['#updatedAt = :updatedAt'];

    Object.entries(changes).forEach(([key, value], index) => {
      if (value === undefined) return;
      names[`#field${index}`] = key;
      values[`:value${index}`] = value;
      expressions.push(`#field${index} = :value${index}`);
    });

    try {
      const result = await docClient.send(
        new UpdateCommand({
          TableName: this.tableName,
          Key: { id },
          UpdateExpression: `SET ${expressions.join(', ')}`,
          ConditionExpression: 'attribute_exists(#id)',
          ExpressionAttributeNames: names,
          ExpressionAttributeValues: values,
          ReturnValues: 'ALL_NEW',
        }),
      );

      return (result.Attributes as BlogPost | undefined) ?? null;
    } catch (error: any) {
      if (error?.name === 'ConditionalCheckFailedException') return null;
      throw error;
    }
  }

  public async delete(id: string): Promise<boolean> {
    const result = await docClient.send(
      new DeleteCommand({
        TableName: this.tableName,
        Key: { id },
        ReturnValues: 'ALL_OLD',
      }),
    );

    return Boolean(result.Attributes);
  }
}
