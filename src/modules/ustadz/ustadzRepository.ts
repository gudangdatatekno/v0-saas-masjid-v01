// Ustadz Repository
// Laravel equivalent: app/Repositories/UstadzRepository.php

import { BaseRepository } from '@/src/repositories/BaseRepository'
import { Ustadz } from '@/src/types'

export class UstadzRepository extends BaseRepository<Ustadz> {
  protected storeName = 'ustadz'
  protected apiEndpoint = '/ustadz'
}

export const ustadzRepository = new UstadzRepository()
