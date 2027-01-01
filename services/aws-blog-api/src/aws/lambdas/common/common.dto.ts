import { z } from 'zod';

import { createZodDto } from '../../../utils/utils';

export class SuccessDto extends createZodDto(
  z.object({
    message: z.string(),
    code: z.string().optional(),
    data: z.any().optional(),
  }),
) {}

export class ErrorDto extends createZodDto(
  z.object({
    message: z.string(),
    code: z.string().optional(),
    details: z.any().optional(),
  }),
) {}
