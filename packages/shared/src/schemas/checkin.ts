import { z } from 'zod';

export const checkinSchema = z.object({
  id: z.string(),
  academiaId: z.string(),
  alunoId: z.string(),
  data: z.iso.date(),
  aulaId: z.string().nullable(),
});
export type Checkin = z.infer<typeof checkinSchema>;
