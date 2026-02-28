// Notulensi Store, Service & Hook
// Laravel equivalent: app/Services/NotulensiService.php + Livewire component

import { Notulensi } from '@/src/types'
import { createCrudStore } from '@/src/stores/createCrudStore'
import { CrudService } from '@/src/services/CrudService'
import { createCrudHook } from '@/src/hooks/createCrudHook'
import { notulensiRepository } from './notulensiRepository'

export const useNotulensiStore = createCrudStore<Notulensi>('notulensi')
export const notulensiService = new CrudService(notulensiRepository, useNotulensiStore, 'notulensi')
export const useNotulensi = createCrudHook(notulensiService, useNotulensiStore)
