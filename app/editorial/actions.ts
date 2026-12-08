"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requirePermission } from "@/lib/auth-guard";
import prisma from "@/lib/prisma";

const articleSchema = z.object({
  headline: z.string().trim().min(1).max(160),
  summary: z.string().trim().min(1).max(500),
  content: z.string().trim().min(1).max(30000),
  category: z.string().trim().min(1).max(80),
});

export async function saveArticle(id: string | null, formData: FormData) {
  await requirePermission({
    news: id ? ["update", "publish"] : ["create", "publish"],
  });
  const parsed = articleSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success)
    return { error: "Complete every field within its character limit." };

  if (id) {
    const result = await prisma.article.updateMany({
      where: { id },
      data: parsed.data,
    });
    if (!result.count) return { error: "This article no longer exists." };
  } else {
    await prisma.article.create({ data: parsed.data });
  }

  revalidatePath("/");
  revalidatePath("/editorial");
  return { message: id ? "Changes saved." : "Draft created." };
}

export async function setPublished(id: string, published: boolean) {
  await requirePermission({ news: ["publish"] });
  await prisma.article.updateMany({
    where: { id, publishedAt: published ? null : { not: null } },
    data: { publishedAt: published ? new Date() : null },
  });
  revalidatePath("/");
  revalidatePath("/editorial");
}

export async function deleteDraft(id: string) {
  await requirePermission({ news: ["delete"] });
  await prisma.article.deleteMany({ where: { id, publishedAt: null } });
  revalidatePath("/editorial");
}
