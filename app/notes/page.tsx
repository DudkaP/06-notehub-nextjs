import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api';
import { INITIAL_PAGE, INITIAL_SEARCH, NOTES_PER_PAGE } from '@/lib/constants';
import NotesClient from './Notes.client';

export const dynamic = 'force-dynamic';

const Notes = async () => {
  const queryClient = new QueryClient();
  const queryKey = ['notes', INITIAL_PAGE, INITIAL_SEARCH];

  await queryClient.prefetchQuery({
    queryKey,
    queryFn: () =>
      fetchNotes({
        page: INITIAL_PAGE,
        perPage: NOTES_PER_PAGE,
        search: INITIAL_SEARCH,
      }),
    retry: false,
  });

  const queryState = queryClient.getQueryState(queryKey);

  if (queryState?.error) {
    throw queryState.error;
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient />
    </HydrationBoundary>
  );
};

export default Notes;
