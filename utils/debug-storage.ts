// Debug utility to check localStorage data
export function debugStorage() {
  if (typeof window === 'undefined') return

  console.log('🔍 === STORAGE DEBUG ===')
  
  // Check user data
  const user = localStorage.getItem('sneaker-user')
  console.log('👤 User:', user ? JSON.parse(user) : 'Not found')
  
  // Check orders data
  const orders = localStorage.getItem('sneaker-orders')
  console.log('📦 Orders:', orders ? JSON.parse(orders) : 'Not found')
  
  // Check favorites data
  const favorites = localStorage.getItem('sneaker-favorites')
  console.log('💖 Favorites:', favorites ? JSON.parse(favorites) : 'Not found')
  
  // Check cart data
  const cart = localStorage.getItem('sneaker-cart')
  console.log('🛒 Cart:', cart ? JSON.parse(cart) : 'Not found')
  
  console.log('🔍 === END DEBUG ===')
}

// Call this function in browser console to debug
if (typeof window !== 'undefined') {
  (window as any).debugStorage = debugStorage
}