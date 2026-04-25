'use server';

import { createClient } from '@supabase/supabase-js';

export async function createKonselorAccount(data: {
  email: string;
  password:  string;
  fullName: string;
  specialization: string[];
  institution: string;
}) {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceRoleKey) {
    return { error: 'Setup Server: SUPABASE_SERVICE_ROLE_KEY belum ditambahkan di .env.local. Anda harus menambahkan service_role key dari dashboard Supabase untuk menggunakan fitur ini.' };
  }

  // Create an admin client bypassing RLS and avoiding session overrides
  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    serviceRoleKey,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );

  // 1. Create the auth user (email_confirm: true bypasses email verification)
  const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
    email: data.email,
    password: data.password,
    email_confirm: true,
  });

  if (authError || !authData.user) {
    return { error: authError?.message || 'Gagal membuat auth user' };
  }

  // 2. The profile is auto-created by the SQL trigger.
  // We just need to update it with the name and role.
  const { error: profileError } = await supabaseAdmin
    .from('profiles')
    .update({ role: 'konselor', full_name: data.fullName })
    .eq('id', authData.user.id);

  if (profileError) {
    return { error: 'Berhasil buat user, tapi gagal update profil: ' + profileError.message };
  }

  // 3. Create the service provider row
  const { error: providerError } = await supabaseAdmin
    .from('service_providers')
    .insert({
      profile_id: authData.user.id,
      specialization: data.specialization,
      institution: data.institution || null,
    });

  if (providerError) {
    return { error: 'Gagal membuat data spesialisasi: ' + providerError.message };
  }

  return { success: true };
}
