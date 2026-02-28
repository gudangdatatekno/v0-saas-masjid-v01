// API Datasource for server communication
// Laravel equivalent: Http client / Guzzle wrapper

import { ApiResponse } from '@/src/types'

export class APIDatasource {
  private baseUrl = process.env.NEXT_PUBLIC_API_URL || '/api'
  private token: string | null = null

  setToken(token: string): void {
    this.token = token
  }

  clearToken(): void {
    this.token = null
  }

  getToken(): string | null {
    return this.token
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    }
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`
    }
    return headers
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const errorBody = await response.text().catch(() => '')
      throw new Error(
        `API Error [${response.status}]: ${response.statusText}${errorBody ? ` - ${errorBody}` : ''}`
      )
    }

    const result: ApiResponse<T> = await response.json()
    if (!result.success) {
      throw new Error(result.error || 'Unknown API error')
    }

    return result.data!
  }

  async post<T>(endpoint: string, data: unknown): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    })
    return this.handleResponse<T>(response)
  }

  async get<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'GET',
      headers: this.getHeaders(),
    })
    return this.handleResponse<T>(response)
  }

  async put<T>(endpoint: string, data: unknown): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    })
    return this.handleResponse<T>(response)
  }

  async patch<T>(endpoint: string, data: unknown): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    })
    return this.handleResponse<T>(response)
  }

  async delete(endpoint: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    })

    if (!response.ok) {
      throw new Error(`API Error [${response.status}]: ${response.statusText}`)
    }
  }
}

export const apiDatasource = new APIDatasource()
