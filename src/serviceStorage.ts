export type SavedService = {
  id: number
  name: string
  category: 'Visa' | 'Tour' | 'Umrah' | 'Ticket' | 'Other'
  destination: string
  shortDescription: string
  detailedDescription: string
  code: string
  serviceType: 'Standard' | 'Package' | 'Variable'
  status: 'Active' | 'Inactive' | 'Draft' | 'Archived'
  allowDiscount: boolean
  showOnClientPortal: boolean
  basePrice: number
  taxType: 'Percentage' | 'Fixed'
  taxRate: number
  processingTime: string
  validityDays: number | null
  displayOrder: number
  inclusions: string[]
  imageDataUrl?: string
}

const STORAGE_KEY = 'visaerp-saved-services'
const categoryValues = ['Visa', 'Tour', 'Umrah', 'Ticket', 'Other']
const serviceTypeValues = ['Standard', 'Package', 'Variable']

function isSavedService(value: unknown): value is SavedService {
  if (!value || typeof value !== 'object') return false
  const service = value as Record<string, unknown>
  return typeof service.id === 'number'
    && typeof service.name === 'string'
    && categoryValues.includes(String(service.category))
    && typeof service.shortDescription === 'string'
    && typeof service.detailedDescription === 'string'
    && typeof service.code === 'string'
    && serviceTypeValues.includes(String(service.serviceType))
    && ['Active', 'Inactive', 'Draft', 'Archived'].includes(String(service.status))
    && typeof service.destination === 'string'
    && typeof service.allowDiscount === 'boolean'
    && typeof service.showOnClientPortal === 'boolean'
    && typeof service.basePrice === 'number'
    && (service.taxType === 'Percentage' || service.taxType === 'Fixed')
    && typeof service.taxRate === 'number'
    && typeof service.processingTime === 'string'
    && (service.validityDays === null || typeof service.validityDays === 'number')
    && typeof service.displayOrder === 'number'
    && Array.isArray(service.inclusions)
    && service.inclusions.every(item => typeof item === 'string')
    && (service.imageDataUrl === undefined || typeof service.imageDataUrl === 'string')
}

export function readSavedServices(): SavedService[] {
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (!stored) return []
  const parsed: unknown = JSON.parse(stored)
  if (!Array.isArray(parsed) || !parsed.every(isSavedService)) {
    throw new Error('Saved service data is invalid. Clear the saved service data and try again.')
  }
  return parsed
}

export function addSavedService(service: Omit<SavedService, 'id'>): SavedService {
  const saved = readSavedServices()
  const newService = { ...service, id: Math.max(24, ...saved.map(item => item.id)) + 1 }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...saved, newService]))
  return newService
}

export function updateSavedService(id: number, updates: Partial<Omit<SavedService, 'id'>>): void {
  const saved = readSavedServices()
  const index = saved.findIndex(service => service.id === id)
  if (index < 0) throw new Error(`Saved service ${id} was not found.`)
  saved[index] = { ...saved[index], ...updates }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
}

export function removeSavedService(id: number): void {
  const saved = readSavedServices()
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved.filter(service => service.id !== id)))
}
