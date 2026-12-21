import { Resend } from 'resend';

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!);

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? 'deepakchaudhari705@gmail.com';

  if (!apiKey) {
    console.error('RESEND_API_KEY is not set');
    return Response.json({ error: 'Server configuration error.' }, { status: 500 });
  }

  try {
    const { fullname, email, message } = await request.json();
    if (![fullname, email, message].every((v) => typeof v === 'string' && v.trim())) {
      return Response.json({ error: 'All fields are required.' }, { status: 400 });
    }

    const { data, error } = await new Resend(apiKey).emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to: [to],
      reply_to: email,
      subject: `New message from ${fullname} on your portfolio`,
      html: `<p>You received a new message from your portfolio contact form.</p>
             <p><strong>Name:</strong> ${escapeHtml(fullname)}</p>
             <p><strong>Email:</strong> ${escapeHtml(email)}</p>
             <p><strong>Message:</strong></p>
             <p>${escapeHtml(message).replace(/\n/g, '<br/>')}</p>`,
    });

    if (error) {
      console.error('Resend API error:', error);
      return Response.json({ error: error.message }, { status: 400 });
    }
    return Response.json(data, { status: 200 });
  } catch (error) {
    console.error('Contact form error:', error);
    return Response.json({ error: 'Unable to send message.' }, { status: 500 });
  }
}
