// Ustadz Store, Service & Hook
// Laravel equivalent: app/Services/UstadzService.php + Livewire component

import { Ustadz } from '@/src/types'
import { createCrudStore } from '@/src/stores/createCrudStore'
import { CrudService } from '@/src/services/CrudService'
import { createCrudHook } from '@/src/hooks/createCrudHook'
import { ustadzRepository } from './ustadzRepository'

export const useUstadzStore = createCrudStore<Ustadz>('ustadz')
export const ustadzService = new CrudService(ustadzRepository, useUstadzStore, 'ustadz')
export const useUstadz = createCrudHook(ustadzService, useUstadzStore)
