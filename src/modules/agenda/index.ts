// Agenda Store, Service & Hook
// Laravel equivalent: app/Services/AgendaService.php + Livewire component

import { Agenda } from '@/src/types'
import { createCrudStore } from '@/src/stores/createCrudStore'
import { CrudService } from '@/src/services/CrudService'
import { createCrudHook } from '@/src/hooks/createCrudHook'
import { agendaRepository } from './agendaRepository'

export const useAgendaStore = createCrudStore<Agenda>('agenda')
export const agendaService = new CrudService(agendaRepository, useAgendaStore, 'agenda')
export const useAgenda = createCrudHook(agendaService, useAgendaStore)
