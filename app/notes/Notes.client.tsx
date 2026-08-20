'use client';

import { useState } from 'react';
import type { FC } from 'react';
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { useDebouncedCallback } from 'use-debounce';
import { createNote, deleteNote, fetchNotes } from '@/lib/api';
import {
  INITIAL_PAGE,
  INITIAL_SEARCH,
  NOTES_PER_PAGE,
  SEARCH_DEBOUNCE_DELAY,
} from '@/lib/constants';
import type { NewNote } from '@/types/note';
import SearchBox from '@/components/SearchBox/SearchBox';
import Pagination from '@/components/Pagination/Pagination';
import NoteList from '@/components/NoteList/NoteList';
import Modal from '@/components/Modal/Modal';
import NoteForm from '@/components/NoteForm/NoteForm';
import Loader from '@/components/Loader/Loader';
import ErrorMessage from '@/components/ErrorMessage/ErrorMessage';
import css from './NotesPage.module.css';

const NotesClient: FC = () => {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(INITIAL_PAGE);
  const [searchQuery, setSearchQuery] = useState(INITIAL_SEARCH);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ['notes', currentPage, searchQuery],
    queryFn: () =>
      fetchNotes({
        page: currentPage,
        perPage: NOTES_PER_PAGE,
        search: searchQuery,
      }),
    placeholderData: keepPreviousData,
  });

  const createNoteMutation = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      setIsModalOpen(false);
    },
  });

  const deleteNoteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      if (data?.notes.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const handleSearchChange = useDebouncedCallback((value: string): void => {
    setSearchQuery(value);
    setCurrentPage(INITIAL_PAGE);
  }, SEARCH_DEBOUNCE_DELAY);

  const handlePageChange = (page: number): void => {
    setCurrentPage(page);
  };

  const handleCreateNote = (values: NewNote): void => {
    createNoteMutation.mutate(values);
  };

  const handleDeleteNote = (noteId: string): void => {
    deleteNoteMutation.mutate(noteId);
  };

  const handleOpenModal = (): void => {
    setIsModalOpen(true);
  };

  const handleCloseModal = (): void => {
    setIsModalOpen(false);
  };

  const notes = data?.notes ?? [];
  const totalPages = data?.totalPages ?? 0;

  return (
    <main className={css.app}>
      <div className={css.toolbar}>
        <SearchBox onSearch={handleSearchChange} />
        {totalPages > 1 && (
          <Pagination
            pageCount={totalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        )}
        <button className={css.button} type="button" onClick={handleOpenModal}>
          Create note +
        </button>
      </div>

      {isLoading && <Loader />}
      {isError && (
        <ErrorMessage message="Could not load notes. Please try again." />
      )}
      {isSuccess && notes.length > 0 && (
        <NoteList
          notes={notes}
          onDelete={handleDeleteNote}
          isDeleting={deleteNoteMutation.isPending}
        />
      )}
      {isSuccess && notes.length === 0 && (
        <p>No notes found. Create your first note!</p>
      )}

      {isModalOpen && (
        <Modal onClose={handleCloseModal}>
          <NoteForm
            onSubmit={handleCreateNote}
            onCancel={handleCloseModal}
            isSubmitting={createNoteMutation.isPending}
          />
        </Modal>
      )}
    </main>
  );
};

export default NotesClient;
