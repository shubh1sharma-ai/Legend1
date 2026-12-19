"use client";

import TextAlign from "@tiptap/extension-text-align";
import StarterKit from "@tiptap/starter-kit";
import { EditorContent, useEditor } from "@tiptap/react";
import { useEffect, useId } from "react";

function looksLikeHtml(value: string) {
  return /<[a-z][\s\S]*>/i.test(value.trim());
}

function plainToHtml(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "<p></p>";
  if (looksLikeHtml(trimmed)) return trimmed;
  return trimmed
    .split(/\n\n+/)
    .map((block) => `<p>${block.replace(/\n/g, "<br />")}</p>`)
    .join("");
}

type ToolbarButton = {
  label: string;
  active?: boolean;
  onClick: () => void;
};

function Toolbar({ buttons }: { buttons: ToolbarButton[] }) {
  return (
    <div
      role="toolbar"
      aria-label="Formatting"
      className="flex flex-wrap gap-2xs border-b border-rule bg-paper-2 px-sm py-xs"
    >
      {buttons.map((button) => (
        <button
          key={button.label}
          type="button"
          onClick={button.onClick}
          className={`rounded-card px-sm py-2xs text-xs font-medium transition-colors ${
            button.active
              ? "bg-accent text-accent-ink"
              : "text-ink-2 hover:bg-paper hover:text-ink"
          }`}
        >
          {button.label}
        </button>
      ))}
    </div>
  );
}

/**
 * Insight body editor — headings, lists, links, and paragraph alignment.
 */
export function RichTextEditor({
  name,
  defaultValue = "",
  label = "Body",
}: {
  name: string;
  defaultValue?: string;
  label?: string;
}) {
  const inputId = useId();
  const initialHtml = plainToHtml(defaultValue);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3] } }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
    ],
    content: initialHtml,
    editorProps: {
      attributes: {
        class:
          "prose-admin min-h-[16rem] max-w-none px-md py-sm text-sm leading-relaxed focus:outline-none",
      },
    },
  });

  // Keep hidden input in sync for multipart form submit.
  useEffect(() => {
    if (!editor) return;
    const sync = () => {
      const hidden = document.getElementById(inputId) as HTMLInputElement | null;
      if (hidden) hidden.value = editor.getHTML();
    };
    sync();
    editor.on("update", sync);
    return () => {
      editor.off("update", sync);
    };
  }, [editor, inputId]);

  if (!editor) {
    return (
      <textarea
        name={name}
        defaultValue={defaultValue}
        rows={16}
        className="w-full rounded-input border border-rule-strong bg-paper-3 px-md py-sm font-outlier text-sm"
      />
    );
  }

  return (
    <div>
      <label htmlFor={inputId} className="mb-2xs block text-xs font-medium text-ink">
        {label}
      </label>
      <div className="overflow-hidden rounded-input border border-rule-strong bg-paper-3">
        <Toolbar
          buttons={[
            {
              label: "Bold",
              active: editor.isActive("bold"),
              onClick: () => editor.chain().focus().toggleBold().run(),
            },
            {
              label: "Italic",
              active: editor.isActive("italic"),
              onClick: () => editor.chain().focus().toggleItalic().run(),
            },
            {
              label: "H2",
              active: editor.isActive("heading", { level: 2 }),
              onClick: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
            },
            {
              label: "List",
              active: editor.isActive("bulletList"),
              onClick: () => editor.chain().focus().toggleBulletList().run(),
            },
            {
              label: "Left",
              active: editor.isActive({ textAlign: "left" }),
              onClick: () => editor.chain().focus().setTextAlign("left").run(),
            },
            {
              label: "Center",
              active: editor.isActive({ textAlign: "center" }),
              onClick: () => editor.chain().focus().setTextAlign("center").run(),
            },
            {
              label: "Right",
              active: editor.isActive({ textAlign: "right" }),
              onClick: () => editor.chain().focus().setTextAlign("right").run(),
            },
            {
              label: "Justify",
              active: editor.isActive({ textAlign: "justify" }),
              onClick: () => editor.chain().focus().setTextAlign("justify").run(),
            },
          ]}
        />
        <EditorContent editor={editor} />
      </div>
      <input type="hidden" id={inputId} name={name} defaultValue={initialHtml} />
      <p className="mt-2xs text-xs text-ink-3">
        Use alignment for layout on the public article page. Plain-text articles saved before
        this editor still render normally.
      </p>
    </div>
  );
}