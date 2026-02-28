// Agenda Repository
// Laravel equivalent: app/Repositories/AgendaRepository.php

import { BaseRepository } from '@/src/repositories/BaseRepository'
import { Agenda } from '@/src/types'

export class AgendaRepository extends BaseRepository<Agenda> {
  protected storeName = 'agenda'
  protected apiEndpoint = '/agenda'
}

export const agendaRepository = new AgendaRepository()
