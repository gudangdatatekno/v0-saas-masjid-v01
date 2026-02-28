// Jamaah Store - uses generic CRUD store factory
// Laravel equivalent: State management for Jamaah model
//
// This store is created via the factory for consistency.
// Legacy code that used `store.jamaah` should migrate to `store.items`.

import { Jamaah } from '@/src/types'
import { createCrudStore } from './createCrudStore'

export const useJamaahStore = createCrudStore<Jamaah>('jamaah')
