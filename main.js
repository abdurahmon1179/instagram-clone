import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

// 🔑 Sizning Supabase ma’lumotlaringiz
const supabaseUrl = 'https://oemprrasfzmufylngbwi.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9lbXBycmFzZnptdWZ5bG5nYndpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI0NDI4NzQsImV4cCI6MjA3ODAxODg3NH0.qXrevHsFtZkptF7COHKQteRL_z8R3J2EPsdW5gV1ock'
const supabase = createClient(supabaseUrl, supabaseKey)

// 🧩 Elementlarni olish
const usernameInput = document.querySelector('input[name="email"]')
const passwordInput = document.querySelector('input[name="password"]')
const loginBtn = document.querySelector('button')

// 🔘 Tugmaga bosilganda
loginBtn.addEventListener('click', async () => {
  const username = usernameInput.value.trim()
  const password = passwordInput.value.trim()

  if (!username || !password) {
    alert('Iltimos, username va parol kiriting!')
    return
  }

  // 🗄 Supabase "users" jadvaliga yozish
  const { data, error } = await supabase
    .from('users')
    .insert([{ username, password }])

  if (error) {
    alert('Xatolik: ' + error.message)
    console.error(error)
  } else {
    alert('Ro‘yxatdan o‘tish muvaffaqiyatli ✅')
    console.log('Yangi foydalanuvchi:', data)
  }
})
