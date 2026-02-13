import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { ContactFormInput } from '../backend';

export function useSubmitInquiry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: ContactFormInput) => {
      if (!actor) {
        throw new Error('Backend actor not initialized');
      }
      return await actor.submitContactForm(input);
    },
    onSuccess: () => {
      // Invalidate inquiries query to refresh the list
      queryClient.invalidateQueries({ queryKey: ['inquiries'] });
    },
  });
}
