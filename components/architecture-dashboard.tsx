import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

const modules = [
  { name: 'Auth', repo: 'AuthRepository', service: 'AuthService', hook: 'useAuth', store: 'authStore', status: 'complete' as const },
  { name: 'Jamaah', repo: 'JamaahRepository', service: 'JamaahService', hook: 'useJamaah', store: 'jamaahStore', status: 'complete' as const },
  { name: 'Donasi', repo: 'DonasiRepository', service: 'CrudService<Donasi>', hook: 'useDonasi', store: 'donasiStore', status: 'complete' as const },
  { name: 'Takmir', repo: 'TakmirRepository', service: 'CrudService<Takmir>', hook: 'useTakmir', store: 'takmirStore', status: 'complete' as const },
  { name: 'Ustadz', repo: 'UstadzRepository', service: 'CrudService<Ustadz>', hook: 'useUstadz', store: 'ustadzStore', status: 'complete' as const },
  { name: 'Kajian', repo: 'KajianRepository', service: 'CrudService<Kajian>', hook: 'useKajian', store: 'kajianStore', status: 'complete' as const },
  { name: 'Aset', repo: 'AsetRepository', service: 'CrudService<Aset>', hook: 'useAset', store: 'asetStore', status: 'complete' as const },
  { name: 'Notulensi', repo: 'NotulensiRepository', service: 'CrudService<Notulensi>', hook: 'useNotulensi', store: 'notulensiStore', status: 'complete' as const },
  { name: 'Agenda', repo: 'AgendaRepository', service: 'CrudService<Agenda>', hook: 'useAgenda', store: 'agendaStore', status: 'complete' as const },
]

const layers = [
  {
    name: 'Types / Entities',
    description: 'Centralized in src/types/index.ts -- maps 1:1 to Laravel Eloquent Models',
    laravelEquiv: 'app/Models/*.php',
    files: ['src/types/index.ts'],
  },
  {
    name: 'Repository (Data Access)',
    description: 'BaseRepository<T> with online/offline support via IndexedDB + API',
    laravelEquiv: 'app/Repositories/*Repository.php',
    files: ['src/repositories/BaseRepository.ts', 'src/modules/*/...Repository.ts'],
  },
  {
    name: 'Service (Business Logic)',
    description: 'CrudService<T> factory + custom services for complex logic',
    laravelEquiv: 'app/Services/*Service.php',
    files: ['src/services/CrudService.ts', 'src/modules/*/...Service.ts'],
  },
  {
    name: 'Store (State)',
    description: 'Zustand stores via createCrudStore<T> factory',
    laravelEquiv: 'Session / Cache (state management)',
    files: ['src/stores/createCrudStore.ts', 'src/stores/*.ts'],
  },
  {
    name: 'Hook (Presentation)',
    description: 'React hooks via createCrudHook<T> factory',
    laravelEquiv: 'app/Http/Controllers/*Controller.php / Livewire',
    files: ['src/hooks/createCrudHook.ts', 'src/modules/*/use*.ts'],
  },
  {
    name: 'DI Container',
    description: 'ServiceContainer singleton with module registry',
    laravelEquiv: 'app/Providers/AppServiceProvider.php',
    files: ['src/container/ServiceContainer.ts'],
  },
]

const laravelMigrationMap = [
  { from: 'src/types/index.ts (interfaces)', to: 'app/Models/*.php (Eloquent)', arrow: true },
  { from: 'src/types/index.ts (IRepository)', to: 'app/Contracts/*RepositoryInterface.php', arrow: true },
  { from: 'src/repositories/BaseRepository.ts', to: 'app/Repositories/BaseRepository.php', arrow: true },
  { from: 'src/modules/*/...Repository.ts', to: 'app/Repositories/*Repository.php', arrow: true },
  { from: 'src/services/CrudService.ts', to: 'app/Services/BaseCrudService.php', arrow: true },
  { from: 'src/modules/*/...Service.ts', to: 'app/Services/*Service.php', arrow: true },
  { from: 'src/container/ServiceContainer.ts', to: 'app/Providers/RepositoryServiceProvider.php', arrow: true },
  { from: 'src/modules/*/use*.ts (hooks)', to: 'app/Http/Controllers/*Controller.php', arrow: true },
  { from: 'src/datasource/APIDatasource.ts', to: 'app/Services/HttpClient.php (Guzzle)', arrow: true },
  { from: 'src/datasource/IndexedDBDatasource.ts', to: 'Not needed (server-side DB)', arrow: false },
]

export function ArchitectureDashboard() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-foreground mb-3 text-balance">
          Mosque SaaS -- Repository Pattern Architecture
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Comprehensive repository pattern implementation across all 9 modules. Designed for seamless migration to Laravel with 1:1 mapping between TypeScript interfaces and PHP contracts.
        </p>
      </div>

      {/* Architecture Layers */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-foreground mb-6">Architecture Layers</h2>
        <div className="flex flex-col gap-3">
          {layers.map((layer, i) => (
            <Card key={layer.name} className="border-border">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-md bg-primary text-primary-foreground text-sm font-bold">
                      {i + 1}
                    </span>
                    <CardTitle className="text-lg">{layer.name}</CardTitle>
                  </div>
                  <Badge variant="outline" className="font-mono text-xs">
                    {layer.laravelEquiv}
                  </Badge>
                </div>
                <CardDescription className="ml-11">{layer.description}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0 ml-11">
                <div className="flex flex-wrap gap-2">
                  {layer.files.map((f) => (
                    <code key={f} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-md">
                      {f}
                    </code>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator className="my-10" />

      {/* Module Status */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-foreground mb-6">Module Implementation Status</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Module</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Repository</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Service</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Hook</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Store</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {modules.map((mod) => (
                <tr key={mod.name} className="border-b border-border/50">
                  <td className="py-3 px-4 font-medium text-foreground">{mod.name}</td>
                  <td className="py-3 px-4 font-mono text-xs text-muted-foreground">{mod.repo}</td>
                  <td className="py-3 px-4 font-mono text-xs text-muted-foreground">{mod.service}</td>
                  <td className="py-3 px-4 font-mono text-xs text-muted-foreground">{mod.hook}</td>
                  <td className="py-3 px-4 font-mono text-xs text-muted-foreground">{mod.store}</td>
                  <td className="py-3 px-4">
                    <Badge variant="secondary" className="bg-chart-2/15 text-chart-2 border-chart-2/30">
                      Complete
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Separator className="my-10" />

      {/* Laravel Migration Map */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-foreground mb-6">Laravel Migration Map</h2>
        <p className="text-muted-foreground mb-6">
          Each file in the Next.js codebase has a direct counterpart in Laravel. This table shows the 1:1 mapping for migration.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Next.js (Current)</th>
                <th className="text-center py-3 px-4 font-semibold text-foreground" aria-label="maps to"></th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Laravel (Target)</th>
              </tr>
            </thead>
            <tbody>
              {laravelMigrationMap.map((row) => (
                <tr key={row.from} className="border-b border-border/50">
                  <td className="py-3 px-4 font-mono text-xs text-muted-foreground">{row.from}</td>
                  <td className="py-3 px-4 text-center text-muted-foreground">
                    {row.arrow ? '--->' : '(N/A)'}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-muted-foreground">{row.to}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Separator className="my-10" />

      {/* Data Flow */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-foreground mb-6">Data Flow Architecture</h2>
        <Card className="border-border">
          <CardContent className="py-6">
            <div className="font-mono text-sm text-muted-foreground leading-relaxed">
              <pre className="whitespace-pre-wrap">
{`Component (React)
  |
  v
Hook (useJamaah / useDonasi / ...)     <-- Laravel: Controller
  |
  v
Service (CrudService<T>)               <-- Laravel: Service class
  |
  v
Repository (BaseRepository<T>)         <-- Laravel: Repository class
  |         |
  v         v
IndexedDB   API Datasource             <-- Laravel: Eloquent ORM
(offline)   (online)
            |
            v
         Backend API                    <-- Laravel: Route + Controller + DB`}
              </pre>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Usage Example */}
      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-6">Usage Example</h2>
        <Card className="border-border">
          <CardContent className="py-6">
            <div className="font-mono text-sm text-muted-foreground leading-relaxed">
              <pre className="whitespace-pre-wrap">
{`// Import any module from central registry:
import { useJamaah, useDonasi, useAuth } from '@/src/modules'

// Or use the DI container:
import { container } from '@/src/container/ServiceContainer'
const jamaahService = container.getJamaahService()

// In a React component:
function JamaahPage() {
  const { items, create, update, delete: remove, isLoading } = useJamaah()
  // items = Jamaah[], fully typed, auto-fetched on mount
}`}
              </pre>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
