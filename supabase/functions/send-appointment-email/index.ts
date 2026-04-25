import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

serve(async (req) => {
  try {
    const { appointment_id, status, rejection_note } = await req.json();

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    // Get appointment + user data
    const { data: appt } = await supabase
      .from('appointments')
      .select('*, profiles!user_id(full_name)')
      .eq('id', appointment_id)
      .single();

    if (!appt) {
      return new Response(JSON.stringify({ error: 'Appointment not found' }), { status: 404 });
    }

    const { data: { user } } = await supabase.auth.admin.getUserById(appt.user_id);
    if (!user?.email) {
      return new Response(JSON.stringify({ error: 'User email not found' }), { status: 404 });
    }

    const isApproved = status === 'approved';
    const userName = appt.profiles?.full_name || 'Pengguna';

    // Send email via Resend
    const emailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${Deno.env.get('RESEND_API_KEY')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Terangi <notifikasi@terangi.id>',
        to: user.email,
        subject: isApproved ? 'Sesi Anda Disetujui ✅' : 'Update Status Sesi Anda',
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;">
            <h2 style="color:${isApproved ? '#10B981' : '#EF4444'}">
              ${isApproved ? '✅ Sesi Anda Disetujui' : '❌ Sesi Tidak Dapat Dikonfirmasi'}
            </h2>
            <p>Halo ${userName},</p>
            ${isApproved
              ? `<p>Jadwal sesi Anda telah dikonfirmasi.</p>
                 ${appt.meeting_link ? `<p>Link meeting: <a href="${appt.meeting_link}">${appt.meeting_link}</a></p>` : ''}`
              : `<p>Mohon maaf, sesi Anda tidak dapat dikonfirmasi saat ini.</p>
                 ${rejection_note ? `<p>Alasan: ${rejection_note}</p>` : ''}`
            }
            <p style="margin-top:24px;color:#666;">— Tim Terangi</p>
          </div>
        `,
      }),
    });

    const emailData = await emailRes.json();
    return new Response(JSON.stringify({ success: true, email: emailData }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), { status: 500 });
  }
});
