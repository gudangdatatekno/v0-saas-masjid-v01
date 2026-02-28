// ============================================================================
// Shared Type Definitions for Multi-Tenant Mosque SaaS
// Maps 1:1 to Laravel Eloquent Models for future migration
// ============================================================================

// ---------------------------------------------------------------------------
// Base Entity (equivalent to Laravel Model base with timestamps + soft delete)
// ---------------------------------------------------------------------------
export interface BaseEntity {
  id: string
  tenantId: string
  createdAt: Date
  updatedAt: Date
  deletedAt?: Date
}

// ---------------------------------------------------------------------------
// Tenant & Auth (Laravel: Tenant model, User model)
// ---------------------------------------------------------------------------
export interface Tenant {
  id: string
  nama: string
  deskripsi: string
  lokasi: string
  createdAt: Date
  updatedAt: Date
  deletedAt?: Date
}

export type UserRole = 'admin' | 'sekretaris' | 'bendahara' | 'anggota' | 'jamaah'

export interface User {
  id: string
  tenantId: string
  email: string
  nama: string
  role: UserRole
  photoUrl?: string
  createdAt: Date
  updatedAt: Date
  deletedAt?: Date
}

export interface AuthState {
  user: User | null
  tenant: Tenant | null
  isAuthenticated: boolean
  isLoading: boolean
  error?: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface AuthResponse {
  user: User
  token: string
}

// ---------------------------------------------------------------------------
// Module Entities (each maps to a Laravel Eloquent Model)
// ---------------------------------------------------------------------------

/** Laravel: Jamaah model - app/Models/Jamaah.php */
export type StatusKeluarga = 'kepala_keluarga' | 'istri' | 'anak' | 'lainnya'

export interface Jamaah extends BaseEntity {
  nama: string
  email?: string
  noHp?: string
  alamat?: string
  noKartuKeluarga?: string
  statusKeluarga?: StatusKeluarga
}

/** Laravel: Donasi model - app/Models/Donasi.php */
export type JenisDonasi = 'infaq' | 'sedekah' | 'zakat' | 'wakaf' | 'lainnya'
export type StatusDonasi = 'pending' | 'confirmed' | 'cancelled'

export interface Donasi extends BaseEntity {
  jamaahId?: string
  namaDonatur: string
  jumlah: number
  jenis: JenisDonasi
  keterangan?: string
  tanggal: Date
  status: StatusDonasi
  metodePembayaran?: string
}

/** Laravel: Takmir model - app/Models/Takmir.php */
export type JabatanTakmir = 'ketua' | 'wakil_ketua' | 'sekretaris' | 'bendahara' | 'anggota'
export type StatusTakmir = 'aktif' | 'non_aktif'

export interface Takmir extends BaseEntity {
  jamaahId: string
  jabatan: JabatanTakmir
  periode: string
  status: StatusTakmir
  tanggalMulai: Date
  tanggalSelesai?: Date
}

/** Laravel: Ustadz model - app/Models/Ustadz.php */
export interface Ustadz extends BaseEntity {
  nama: string
  email?: string
  noHp?: string
  alamat?: string
  spesialisasi?: string
  biodata?: string
  photoUrl?: string
}

/** Laravel: Kajian model - app/Models/Kajian.php */
export type StatusKajian = 'scheduled' | 'ongoing' | 'completed' | 'cancelled'
export type JenisKajian = 'rutin' | 'tematik' | 'tahsin' | 'tahfidz' | 'lainnya'

export interface Kajian extends BaseEntity {
  ustadzId: string
  judul: string
  deskripsi?: string
  jenis: JenisKajian
  tanggal: Date
  waktuMulai: string
  waktuSelesai: string
  lokasi?: string
  status: StatusKajian
  maxPeserta?: number
}

/** Laravel: Aset model - app/Models/Aset.php */
export type KategoriAset = 'elektronik' | 'furnitur' | 'kendaraan' | 'bangunan' | 'lainnya'
export type KondisiAset = 'baik' | 'rusak_ringan' | 'rusak_berat' | 'hilang'

export interface Aset extends BaseEntity {
  nama: string
  kategori: KategoriAset
  deskripsi?: string
  jumlah: number
  kondisi: KondisiAset
  nilaiPerolehan?: number
  tanggalPerolehan?: Date
  lokasi?: string
  photoUrl?: string
}

/** Laravel: Notulensi model - app/Models/Notulensi.php */
export interface Notulensi extends BaseEntity {
  agendaId: string
  judul: string
  isi: string
  pencatat: string
  tanggal: Date
  peserta?: string[]
  lampiran?: string[]
}

/** Laravel: Agenda model - app/Models/Agenda.php */
export type StatusAgenda = 'draft' | 'scheduled' | 'ongoing' | 'completed' | 'cancelled'
export type JenisAgenda = 'rapat' | 'kegiatan' | 'pengajian' | 'maintenance' | 'lainnya'

export interface Agenda extends BaseEntity {
  judul: string
  deskripsi?: string
  jenis: JenisAgenda
  tanggal: Date
  waktuMulai: string
  waktuSelesai: string
  lokasi?: string
  penanggungJawab: string
  status: StatusAgenda
}

// ---------------------------------------------------------------------------
// Pagination (Laravel: LengthAwarePaginator)
// ---------------------------------------------------------------------------
export interface PaginationParams {
  page: number
  limit: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  search?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// ---------------------------------------------------------------------------
// API Response (Laravel: JsonResource / API Response trait)
// ---------------------------------------------------------------------------
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
  timestamp: number
}

// ---------------------------------------------------------------------------
// Repository Pattern Interfaces (Laravel: Repository Contract pattern)
// ---------------------------------------------------------------------------

/** Base repository contract -- mirrors Laravel repository interface */
export interface IRepository<T> {
  create(item: T): Promise<T>
  read(id: string): Promise<T | null>
  readAll(tenantId: string, params?: PaginationParams): Promise<PaginatedResponse<T>>
  update(id: string, item: Partial<T>): Promise<T>
  delete(id: string): Promise<void>
  sync?(tenantId: string): Promise<void>
}

/** Auth repository contract -- specialized for auth operations */
export interface IAuthRepository {
  login(credentials: LoginCredentials): Promise<AuthResponse>
  logout(): Promise<void>
  register(data: Omit<User, 'id' | 'createdAt' | 'updatedAt'> & { password: string }): Promise<AuthResponse>
  getMe(): Promise<User>
  restoreSession(): Promise<User | null>
}

// ---------------------------------------------------------------------------
// Service Layer Interfaces (Laravel: Service class contracts)
// ---------------------------------------------------------------------------

/** Base service contract for CRUD modules */
export interface IService<T> {
  fetch(tenantId: string, params?: PaginationParams): Promise<void>
  create(tenantId: string, data: Omit<T, 'id' | 'createdAt' | 'updatedAt'>): Promise<T>
  update(id: string, data: Partial<T>): Promise<T>
  delete(id: string): Promise<void>
  sync(tenantId: string): Promise<void>
}

// ---------------------------------------------------------------------------
// Store Interface (generic Zustand store shape for all CRUD modules)
// ---------------------------------------------------------------------------
export interface ICrudStore<T> {
  items: T[]
  pagination: PaginationParams
  total: number
  isLoading: boolean
  error?: string

  setItems: (items: T[]) => void
  addItem: (item: T) => void
  updateItem: (item: T) => void
  deleteItem: (id: string) => void
  setPagination: (params: PaginationParams) => void
  setLoading: (loading: boolean) => void
  setError: (error?: string) => void
  setTotal: (total: number) => void
  clear: () => void
}
