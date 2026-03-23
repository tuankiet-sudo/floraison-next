"use client";

import { useState, useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import { Bold, Italic, Heading1, Heading2, List, ListOrdered, ImageIcon } from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (val: string) => void;
}

export function RichTextEditor({ value, onChange }: RichTextEditorProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Image,
    ],
    content: value,
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm max-w-none focus:outline-none min-h-[400px] p-6 bg-surface text-primary rounded-b-xl border border-outline-variant/30 font-body',
      },
    },
  });

  if (!isMounted || !editor) {
    return (
      <div className="flex flex-col w-full shadow-sm rounded-xl overflow-hidden">
        <div className="h-12 bg-secondary/10 border border-b-0 border-outline-variant/30 rounded-t-xl animate-pulse" />
        <div className="min-h-[400px] p-6 bg-surface border border-outline-variant/30 rounded-b-xl animate-pulse" />
      </div>
    );
  }

  const addImage = () => {
    const url = window.prompt('URL ẢNH (Image URL):');
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  return (
    <div className="flex flex-col w-full shadow-sm rounded-xl overflow-hidden">
      <div className="flex flex-wrap items-center gap-1 p-2 bg-secondary/10 border border-b-0 border-outline-variant/30 rounded-t-xl">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`p-2 rounded hover:bg-secondary/20 transition-colors ${editor.isActive('bold') ? 'bg-secondary/30 text-primary' : 'text-secondary'}`}
          title="Bold"
        >
          <Bold className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`p-2 rounded hover:bg-secondary/20 transition-colors ${editor.isActive('italic') ? 'bg-secondary/30 text-primary' : 'text-secondary'}`}
          title="Italic"
        >
          <Italic className="w-4 h-4" />
        </button>
        
        <div className="w-px h-5 bg-outline-variant/30 mx-2" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={`p-2 rounded hover:bg-secondary/20 transition-colors ${editor.isActive('heading', { level: 1 }) ? 'bg-secondary/30 text-primary' : 'text-secondary'}`}
          title="Heading 1"
        >
          <Heading1 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`p-2 rounded hover:bg-secondary/20 transition-colors ${editor.isActive('heading', { level: 2 }) ? 'bg-secondary/30 text-primary' : 'text-secondary'}`}
          title="Heading 2"
        >
          <Heading2 className="w-4 h-4" />
        </button>
        
        <div className="w-px h-5 bg-outline-variant/30 mx-2" />
        
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`p-2 rounded hover:bg-secondary/20 transition-colors ${editor.isActive('bulletList') ? 'bg-secondary/30 text-primary' : 'text-secondary'}`}
          title="Bullet List"
        >
          <List className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`p-2 rounded hover:bg-secondary/20 transition-colors ${editor.isActive('orderedList') ? 'bg-secondary/30 text-primary' : 'text-secondary'}`}
          title="Numbered List"
        >
          <ListOrdered className="w-4 h-4" />
        </button>
        
        <div className="w-px h-5 bg-outline-variant/30 mx-2" />

        <button
          type="button"
          onClick={addImage}
          className="p-2 rounded hover:bg-secondary/20 transition-colors text-secondary"
          title="Insert Image"
        >
          <ImageIcon className="w-4 h-4" />
        </button>
      </div>
      
      <EditorContent editor={editor} />
      
      <style jsx global>{`
        .ProseMirror p.is-editor-empty:first-child::before {
          content: attr(data-placeholder);
          float: left;
          color: #adb5bd;
          pointer-events: none;
          height: 0;
        }
        .ProseMirror img {
          max-width: 100%;
          height: auto;
          border-radius: 0.5rem;
          margin: 1.5rem 0;
        }
        .ProseMirror h1 { font-family: var(--font-display); font-size: 2.25rem; font-weight: 500; margin-top: 2rem; margin-bottom: 1rem; }
        .ProseMirror h2 { font-family: var(--font-display); font-size: 1.5rem; font-weight: 500; margin-top: 1.5rem; margin-bottom: 0.75rem; }
        .ProseMirror ul { list-style-type: disc; padding-left: 1.5rem; margin-bottom: 1rem; }
        .ProseMirror ol { list-style-type: decimal; padding-left: 1.5rem; margin-bottom: 1rem; }
      `}</style>
    </div>
  );
}
