import { FastifyInstance } from 'fastify';
import { db } from '../db';
import { links } from '../db/schema';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { env } from '../env';
import crypto from 'crypto';

const s3 = new S3Client({
  region: 'auto',
  endpoint: `https://${env.CLOUDFLARE_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: env.CLOUDFLARE_ACCESS_KEY_ID || "",
    secretAccessKey: env.CLOUDFLARE_SECRET_ACCESS_KEY || "",
  },
});

export async function exportRoutes(fastify: FastifyInstance) {
  fastify.post('/api/links/export', async (request, reply) => {
    const allLinks = await db.select().from(links);

    const header = ['originalUrl', 'code', 'accessCount', 'createdAt'].join(',');
    const rows = allLinks.map((link) => {
      // Escape quotes in originalUrl by replacing " with "" just in case
      const safeOriginalUrl = link.originalUrl.replace(/"/g, '""');
      return `"${safeOriginalUrl}","${link.code}","${link.accessCount}","${link.createdAt.toISOString()}"`;
    });
    const csvData = [header, ...rows].join('\n');

    const fileName = `${crypto.randomUUID()}.csv`;

    await s3.send(
      new PutObjectCommand({
        Bucket: env.CLOUDFLARE_BUCKET,
        Key: fileName,
        Body: csvData,
        ContentType: 'text/csv',
      })
    );

    const fileUrl = `${env.CLOUDFLARE_PUBLIC_URL}/${fileName}`;

    return reply.status(201).send({ url: fileUrl });
  });
}
