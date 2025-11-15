import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { RootState } from './index';

export interface Note {
  id: number;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
}

export const notesApi = createApi({
  reducerPath: 'notesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/notes',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth?.token;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Note'],
  endpoints: (builder) => ({
    getNotes: builder.query<Note[], void>({
      query: () => '',
      providesTags: ['Note'],
    }),
    createNote: builder.mutation<Note, { title: string; content: string }>({
      query: (note) => ({
        url: '',
        method: 'POST',
        body: note,
      }),
      invalidatesTags: ['Note'],
    }),
    deleteNote: builder.mutation<void, number>({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Note'],
    }),
    updateNote: builder.mutation<Note, { id: number; title: string; content: string }>({
      query: ({ id, ...note }) => ({
        url: `/${id}`,
        method: 'PUT',
        body: note,
      }),
      invalidatesTags: ['Note'],
    }),
  }),
});

export const { useGetNotesQuery, useCreateNoteMutation, useDeleteNoteMutation, useUpdateNoteMutation } = notesApi;