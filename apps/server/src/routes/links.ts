import { z } from 'zod';
import { FastifyInstance } from 'fastify';
import { ZodTypeProvider } from 'fastify-type-provider-zod';
import { db } from '../db';
import { links } from '../db/schema';
import { eq, desc } from 'drizzle-orm';
import crypto from 'crypto';

export async function linksRoutes(fastify: FastifyInstance) {
  const server = fastify.withTypeProvider<ZodTypeProvider>();

  server.post(
    '/api/links',
    {
      schema: {
        body: z.object({
          originalUrl: z.string().url(),
          code: z.string().min(3).regex(/^[a-zA-Z0-9_-]+$/, 'Invalid shortcode format').optional(),
        }),
      },
    },
    async (request, reply) => {
      const { originalUrl, code } = request.body;
      const linkCode = code || crypto.randomUUID().slice(0, 8);

      try {
        const [link] = await db
          .insert(links)
          .values({
            originalUrl,
            code: linkCode,
          })
          .returning();

        return reply.status(201).send(link);
      } catch (err: any) {
        if (err.code === '23505') { // Postgres unique violation error code
          return reply.status(409).send({ message: 'Code already exists' });
        }
        throw err;
      }
    }
  );

  server.get(
    '/api/links',
    async (request, reply) => {
      const allLinks = await db.select().from(links).orderBy(desc(links.createdAt));
      return reply.send(allLinks);
    }
  );

  server.delete(
    '/api/links/:code',
    {
      schema: {
        params: z.object({
          code: z.string(),
        }),
      },
    },
    async (request, reply) => {
      const { code } = request.params;
      await db.delete(links).where(eq(links.code, code));
      return reply.status(204).send();
    }
  );
}
