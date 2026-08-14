import bcrypt from 'bcryptjs'
import { createClient } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  const { id, password } = await readBody(event)

  if (!id || !password) {
    throw createError({ statusCode: 400, statusMessage: 'Missing id or password' })
  }

  const company = 'CV Bonanza Berkah Gemilang'

  const config = useRuntimeConfig()

  const supabase = createClient(config.supabaseUrl, config.supabaseServiceKey)

  const { data: employee, error } = await supabase
    .from('employees')
    .select('id, name, position, phone, password_hash')
    .eq('id', id)
    .single()

  if (error || !employee) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid credentials' })
  }

  const isValid = await bcrypt.compare(password, employee.password_hash)
  if (!isValid) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid credentials' })
  }

  return {
    id: employee.id,
    name: employee.name,
    company: company,
    position: employee.position,
    phone: employee.phone,
    message: 'This employee is valid and verified as part of CV Bonanza Berkah Gemilang.',
    photo: `/photos/${employee.id}.webp`,
  }
})
