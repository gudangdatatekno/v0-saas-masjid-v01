// Donasi Store, Service & Hook
// Laravel equivalent: app/Services/DonasiService.php + Livewire component

import { Donasi } from '@/src/types'
import { createCrudStore } from '@/src/stores/createCrudStore'
import { CrudService } from '@/src/services/CrudService'
import { createCrudHook } from '@/src/hooks/createCrudHook'
import { donasiRepository } from './donasiRepository'

export const useDonasiStore = createCrudStore<Donasi>('donasi')
export const donasiService = new CrudService(donasiRepository, useDonasiStore, 'donasi')
export const useDonasi = createCrudHook(donasiService, useDonasiStore)
