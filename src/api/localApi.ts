import { createApi } from '@reduxjs/toolkit/query/react';
import { Card } from '../model/card';
import { getCardsFetcher, updateCardFetcher, addCardFetcher } from './fetchers/localFetchers';

export const localApi = createApi({
  reducerPath: 'localApi',
  tagTypes: ['Cards'],
  baseQuery: async () => ({ data: {} }), // not used because we use queryFn/mutationFn
  endpoints: (builder) => ({
    getCards: builder.query<Card[], void>({
      async queryFn() {
        const res = await getCardsFetcher();
        if (res.error) return { error: res.error } as any;
        return { data: res.data as Card[] };
      },
      providesTags: ['Cards'],
    }),
    updateCard: builder.mutation<Card, { cardNumber: string; patch: Partial<Card> }>({
      async queryFn({ cardNumber, patch }) {
        const res = await updateCardFetcher(cardNumber, patch);
        if (res.error) return { error: res.error } as any;
        return { data: res.data as Card };
      },
      invalidatesTags: ['Cards'],
    }),
    addCard: builder.mutation<Card, Card>({
      async queryFn(card) {
        const res = await addCardFetcher(card);
        if (res.error) return { error: res.error } as any;
        return { data: res.data as Card };
      },
      invalidatesTags: ['Cards'],
    }),
  }),
});

export const { useGetCardsQuery, useUpdateCardMutation, useAddCardMutation } = localApi;
