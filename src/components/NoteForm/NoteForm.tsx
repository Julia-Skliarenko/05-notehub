import React, { useState } from 'react';
import type { CreateNotePayload } from '../../services/noteService';
import css from './NoteForm.module.css';

interface NoteFormProps {
  onSubmit: (note: CreateNotePayload) => void;
  onClose: () => void;
}

export const NoteForm: React.FC<NoteFormProps> = ({ onSubmit, onClose }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tag, setTag] = useState('Todo');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ title, content, tag });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className={css.form}>
      
      <div className={css.formGroup}>
        <label>Title</label>
        <input 
          type="text" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          className={css.input}
          required 
        />
      </div>

      <div className={css.formGroup}>
        <label>Content</label>
        <textarea 
          value={content} 
          onChange={(e) => setContent(e.target.value)} 
          className={css.textarea}
          rows={5}
          required 
        />
      </div>

      <div className={css.formGroup}>
        <label>Tag</label>
        <select 
          value={tag} 
          onChange={(e) => setTag(e.target.value)}
          className={css.select}
        >
          <option value="Todo">Todo</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Shopping">Shopping</option>
        </select>
      </div>

      <div className={css.actions}>
        <button type="button" onClick={onClose} className={css.cancelButton}>
          Cancel
        </button>
        <button type="submit" className={css.submitButton}>
          Create note
        </button>
      </div>
    </form>
  );
};