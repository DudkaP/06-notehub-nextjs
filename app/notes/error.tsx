'use client';

import type { FC } from 'react';

interface NotesErrorProps {
  error: Error;
}

const NotesError: FC<NotesErrorProps> = ({ error }) => {
  return <p>Could not fetch the list of notes. {error.message}</p>;
};

export default NotesError;
