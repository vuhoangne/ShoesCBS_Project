// Secure localStorage wrapper to prevent data loss
class SecureStorage {
  private prefix = 'sneaker-'
  
  setItem(key: string, value: any): void {
    if (typeof window === 'undefined') return
    
    try {
      const fullKey = this.prefix + key
      const stringValue = JSON.stringify(value)
      
      // Double-save to prevent loss
      localStorage.setItem(fullKey, stringValue)
      localStorage.setItem(fullKey + '-backup', stringValue)
      
      console.log(`💾 SecureStorage.setItem: ${fullKey}`, value)
      
      // Verify save
      const verification = localStorage.getItem(fullKey)
      if (!verification) {
        console.error(`❌ Failed to save ${fullKey}`)
      }
    } catch (error) {
      console.error('❌ SecureStorage.setItem error:', error)
    }
  }
  
  getItem(key: string): any {
    if (typeof window === 'undefined') return null
    
    try {
      const fullKey = this.prefix + key
      let value = localStorage.getItem(fullKey)
      
      // If main key is missing, try backup
      if (!value) {
        value = localStorage.getItem(fullKey + '-backup')
        if (value) {
          console.log(`🔄 Restored ${fullKey} from backup`)
          // Restore main key
          localStorage.setItem(fullKey, value)
        }
      }
      
      if (value) {
        const parsed = JSON.parse(value)
        console.log(`📦 SecureStorage.getItem: ${fullKey}`, parsed)
        return parsed
      }
      
      return null
    } catch (error) {
      console.error('❌ SecureStorage.getItem error:', error)
      return null
    }
  }
  
  removeItem(key: string): void {
    if (typeof window === 'undefined') return
    
    const fullKey = this.prefix + key
    localStorage.removeItem(fullKey)
    localStorage.removeItem(fullKey + '-backup')
    console.log(`🗑️ SecureStorage.removeItem: ${fullKey}`)
  }
  
  clear(): void {
    if (typeof window === 'undefined') return
    
    const keys = Object.keys(localStorage)
    keys.forEach(key => {
      if (key.startsWith(this.prefix)) {
        localStorage.removeItem(key)
      }
    })
    console.log('🗑️ SecureStorage.clear: all sneaker data')
  }
}

export const secureStorage = new SecureStorage()