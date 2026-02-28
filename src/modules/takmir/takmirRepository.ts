// Takmir Repository
// Laravel equivalent: app/Repositories/TakmirRepository.php

import { BaseRepository } from '@/src/repositories/BaseRepository'
import { Takmir } from '@/src/types'

export class TakmirRepository extends BaseRepository<Takmir> {
  protected storeName = 'takmir'
  protected apiEndpoint = '/takmir'
}

export const takmirRepository = new TakmirRepository()
