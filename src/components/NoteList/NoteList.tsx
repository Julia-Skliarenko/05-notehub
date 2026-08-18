import React from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteNote } from '../../services/noteService';
import type { Note } from '../../types/note';
import css from './NoteList.module.css';

interface NoteListProps {
  notes: Note[];
}

export const NoteList: React.FC<NoteListProps> = ({ notes }) => {
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteNote(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
    onError: (error) => {
      console.error('Failed to delete note:', error);
    },
  });

  if (!notes || notes.length === 0) {
    return null;
  }

  return (
    <ul 
      className={css.list} 
      style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        gap: '16px', 
        listStyle: 'none', 
        padding: 0, 
        margin: 0 
      }}
    >
      {notes.map((note) => (
        <li 
          key={note.id} 
          className={css.listItem}
          style={{ width: 'calc(25% - 12px)', boxSizing: 'border-box' }}
        >
          <h3 className={css.title}>{note.title}</h3>
          <p className={css.content}>{note.content}</p>
          <div className={css.footer}>
            <span className={css.tag}>{note.tag}</span>
            <button 
              className={css.button} 
              onClick={() => deleteMutation.mutate(note.id)}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};