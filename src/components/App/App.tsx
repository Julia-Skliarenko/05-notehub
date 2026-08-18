import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useDebounce } from 'use-debounce';
import { NoteList } from '../NoteList/NoteList';
import { Modal } from '../Modal/Modal';
import { NoteForm } from '../NoteForm/NoteForm';
import { Pagination } from '../Pagination/Pagination';
import { SearchBox } from '../SearchBox/SearchBox';
import { fetchNotes, createNote, type CreateNotePayload } from '../../services/noteService';

import css from './App.module.css';

export const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery] = useDebounce(searchQuery, 500);
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['notes', debouncedSearchQuery, currentPage],
    queryFn: () => fetchNotes(currentPage, 12, debouncedSearchQuery),
    placeholderData: (previousData) => previousData,
  });

  const notes = data?.notes || [];
  const totalPages = data?.totalPages || 1;

  const addNoteMutation = useMutation({
    mutationFn: (newNoteData: CreateNotePayload) => createNote(newNoteData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      setIsModalOpen(false);
      setCurrentPage(1);
    },
    onError: (error) => {
      console.error('Failed to create note:', error);
    },
  });

  return (
    <div className={css.app}>
      <div className={css.toolbar}>
        <SearchBox 
          value={searchQuery} 
          onChange={(val) => { 
            setSearchQuery(val); 
            setCurrentPage(1); 
          }} 
        />

        {/* Пагинация в верхней панели */}
        {totalPages > 1 && (
          <Pagination 
            currentPage={currentPage} 
            totalPages={totalPages} 
            onPageChange={setCurrentPage} 
          />
        )}

        <button className={css.button} onClick={() => setIsModalOpen(true)}>
          Create note +
        </button>
      </div>

      {isLoading && notes.length === 0 ? (
        <p style={{ textAlign: 'center', padding: '20px' }}>Loading notes...</p>
      ) : (
        <NoteList notes={notes} />
      )}

      {isModalOpen && (
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          <NoteForm 
            onSubmit={(newNoteData) => addNoteMutation.mutate(newNoteData)} 
            onClose={() => setIsModalOpen(false)} 
          />
        </Modal>
      )}
    </div>
  );
};