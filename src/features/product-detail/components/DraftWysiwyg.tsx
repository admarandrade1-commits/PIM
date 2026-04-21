import { useState, useEffect } from 'react';
import { Editor } from 'react-draft-wysiwyg';
import { EditorState, ContentState, convertToRaw } from 'draft-js';
import draftToHtml from 'draftjs-to-html';
import htmlToDraft from 'html-to-draftjs';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';

interface Props {
  value: string;
  onChange: (html: string) => void;
}

export default function DraftWysiwyg({ value, onChange }: Props) {
  const [editorState, setEditorState] = useState(() => {
    if (value) {
      const contentBlock = htmlToDraft(value);
      const contentState = ContentState.createFromBlockArray(contentBlock.contentBlocks);
      return EditorState.createWithContent(contentState);
    }
    return EditorState.createEmpty();
  });

  // Sync external value → editor
  useEffect(() => {
    if (!value && editorState.getCurrentContent().hasText()) {
      setEditorState(EditorState.createEmpty());
    } else if (value) {
      const contentBlock = htmlToDraft(value);
      const contentState = ContentState.createFromBlockArray(contentBlock.contentBlocks);
      setEditorState(EditorState.createWithContent(contentState));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const handleEditorChange = (state: EditorState) => {
    setEditorState(state);
    const raw = convertToRaw(state.getCurrentContent());
    const html = draftToHtml(raw);
    onChange(html);
  };

  return (
    <div className="bg-white rounded border border-input min-h-30">
      <Editor
        editorState={editorState}
        onEditorStateChange={handleEditorChange}
        toolbar={{
          options: ['inline', 'list', 'blockType'],
          inline: { options: ['bold'] },
          list: { options: ['unordered', 'ordered'] },
          blockType: { inDropdown: true, options: ['Normal', 'H1', 'H2'] },
        }}
        editorClassName="px-2 min-h-[80px]"
        toolbarClassName="border-b"
      />
    </div>
  );
}