import { defineCollection, z } from "astro:content";

const workCollection = defineCollection({
    type: "content",
    schema: z.object({
        title: z.string(),
        category: z.string(),
        year: z.string(),
        nature: z.string(),
        image: z.string().optional(),
        imageAlt: z.string().default("작업물 이미지"),
        summary: z.string(),
        deliverables: z.array(z.string()).default([]),
        date: z.coerce.date().optional(),
    }),
});

export const collections = {
    work: workCollection,
};