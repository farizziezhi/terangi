'use server';

import { createClient } from '@supabase/supabase-js';

type EmailData = {
  appointmentId: string;
  userId: string;
  userName: string;
  status: 'approved' | 'rejected';
  rejectionNote?: string;
  meetingLink?: string;
};

export async function sendAppointmentEmail(data: EmailData) {
  try {
    // 1. Dapatkan Email Pengguna dari Supabase Auth
    // Kita gunakan service_role key untuk bisa membaca auth.users
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { data: userData, error: userError } = await supabase.auth.admin.getUserById(data.userId);

    if (userError || !userData.user?.email) {
      console.error('Failed to fetch user email:', userError);
      return { success: false, error: 'User email not found' };
    }

    const userEmail = userData.user.email;
    const isApproved = data.status === 'approved';

    // 2. Kirim email via Resend
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        // Gunakan email onboarding testing bawaan Resend karena domain belum terverifikasi
        from: 'Terangi <onboarding@resend.dev>',
        to: userEmail,
        subject: isApproved ? 'Sesi Anda Disetujui ✅' : 'Update Status Sesi Anda',
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #eee;border-radius:8px;">
            <h2 style="color:${isApproved ? '#10B981' : '#EF4444'}">
              ${isApproved ? '✅ Sesi Anda Disetujui' : '❌ Sesi Tidak Dapat Dikonfirmasi'}
            </h2>
            <p>Halo <strong>${data.userName}</strong>,</p>
            ${isApproved
              ? `<p>Jadwal sesi Anda bersama konselor telah dikonfirmasi dan disetujui.</p>
                 ${data.meetingLink ? `
                 <div style="margin: 24px 0; padding: 16px; background-color: #f3f4f6; border-radius: 8px;">
                   <p style="margin: 0; font-weight: bold;">Link Pertemuan Daring:</p>
                   <a href="${data.meetingLink}" style="color: #3b82f6; text-decoration: none; word-break: break-all;">${data.meetingLink}</a>
                 </div>` : ''}`
              : `<p>Mohon maaf, sesi yang Anda ajukan tidak dapat dikonfirmasi saat ini oleh konselor.</p>
                 ${data.rejectionNote ? `<div style="margin: 24px 0; padding: 16px; background-color: #fef2f2; border-left: 4px solid #ef4444; border-radius: 4px;">
                   <p style="margin: 0; color: #991b1b;"><strong>Alasan Penolakan:</strong><br/>${data.rejectionNote}</p>
                 </div>` : ''}`
            }
            <p style="margin-top:32px;color:#6b7280;font-size:14px;">Terima kasih telah mempercayakan perjalanan Anda bersama Terangi.<br/>— Tim Terangi</p>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error('Resend Error:', errorText);
      return { success: false, error: 'Failed to send email via Resend' };
    }

    return { success: true };
  } catch (error: unknown) {
    console.error('Email error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return { success: false, error: message };
  }
}
