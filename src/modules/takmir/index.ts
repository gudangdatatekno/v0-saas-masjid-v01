// Takmir Store, Service & Hook
// Laravel equivalent: app/Services/TakmirService.php + Livewire component

import { Takmir } from '@/src/types'
import { createCrudStore } from '@/src/stores/createCrudStore'
import { CrudService } from '@/src/services/CrudService'
import { createCrudHook } from '@/src/hooks/createCrudHook'
import { takmirRepository } from './takmirRepository'

export const useTakmirStore = createCrudStore<Takmir>('takmir')
export const takmirService = new CrudService(takmirRepository, useTakmirStore, 'takmir')
export const useTakmir = createCrudHook(takmirService, useTakmirStore)
