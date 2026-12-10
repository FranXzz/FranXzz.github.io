import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

/** Texto traducido: español e inglés obligatorios; portugués opcional (si falta, se muestra en español). */
const localized = z.object({ es: z.string().min(1), en: z.string().min(1), pt: z.string().min(1).optional() });

/**
 * Proyectos del portfolio. Se leen de src/data/projects.json.
 * El orden del archivo es el orden en el que se muestran.
 * Si un campo no cumple este esquema, `npm run build` falla y dice cuál es.
 */
const projects = defineCollection({
  loader: file('src/data/projects.json'),
  schema: z.object({
    id: z.string().regex(/^[a-z0-9-]+$/, 'usa minúsculas, números y guiones'),
    title: z.string(),
    type: z.enum(['game', 'app', 'web', 'tool']),
    status: z.enum(['completed', 'in-progress']).default('completed'),
    featured: z.boolean().default(false),
    year: z.number().int().optional(),
    description: localized,
    image: z.string(),
    imageAlt: localized,
    tech: z.array(z.string()).min(1),
    links: z
      .object({
        code: z.url().optional(),
        demo: z.url().optional(),
        video: z.url().optional(),
        website: z.url().optional(),
      })
      .default({}),
  }),
});

export const collections = { projects };
