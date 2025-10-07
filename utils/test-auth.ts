// Test authentication persistence
export function testAuthPersistence() {
  if (typeof window === 'undefined') return

  console.log('🧪 === AUTH PERSISTENCE TEST ===')
  
  // Test 1: Check current localStorage
  const currentUser = localStorage.getItem('sneaker-user')
  console.log('1️⃣ Current user in localStorage:', currentUser)
  
  // Test 2: Try to save a test user
  const testUser = {
    id: 999,
    name: "Test User",
    email: "test@test.com"
  }
  
  localStorage.setItem('sneaker-user', JSON.stringify(testUser))
  console.log('2️⃣ Saved test user:', testUser)
  
  // Test 3: Try to retrieve it immediately
  const retrieved = localStorage.getItem('sneaker-user')
  console.log('3️⃣ Retrieved test user:', retrieved)
  
  // Test 4: Parse and compare
  try {
    const parsed = JSON.parse(retrieved || '{}')
    console.log('4️⃣ Parsed test user:', parsed)
    console.log('5️⃣ IDs match:', parsed.id === testUser.id)
  } catch (e) {
    console.error('❌ Parse error:', e)
  }
  
  // Test 5: Restore original user if exists
  if (currentUser) {
    localStorage.setItem('sneaker-user', currentUser)
    console.log('6️⃣ Restored original user')
  } else {
    localStorage.removeItem('sneaker-user')
    console.log('6️⃣ No original user to restore')
  }
  
  console.log('🧪 === END TEST ===')
}

// Make available globally
if (typeof window !== 'undefined') {
  (window as any).testAuthPersistence = testAuthPersistence
}