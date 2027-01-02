import { z } from 'zod';

import { createZodDto } from '../../../utils/utils';

export const blogSchema = {
  name: z.string().min(1).max(200),
  category: z.string().min(1).max(100),
  url: z.string().min(1).max(200),
  content: z.string().min(1).max(350000),
  icon: z.string().min(1).max(100),
};

export class CreateBlogDto extends createZodDto(z.object(blogSchema)) {}

export class UpdateBlogDto extends createZodDto(
  z.object({
    name: blogSchema.name.optional(),
    category: blogSchema.category.optional(),
    url: blogSchema.url.optional(),
    content: blogSchema.content.optional(),
    icon: blogSchema.icon.optional(),
  }),
) {}

export class ListBlogsQueryDto extends createZodDto(
  z.object({
    search: z.string().optional().default(''),
    page: z.coerce.number().int().min(1).default(1),
    pageSize: z.coerce.number().int().min(1).max(100).default(10),
  }),
) {}
