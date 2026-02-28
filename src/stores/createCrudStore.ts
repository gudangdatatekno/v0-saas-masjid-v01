// Generic CRUD Store Factory
// Creates a Zustand store for any entity type with standard CRUD operations
// Laravel equivalent: Reusable trait for common model operations

import { create, StoreApi, UseBoundStore } from 'zustand'
import { PaginationParams, ICrudStore, BaseEntity } from '@/src/types'

export function createCrudStore<T extends BaseEntity>(
  name: string
): UseBoundStore<StoreApi<ICrudStore<T>>> {
  return create<ICrudStore<T>>((set) => ({
    items: [],
    pagination: { page: 1, limit: 10 },
    total: 0,
    isLoading: false,
    error: undefined,

    setItems: (items) => set({ items }),
    addItem: (item) =>
      set((state) => ({
        items: [...state.items, item],
        total: state.total + 1,
      })),
    updateItem: (item) =>
      set((state) => ({
        items: state.items.map((i) => (i.id === item.id ? item : i)),
      })),
    deleteItem: (id) =>
      set((state) => ({
        items: state.items.filter((i) => i.id !== id),
        total: state.total - 1,
      })),
    setPagination: (params) => set({ pagination: params }),
    setLoading: (loading) => set({ isLoading: loading }),
    setError: (error) => set({ error }),
    setTotal: (total) => set({ total }),
    clear: () =>
      set({
        items: [],
        pagination: { page: 1, limit: 10 },
        total: 0,
        isLoading: false,
        error: undefined,
      }),
  }))
}
