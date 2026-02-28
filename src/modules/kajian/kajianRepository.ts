// Kajian Repository
// Laravel equivalent: app/Repositories/KajianRepository.php

import { BaseRepository } from '@/src/repositories/BaseRepository'
import { Kajian } from '@/src/types'

export class KajianRepository extends BaseRepository<Kajian> {
  protected storeName = 'kajian'
  protected apiEndpoint = '/kajian'
}

export const kajianRepository = new KajianRepository()
