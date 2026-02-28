// Service Container - Dependency Injection container
// Laravel equivalent: app/Providers/AppServiceProvider.php + Service Container
//
// This is the central registry for all repositories and services.
// When migrating to Laravel, each binding here maps to a ServiceProvider binding:
//   $this->app->bind(IRepository::class, ConcreteRepository::class);

import { IRepository, IAuthRepository, BaseEntity } from '@/src/types'

// Import all repositories
import { jamaahRepository, JamaahRepository } from '@/src/modules/jamaah/jamaahRepository'
import { donasiRepository, DonasiRepository } from '@/src/modules/donasi/donasiRepository'
import { takmirRepository, TakmirRepository } from '@/src/modules/takmir/takmirRepository'
import { ustadzRepository, UstadzRepository } from '@/src/modules/ustadz/ustadzRepository'
import { kajianRepository, KajianRepository } from '@/src/modules/kajian/kajianRepository'
import { asetRepository, AsetRepository } from '@/src/modules/aset/asetRepository'
import { notulensiRepository, NotulensiRepository } from '@/src/modules/notulensi/notulensiRepository'
import { agendaRepository, AgendaRepository } from '@/src/modules/agenda/agendaRepository'
import { authRepository, AuthRepository } from '@/src/modules/auth/authRepository'

// Import all services
import { jamaahService } from '@/src/modules/jamaah/jamaahService'
import { authService } from '@/src/modules/auth/authService'
import { donasiService } from '@/src/modules/donasi'
import { takmirService } from '@/src/modules/takmir'
import { ustadzService } from '@/src/modules/ustadz'
import { kajianService } from '@/src/modules/kajian'
import { asetService } from '@/src/modules/aset'
import { notulensiService } from '@/src/modules/notulensi'
import { agendaService } from '@/src/modules/agenda'

// ---------------------------------------------------------------------------
// Repository Registry
// ---------------------------------------------------------------------------
type RepositoryName =
  | 'jamaah'
  | 'donasi'
  | 'takmir'
  | 'ustadz'
  | 'kajian'
  | 'aset'
  | 'notulensi'
  | 'agenda'

const repositoryRegistry: Record<RepositoryName, IRepository<any>> = {
  jamaah: jamaahRepository,
  donasi: donasiRepository,
  takmir: takmirRepository,
  ustadz: ustadzRepository,
  kajian: kajianRepository,
  aset: asetRepository,
  notulensi: notulensiRepository,
  agenda: agendaRepository,
}

// ---------------------------------------------------------------------------
// Service Container
// ---------------------------------------------------------------------------
class ServiceContainer {
  private static instance: ServiceContainer

  private constructor() {}

  static getInstance(): ServiceContainer {
    if (!ServiceContainer.instance) {
      ServiceContainer.instance = new ServiceContainer()
    }
    return ServiceContainer.instance
  }

  // -- Repository resolution (Laravel: app()->make(IRepository::class)) --

  getRepository<T extends BaseEntity>(name: RepositoryName): IRepository<T> {
    const repo = repositoryRegistry[name]
    if (!repo) {
      throw new Error(`Repository "${name}" not registered in ServiceContainer`)
    }
    return repo as IRepository<T>
  }

  getAuthRepository(): IAuthRepository {
    return authRepository
  }

  // -- Service resolution --

  getJamaahService() {
    return jamaahService
  }

  getAuthService() {
    return authService
  }

  getDonasiService() {
    return donasiService
  }

  getTakmirService() {
    return takmirService
  }

  getUstadzService() {
    return ustadzService
  }

  getKajianService() {
    return kajianService
  }

  getAsetService() {
    return asetService
  }

  getNotulensiService() {
    return notulensiService
  }

  getAgendaService() {
    return agendaService
  }

  // -- Utility: list all available modules --
  getAvailableModules(): RepositoryName[] {
    return Object.keys(repositoryRegistry) as RepositoryName[]
  }
}

// Singleton export -- similar to Laravel's app() helper
export const container = ServiceContainer.getInstance()

// Re-export types for convenience
export type { RepositoryName }
