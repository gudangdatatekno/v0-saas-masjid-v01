// Notulensi Repository
// Laravel equivalent: app/Repositories/NotulensiRepository.php

import { BaseRepository } from '@/src/repositories/BaseRepository'
import { Notulensi } from '@/src/types'

export class NotulensiRepository extends BaseRepository<Notulensi> {
  protected storeName = 'notulensi'
  protected apiEndpoint = '/notulensi'
}

export const notulensiRepository = new NotulensiRepository()
