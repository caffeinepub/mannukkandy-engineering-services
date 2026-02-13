import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { ContactForm } from '../backend';

export function useInquiries() {
  const { actor, isFetching } = useActor();

  return useQuery<ContactForm[]>({
    queryKey: ['inquiries'],
    queryFn: async () => {
      if (!actor) return [];
      return await actor.getSortedForms();
    },
    enabled: !!actor && !isFetching,
  });
}
