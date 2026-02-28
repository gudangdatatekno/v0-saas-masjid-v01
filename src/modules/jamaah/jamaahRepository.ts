// Jamaah Repository - extends BaseRepository
// Laravel equivalent: app/Repositories/JamaahRepository.php

import { BaseRepository } from '@/src/repositories/BaseRepository'
import { Jamaah } from '@/src/types'

export class JamaahRepository extends BaseRepository<Jamaah> {
  protected storeName = 'jamaah'
  protected apiEndpoint = '/jamaah'
}

export const jamaahRepository = new JamaahRepository()
