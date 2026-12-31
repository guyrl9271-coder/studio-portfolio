
import { defineCollection, z } from "astro:content";

const workCollection = defineCollection({
    type: "content",
    schema: z.object({
        title: z.string(),
        category: z.string(),
        year: z.string(),
        nature: z.string(),

        // 대표 이미지
        image: z.string().optional(),
        imageAlt: z.string().default("작업물 이미지"),

        // 추가 갤러리 이미지
        images: z.array(
            z.object({
                src: z.string(),
                alt: z.string().optional(),
            })
        ).optional(),

        summary: z.string(),
        deliverables: z.array(z.string()).default([]),

        // 맞춤 제작 여부
        // 설정하지 않으면 기본적으로 false
        customizable: z.boolean().default(false),

        date: z.coerce.date().optional(),
    }),
});

export const collections = {
    work: workCollection,
};
