// Generic CRUD Hook Factory
// Creates a React hook for any entity type following the repository pattern
// Laravel equivalent: Livewire trait for CRUD component

import { useCallback, useEffect } from 'react'
import { PaginationParams, BaseEntity, ICrudStore } from '@/src/types'
import { CrudService } from '@/src/services/CrudService'
import { useTenant } from '@/src/context/TenantContext'
import { StoreApi, UseBoundStore } from 'zustand'

export function createCrudHook<T extends BaseEntity>(
  service: CrudService<T>,
  useStore: UseBoundStore<StoreApi<ICrudStore<T>>>
) {
  return function useCrudModule() {
    const { currentTenant } = useTenant()
    const store = useStore()

    const load = useCallback(
      (params?: PaginationParams) => {
        if (currentTenant) {
          service.fetch(currentTenant.id, params)
        }
      },
      [currentTenant]
    )

    const create = useCallback(
      (data: Omit<T, 'id' | 'tenantId' | 'createdAt' | 'updatedAt'>) => {
        if (currentTenant) {
          return service.create(currentTenant.id, data)
        }
        throw new Error('No tenant selected')
      },
      [currentTenant]
    )

    const update = useCallback((id: string, updates: Partial<T>) => {
      return service.update(id, updates)
    }, [])

    const remove = useCallback((id: string) => {
      return service.delete(id)
    }, [])

    const sync = useCallback(() => {
      if (currentTenant) {
        return service.sync(currentTenant.id)
      }
    }, [currentTenant])

    useEffect(() => {
      load()
    }, [load])

    return {
      items: store.items,
      total: store.total,
      pagination: store.pagination,
      isLoading: store.isLoading,
      error: store.error,
      load,
      create,
      update,
      delete: remove,
      sync,
      setPagination: store.setPagination,
    }
  }
}
