import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    granja: defineCollection({
      label: 'Catálogo y equipo de ejemplo',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string(),
        productos: z.array(z.object({
          id: z.number(),
          section: z.enum(['animales', 'cultivos', 'productos']),
          name: z.string(),
          category: z.string(),
          quantity: z.number(),
          unit: z.string(),
          amount: z.number(),
          image: fields.image(),
        })),
        equipo: z.array(z.object({
          id: z.number(),
          name: z.string(),
          category: z.string(),
          description: fields.textarea(),
        })),
      }),
    }),
  },
})
