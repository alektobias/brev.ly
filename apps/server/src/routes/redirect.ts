import { z } from 'zod';
import { FastifyInstance } from 'fastify';
import { ZodTypeProvider } from 'fastify-type-provider-zod';
import { db } from '../db';
import { links } from '../db/schema';
import { eq, sql } from 'drizzle-orm';

export async function redirectRoutes(fastify: FastifyInstance) {
  const server = fastify.withTypeProvider<ZodTypeProvider>();

  server.get(
    '/:code',
    {
      schema: {
        params: z.object({
          code: z.string(),
        }),
      },
    },
    async (request, reply) => {
      const { code } = request.params;

      const [link] = await db
        .update(links)
        .set({ accessCount: sql`${links.accessCount} + 1` })
        .where(eq(links.code, code))
        .returning();

      if (!link) {
        return reply.status(404).send({ message: 'Link not found' });
      }

      return reply.status(301).redirect(link.originalUrl);
    }
  );
}
