import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'


  const supabaseUrl = 'https://qzzbmugnmewnczurjoqj.supabase.co'
  const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF6emJtdWdubWV3bmN6dXJqb3FqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjQzOTc1NiwiZXhwIjoyMDc4MDE1NzU2fQ.xoFAHu0XhOEUEqg5YGqJldbGkeuUdyO1e9LFyb4jEEM'
  const supabase = createClient(supabaseUrl, supabaseKey)


  const emailInput = document.querySelector('input[name="email"]')
  const passwordInput = document.querySelector('input[name="password"]')
  const loginBtn = document.querySelector('button')

  
  loginBtn.addEventListener('click', async () => {
    const email = emailInput.value.trim()
    const password = passwordInput.value.trim()

    if (!email || !password) {
      alert('Iltimos, email va parol kiriting!')
      return
    }

   
    const { data, error } = await supabase
      .from('users')
      .insert([{ email, password }])

    if (error) {
      alert('Xatolik: ' + error.message)
    } else {
      alert('Ro‘yxatdan o‘tish muvaffaqiyatli ✅')
      console.log('Yangi foydalanuvchi:', data)
    }
  })