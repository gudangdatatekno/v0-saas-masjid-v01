// Aset Store, Service & Hook
// Laravel equivalent: app/Services/AsetService.php + Livewire component

import { Aset } from '@/src/types'
import { createCrudStore } from '@/src/stores/createCrudStore'
import { CrudService } from '@/src/services/CrudService'
import { createCrudHook } from '@/src/hooks/createCrudHook'
import { asetRepository } from './asetRepository'

export const useAsetStore = createCrudStore<Aset>('aset')
export const asetService = new CrudService(asetRepository, useAsetStore, 'aset')
export const useAset = createCrudHook(asetService, useAsetStore)
