// Send email with PDF download link using Resend
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { email, productId, productName } = req.body;

    // PDF download links - ažurirano sa svim proizvodima
    const pdfLinks = {
      'starter': 'https://aistartkits.com/downloads/ai-start-kit-starter.html',
      'openclaw': 'https://aistartkits.com/downloads/openclaw-setup-guide.html',
      'pro': 'https://aistartkits.com/downloads/ai-start-kit-pro.html',
      'token': 'https://aistartkits.com/downloads/token-optimization-kit.html',
      'security': 'https://aistartkits.com/downloads/security-hardening-guide.html',
      'business': 'https://aistartkits.com/downloads/ai-business-deployment-guide.html',
      'agents-masterclass': 'https://aistartkits.com/downloads/ai-agents-masterclass.html',
      'prompt-bible': 'https://aistartkits.com/downloads/prompt-engineering-bible.html',
      'local-ai': 'https://aistartkits.com/downloads/local-ai-setup-guide.html',
      'communication-mastery': 'https://aistartkits.com/downloads/ai-communication-mastery.html',
      'voice-agent': 'https://aistartkits.com/downloads/voice-ai-agent-guide.html',
      'email-assistant': 'https://aistartkits.com/downloads/ai-email-assistant.html',
      'visual-masterclass': 'https://aistartkits.com/downloads/openclaw-visual-masterclass.html',
      'video-youtube': 'https://aistartkits.com/downloads/ai-video-youtube-guide.html',
      'self-documentation': 'https://aistartkits.com/downloads/ai-self-documentation.html',
      'nemoclaw': 'https://aistartkits.com/downloads/nemoclaw-guide.html'
    };

    const downloadLink = pdfLinks[productId] || pdfLinks['starter'];

    // Send email
    const { data, error } = await resend.emails.send({
      from: 'AI Start Kits <downloads@aistartkits.com>',
      to: email,
      subject: `Your ${productName || 'AI Guide'} Download`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #333;">Thank you for your purchase!</h1>
          <p>Hi there,</p>
          <p>Thank you for purchasing <strong>${productName || 'AI Guide'}</strong>.</p>
          <p>You can download your guide here:</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${downloadLink}" 
               style="background: #0070f3; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
              Download Now
            </a>
          </div>
          <p>Or copy this link: ${downloadLink}</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
          <p style="color: #666; font-size: 14px;">
            Need help? Reply to this email or contact us at support@aistartkits.com
          </p>
        </div>
      `
    });

    if (error) {
      console.error('Email error:', error);
      return res.status(500).json({ error: error.message });
    }

    res.status(200).json({ success: true, messageId: data?.id });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
}
