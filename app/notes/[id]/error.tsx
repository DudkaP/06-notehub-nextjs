'use client';

import type { FC } from 'react';

interface NoteDetailsErrorProps {
  error: Error;
}

const NoteDetailsError: FC<NoteDetailsErrorProps> = ({ error }) => {
  return <p>Could not fetch note details. {error.message}</p>;
};

export default NoteDetailsError;
