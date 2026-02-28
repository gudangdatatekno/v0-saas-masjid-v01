// Module Registry - central export for all modules
// Laravel equivalent: config/app.php providers array
//
// Usage:
//   import { useJamaah, useDonasi, useAuth } from '@/src/modules'
//   import { container } from '@/src/container/ServiceContainer'

// --- Auth Module ---
export { authRepository, AuthRepository, authService, AuthService, useAuth } from './auth'

// --- Jamaah Module ---
export { jamaahRepository, JamaahRepository, jamaahService, JamaahService, useJamaah } from './jamaah'

// --- Donasi Module ---
export { donasiRepository, DonasiRepository, donasiService, useDonasiStore, useDonasi } from './donasi'

// --- Takmir Module ---
export { takmirRepository, TakmirRepository, takmirService, useTakmirStore, useTakmir } from './takmir'

// --- Ustadz Module ---
export { ustadzRepository, UstadzRepository, ustadzService, useUstadzStore, useUstadz } from './ustadz'

// --- Kajian Module ---
export { kajianRepository, KajianRepository, kajianService, useKajianStore, useKajian } from './kajian'

// --- Aset Module ---
export { asetRepository, AsetRepository, asetService, useAsetStore, useAset } from './aset'

// --- Notulensi Module ---
export { notulensiRepository, NotulensiRepository, notulensiService, useNotulensiStore, useNotulensi } from './notulensi'

// --- Agenda Module ---
export { agendaRepository, AgendaRepository, agendaService, useAgendaStore, useAgenda } from './agenda'
