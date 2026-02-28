// Auth Repository - implements IAuthRepository contract
// Laravel equivalent: app/Repositories/AuthRepository.php

import { User, IAuthRepository, LoginCredentials, AuthResponse } from '@/src/types'
import { apiDatasource } from '@/src/datasource/APIDatasource'
import { indexedDBDatasource } from '@/src/datasource/IndexedDBDatasource'

export class AuthRepository implements IAuthRepository {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await apiDatasource.post<AuthResponse>('/auth/login', credentials)
      apiDatasource.setToken(response.token)
      if (typeof window !== 'undefined') {
        localStorage.setItem('authToken', response.token)
      }
      await indexedDBDatasource.create('users', response.user)
      return response
    } catch (error) {
      throw new Error(`Login failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  async logout(): Promise<void> {
    try {
      apiDatasource.clearToken()
      if (typeof window !== 'undefined') {
        localStorage.removeItem('authToken')
      }
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  async getMe(): Promise<User> {
    try {
      const response = await apiDatasource.get<User>('/auth/me')
      await indexedDBDatasource.create('users', response)
      return response
    } catch (error) {
      throw new Error(`Failed to get user: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  async register(
    data: Omit<User, 'id' | 'createdAt' | 'updatedAt'> & { password: string }
  ): Promise<AuthResponse> {
    try {
      const response = await apiDatasource.post<AuthResponse>('/auth/register', data)
      apiDatasource.setToken(response.token)
      if (typeof window !== 'undefined') {
        localStorage.setItem('authToken', response.token)
      }
      await indexedDBDatasource.create('users', response.user)
      return response
    } catch (error) {
      throw new Error(`Registration failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  async restoreSession(): Promise<User | null> {
    if (typeof window === 'undefined') return null

    const token = localStorage.getItem('authToken')
    if (!token) return null

    try {
      apiDatasource.setToken(token)
      const user = await this.getMe()
      return user
    } catch {
      localStorage.removeItem('authToken')
      apiDatasource.clearToken()
      return null
    }
  }
}

export const authRepository = new AuthRepository()
