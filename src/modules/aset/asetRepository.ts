// Aset Repository
// Laravel equivalent: app/Repositories/AsetRepository.php

import { BaseRepository } from '@/src/repositories/BaseRepository'
import { Aset } from '@/src/types'

export class AsetRepository extends BaseRepository<Aset> {
  protected storeName = 'aset'
  protected apiEndpoint = '/aset'
}

export const asetRepository = new AsetRepository()
