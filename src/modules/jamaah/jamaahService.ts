// Jamaah Service - business logic layer
// Laravel equivalent: app/Services/JamaahService.php

import { PaginationParams, Jamaah } from '@/src/types'
import { jamaahRepository } from './jamaahRepository'
import { useJamaahStore } from '@/src/stores/jamaahStore'
import { generateId } from '@/src/utils'

export class JamaahService {
  async fetchJamaah(tenantId: string, params?: PaginationParams): Promise<void> {
    const store = useJamaahStore.getState()
    store.setLoading(true)
    store.setError(undefined)

    try {
      const result = await jamaahRepository.readAll(tenantId, params)
      store.setItems(result.data)
      store.setTotal(result.total)
      if (params) store.setPagination(params)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch jamaah'
      store.setError(message)
    } finally {
      store.setLoading(false)
    }
  }

  async createJamaah(
    tenantId: string,
    jamaah: Omit<Jamaah, 'id' | 'tenantId' | 'createdAt' | 'updatedAt'>
  ): Promise<Jamaah> {
    const store = useJamaahStore.getState()
    const newJamaah: Jamaah = {
      ...jamaah,
      id: generateId(),
      tenantId,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const created = await jamaahRepository.create(newJamaah)
    store.addItem(created)
    return created
  }

  async updateJamaah(id: string, updates: Partial<Jamaah>): Promise<Jamaah> {
    const store = useJamaahStore.getState()
    const updated = await jamaahRepository.update(id, updates)
    store.updateItem(updated)
    return updated
  }

  async deleteJamaah(id: string): Promise<void> {
    const store = useJamaahStore.getState()
    await jamaahRepository.delete(id)
    store.deleteItem(id)
  }

  async syncJamaah(tenantId: string): Promise<void> {
    await jamaahRepository.sync(tenantId)
    await this.fetchJamaah(tenantId)
  }
}

export const jamaahService = new JamaahService()
