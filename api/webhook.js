// Stripe Webhook Handler
// Sends email with PDF download link after successful payment

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const sig = req.headers['stripe-signature'];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle successful payment
  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object;
    const email = paymentIntent.receipt_email;
    const productId = paymentIntent.metadata.productId;

    // PDF download links
    const pdfLinks = {
      'starter': 'https://aistartkits.com/downloads/ai-start-kit-starter.html',
      'openclaw': 'https://aistartkits.com/downloads/openclaw-setup-guide.html',
      'pro': 'https://aistartkits.com/downloads/ai-start-kit-pro.html',
      'token': 'https://aistartkits.com/downloads/token-optimization-kit.html',
      'security': 'https://aistartkits.com/downloads/security-hardening-guide.html',
      'business': 'https://aistartkits.com/downloads/ai-business-deployment-guide.html'
    };

    const downloadLink = pdfLinks[productId] || pdfLinks['starter'];

    // Send email with download link
    try {
      const emailResponse = await fetch(`${process.env.VERCEL_URL || 'https://aistartkits.com'}/api/send-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email,
          productId: productId,
          productName: paymentIntent.metadata.productName || 'AI Guide'
        })
      });
      
      if (emailResponse.ok) {
        console.log(`Email sent successfully to ${email}`);
      } else {
        console.error('Failed to send email:', await emailResponse.text());
      }
    } catch (emailError) {
      console.error('Error sending email:', emailError);
    }
  }

  res.status(200).json({ received: true });
}
