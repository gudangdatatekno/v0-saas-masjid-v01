// Donasi Repository
// Laravel equivalent: app/Repositories/DonasiRepository.php

import { BaseRepository } from '@/src/repositories/BaseRepository'
import { Donasi } from '@/src/types'

export class DonasiRepository extends BaseRepository<Donasi> {
  protected storeName = 'donasi'
  protected apiEndpoint = '/donasi'
}

export const donasiRepository = new DonasiRepository()
