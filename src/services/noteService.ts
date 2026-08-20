import axios from 'axios';
import type { AxiosResponse } from 'axios';
import type { NewNote, Note } from '../types/note';

const API_BASE_URL = 'https://notehub-public.goit.study/api';
const TOKEN = import.meta.env.VITE_NOTEHUB_TOKEN;

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

export interface FetchNotesParams {
  page?: number;
  perPage?: number;
  search?: string;
}

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Authorization: `Bearer ${TOKEN}`,
  },
});

export const fetchNotes = async ({
  page = 1,
  perPage = 12,
  search = '',
}: FetchNotesParams = {}): Promise<FetchNotesResponse> => {
  const params: FetchNotesParams = { page, perPage };

  if (search.trim() !== '') {
    params.search = search.trim();
  }

  const response: AxiosResponse<FetchNotesResponse> = await axiosInstance.get(
    '/notes',
    { params }
  );

  return response.data;
};

export const createNote = async (newNote: NewNote): Promise<Note> => {
  const response: AxiosResponse<Note> = await axiosInstance.post(
    '/notes',
    newNote
  );

  return response.data;
};

export const deleteNote = async (noteId: string): Promise<Note> => {
  const response: AxiosResponse<Note> = await axiosInstance.delete(
    `/notes/${noteId}`
  );

  return response.data;
};
