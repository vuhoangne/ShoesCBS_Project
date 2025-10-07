// Utility to reset localStorage for debugging
export function resetSneakerStorage() {
  if (typeof window === 'undefined') return

  const keysToRemove = [
    'sneaker-user',
    'sneaker-users', 
    'sneaker-orders',
    'sneaker-favorites',
    'sneaker-cart',
    'sneaker-cleaned'
  ]

  keysToRemove.forEach(key => {
    localStorage.removeItem(key)
  })

  console.log('🗑️ Cleared all sneaker storage data')
  
  // Reload page to reset state
  window.location.reload()
}

// Make available in console for debugging
if (typeof window !== 'undefined') {
  (window as any).resetSneakerStorage = resetSneakerStorage
}