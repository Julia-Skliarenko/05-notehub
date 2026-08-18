import React, { useState, useEffect } from 'react';
import { NoteList } from '../NoteList/NoteList';
import { Modal } from '../Modal/Modal';
import { NoteForm } from '../NoteForm/NoteForm';
import { Pagination } from '../Pagination/Pagination';
import { SearchBox } from '../SearchBox/SearchBox';
import type { Note } from '../../types/note';
import { fetchNotes, deleteNote, createNote, type CreateNotePayload } from '../../services/noteService';

import css from './App.module.css';

export const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const loadNotes = async () => {
      try {
        setIsLoading(true);
        // Передаем текущую страницу и поисковый запрос в сервис
        const data = await fetchNotes(currentPage, 12, searchQuery);
        if (Array.isArray(data)) {
          setNotes(data);
          setTotalPages(1);
        } else if (data && 'notes' in data) {
          setNotes(data.notes);
          setTotalPages(data.totalPages || 1);
        }
      } catch (error) {
        console.error('Failed to fetch notes:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadNotes();
  }, [currentPage, searchQuery]); // Теперь эффект перезапрашивает данные при смене страницы или ввода в поиск

  const handleDeleteNote = async (id: string) => {
    try {
      await deleteNote(id);
      setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
    } catch (error) {
      console.error('Failed to delete note:', error);
    }
  };

  const handleAddNote = async (newNoteData: CreateNotePayload) => {
    try {
      await createNote(newNoteData);
      setIsModalOpen(false);
      
      if (currentPage === 1) {
        setIsLoading(true);
        const data = await fetchNotes(1, 12, searchQuery);
        if (Array.isArray(data)) {
          setNotes(data);
          setTotalPages(1);
        } else if (data && 'notes' in data) {
          setNotes(data.notes);
          setTotalPages(data.totalPages || 1);
        }
        setIsLoading(false);
      } else {
        setCurrentPage(1);
      }
    } catch (error) {
      console.error('Failed to create note:', error);
    }
  };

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

        <Pagination 
          currentPage={currentPage} 
          totalPages={totalPages} 
          onPageChange={setCurrentPage} 
        />

        <button className={css.button} onClick={() => setIsModalOpen(true)}>
          Create note +
        </button>
      </div>

      {isLoading ? (
        <p style={{ textAlign: 'center', padding: '20px' }}>Loading notes...</p>
      ) : (
        <NoteList notes={notes} onDelete={handleDeleteNote} />
      )}

      {isModalOpen && (
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          <NoteForm 
            onSubmit={handleAddNote} 
            onClose={() => setIsModalOpen(false)} 
          />
        </Modal>
      )}
    </div>
  );
};