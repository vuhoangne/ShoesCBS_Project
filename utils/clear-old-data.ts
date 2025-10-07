// Utility to clear old project data from localStorage
export function clearOldProjectData() {
  if (typeof window === 'undefined') return

  // List of keys that might contain old project data (exclude sneaker keys)
  const keysToCheck = [
    'user',
    'registered-users', 
    'cart-items',
    'hotel-user',
    'hotel-users',
    'hotel-bookings'
  ]

  keysToCheck.forEach(key => {
    // Skip sneaker-specific keys to avoid deleting current project data
    if (key.startsWith('sneaker-')) {
      return
    }

    const data = localStorage.getItem(key)
    if (data) {
      try {
        const parsed = JSON.parse(data)
        // Check if data contains hotel/accommodation related content
        const dataString = JSON.stringify(parsed).toLowerCase()
        if (dataString.includes('nhà nghỉ') || 
            dataString.includes('hotel') || 
            dataString.includes('admin nhà nghỉ') ||
            dataString.includes('accommodation') ||
            dataString.includes('admin@nhanghi54.com')) {
          console.log(`Removing old project data from key: ${key}`)
          localStorage.removeItem(key)
        }
      } catch (e) {
        // If it's not JSON, check string content
        if (data.toLowerCase().includes('nhà nghỉ') || 
            data.toLowerCase().includes('hotel') ||
            data.toLowerCase().includes('admin nhà nghỉ') ||
            data.toLowerCase().includes('admin@nhanghi54.com')) {
          console.log(`Removing old project data from key: ${key}`)
          localStorage.removeItem(key)
        }
      }
    }
  })

  console.log('✅ Cleaned up old project data from localStorage')
}

// Initialize clean sneaker project data
export function initializeSneakerData() {
  clearOldProjectData()
  
  // Set up clean sneaker project data
  const sneakerUsers = [{
    id: 1,
    name: "Cybersoft",
    email: "demo@cybersoft.com", 
    password: "123456",
    phone: "+84987654321",
    gender: "male",
    avatar: "https://ui-avatars.com/api/?name=Cybersoft&background=4f46e5"
  }]
  
  localStorage.setItem('sneaker-users', JSON.stringify(sneakerUsers))
  console.log('✅ Initialized clean sneaker project data')
}