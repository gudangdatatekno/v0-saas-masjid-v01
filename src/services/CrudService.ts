// Generic CRUD Service Factory
// Creates a service for any entity type following the repository pattern
// Laravel equivalent: Abstract service class with common CRUD operations

import { PaginationParams, BaseEntity, ICrudStore, IRepository } from '@/src/types'
import { generateId } from '@/src/utils'
import { StoreApi, UseBoundStore } from 'zustand'

export class CrudService<T extends BaseEntity> {
  constructor(
    protected repository: IRepository<T>,
    protected useStore: UseBoundStore<StoreApi<ICrudStore<T>>>,
    protected entityName: string
  ) {}

  protected getStore(): ICrudStore<T> {
    return this.useStore.getState()
  }

  async fetch(tenantId: string, params?: PaginationParams): Promise<void> {
    const store = this.getStore()
    store.setLoading(true)
    store.setError(undefined)

    try {
      const result = await this.repository.readAll(tenantId, params)
      store.setItems(result.data)
      store.setTotal(result.total)
      if (params) store.setPagination(params)
    } catch (error) {
      const message = error instanceof Error ? error.message : `Failed to fetch ${this.entityName}`
      store.setError(message)
    } finally {
      store.setLoading(false)
    }
  }

  async getById(id: string): Promise<T | null> {
    return this.repository.read(id)
  }

  async create(
    tenantId: string,
    data: Omit<T, 'id' | 'tenantId' | 'createdAt' | 'updatedAt'>
  ): Promise<T> {
    const store = this.getStore()
    const newItem = {
      ...data,
      id: generateId(),
      tenantId,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as unknown as T

    const created = await this.repository.create(newItem)
    store.addItem(created)
    return created
  }

  async update(id: string, updates: Partial<T>): Promise<T> {
    const store = this.getStore()
    const updated = await this.repository.update(id, updates)
    store.updateItem(updated)
    return updated
  }

  async delete(id: string): Promise<void> {
    const store = this.getStore()
    await this.repository.delete(id)
    store.deleteItem(id)
  }

  async sync(tenantId: string): Promise<void> {
    if (this.repository.sync) {
      await this.repository.sync(tenantId)
    }
    await this.fetch(tenantId)
  }
}
