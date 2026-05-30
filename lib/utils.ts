import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number | null | undefined): string {
  if (price === null || price === undefined) return '—'
  return `₹${price.toFixed(2)}`
}

export function calcPctChange(oldPrice: number | null, newPrice: number): number | null {
  if (!oldPrice || oldPrice === 0) return null
  return ((newPrice - oldPrice) / oldPrice) * 100
}

export function getChangeColor(changeType: string): string {
  switch (changeType) {
    case 'INCREASE':
      return '#EF4444'
    case 'DECREASE':
      return '#22C55E'
    case 'NEW':
      return '#F59E0B'
    default:
      return '#64748B'
  }
}

export function getChangeBg(changeType: string): string {
  switch (changeType) {
    case 'INCREASE':
      return '#FEF2F2'
    case 'DECREASE':
      return '#F0FDF4'
    case 'NEW':
      return '#FFFBEB'
    default:
      return '#F8FAFC'
  }
}

export function getChangeBorderColor(changeType: string): string {
  switch (changeType) {
    case 'INCREASE':
      return '#EF4444'
    case 'DECREASE':
      return '#22C55E'
    case 'NEW':
      return '#F59E0B'
    default:
      return '#94A3B8'
  }
}

export function getChangeLabel(changeType: string): string {
  switch (changeType) {
    case 'INCREASE':
      return '↑ Increase'
    case 'DECREASE':
      return '↓ Decrease'
    case 'NEW':
      return '✦ New'
    default:
      return '— Unchanged'
  }
}
