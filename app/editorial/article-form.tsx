"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { saveArticle } from "./actions";

type ArticleFields = {
  id: string;
  headline: string;
  summary: string;
  content: string;
  category: string;
};

type FormState = { error?: string; message?: string };

export function ArticleForm({ article }: { article?: ArticleFields }) {
  const [state, action, pending] = useActionState<FormState, FormData>(
    async (_previous, formData) => saveArticle(article?.id ?? null, formData),
    {}
  );

  return (
    <form action={action} className="grid gap-3">
      <label className="grid gap-1">
        Headline
        <Input
          name="headline"
          defaultValue={article?.headline}
          maxLength={160}
          required
        />
      </label>
      <label className="grid gap-1">
        Category
        <Input
          name="category"
          defaultValue={article?.category}
          maxLength={80}
          required
        />
      </label>
      <label className="grid gap-1">
        Summary
        <Textarea
          name="summary"
          defaultValue={article?.summary}
          maxLength={500}
          required
        />
      </label>
      <label className="grid gap-1">
        Article body
        <Textarea
          name="content"
          defaultValue={article?.content}
          maxLength={30000}
          rows={8}
          required
        />
      </label>
      <Button type="submit" disabled={pending} className="justify-self-start">
        {article ? "Save changes" : "Create draft"}
      </Button>
      {state.error && <p role="alert">{state.error}</p>}
      {state.message && <p role="status">{state.message}</p>}
    </form>
  );
}
