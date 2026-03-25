"use client";

import css from "./NoteForm.module.css";
import { noteTags } from "../../types/note";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createNote, type CreateNoteBody } from "@/lib/api";
import { useId, useState } from "react";
import { useRouter } from "next/navigation";

type FormErrors = Partial<Record<keyof CreateNoteBody, string>>;

export default function NoteForm() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const [errors, setErrors] = useState<FormErrors>({});

  const handleCancel = () => router.back();

  const { mutate } = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      router.push("/notes/filter/all");
    },
  });

  const handleSubmit = (formData: FormData) => {
    const rawTitle = formData.get("title");
    const rawContent = formData.get("content");
    const rawTag = formData.get("tag");

    const title = typeof rawTitle === "string" ? rawTitle.trim() : "";
    const content = typeof rawContent === "string" ? rawContent.trim() : "";
    const tag = typeof rawTag === "string" ? rawTag : "";

    const newErrors: FormErrors = {};

    if (title.length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    }

    if (title.length > 50) {
      newErrors.title = "Title must be at most 50 characters";
    }

    if (content.length > 500) {
      newErrors.content = "Content must be at most 500 characters";
    }

    if (!tag) {
      newErrors.tag = "Please select a tag";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    mutate({
      title,
      content,
      tag: tag as CreateNoteBody["tag"],
    });
  };

  const id = useId();

  return (
    <form className={css.form} action={handleSubmit}>
      <div className={css.formGroup}>
        <label htmlFor={`${id}-title`}>Title</label>
        <input
          id={`${id}-title`}
          type="text"
          name="title"
          className={css.input}
          minLength={3}
          maxLength={50}
        />
        {errors.title && <span className={css.error}>{errors.title}</span>}
      </div>

      <div className={css.formGroup}>
        <label htmlFor={`${id}-content`}>Content</label>
        <textarea
          id={`${id}-content`}
          name="content"
          rows={8}
          className={css.textarea}
        />
        {errors.content && <span className={css.error}>{errors.content}</span>}
      </div>

      <div className={css.formGroup}>
        <label htmlFor={`${id}-tag`}>Tag</label>
        <select id={`${id}-tag`} name="tag" className={css.select} required>
          {noteTags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
          {errors.tag && <span className={css.error}>{errors.tag}</span>}
        </select>
      </div>

      <div className={css.actions}>
        <button
          type="button"
          className={css.cancelButton}
          onClick={handleCancel}
        >
          Cancel
        </button>
        <button type="submit" className={css.submitButton}>
          Create note
        </button>
      </div>
    </form>
  );
}
