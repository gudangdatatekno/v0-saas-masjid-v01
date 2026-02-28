// Stores Registry - barrel exports for all Zustand stores
// Laravel equivalent: config/database.php (all models accessible from one place)

export { useAuthStore } from './authStore'
export { useJamaahStore } from './jamaahStore'
export { useOfflineStore } from './offlineStore'
export { createCrudStore } from './createCrudStore'

// Module-specific stores (created via factory)
export { useDonasiStore } from '@/src/modules/donasi'
export { useTakmirStore } from '@/src/modules/takmir'
export { useUstadzStore } from '@/src/modules/ustadz'
export { useKajianStore } from '@/src/modules/kajian'
export { useAsetStore } from '@/src/modules/aset'
export { useNotulensiStore } from '@/src/modules/notulensi'
export { useAgendaStore } from '@/src/modules/agenda'
