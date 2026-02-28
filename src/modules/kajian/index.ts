// Kajian Store, Service & Hook
// Laravel equivalent: app/Services/KajianService.php + Livewire component

import { Kajian } from '@/src/types'
import { createCrudStore } from '@/src/stores/createCrudStore'
import { CrudService } from '@/src/services/CrudService'
import { createCrudHook } from '@/src/hooks/createCrudHook'
import { kajianRepository } from './kajianRepository'

export const useKajianStore = createCrudStore<Kajian>('kajian')
export const kajianService = new CrudService(kajianRepository, useKajianStore, 'kajian')
export const useKajian = createCrudHook(kajianService, useKajianStore)
