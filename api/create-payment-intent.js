// Stripe Backend API
// This file should be deployed as a serverless function on Vercel

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { productId, email } = req.body;

    // Product prices (in cents) - UPDATED 2026
    const prices = {
      'starter': 900,           // $9
      'openclaw': 900,          // $9
      'pro': 6700,              // $67
      'token': 1200,            // $12
      'security': 1200,         // $12
      'business': 1900,         // $19
      'agents-masterclass': 1500,      // $15
      'prompt-bible': 1200,            // $12
      'local-ai': 900,                 // $9
      'communication-mastery': 1500,   // $15
      'voice-agent': 1900,             // $19
      'email-assistant': 1200,         // $12
      'visual-masterclass': 1900,      // $19
      'video-youtube': 1700,           // $17
      'self-documentation': 1400,      // $14
      'nemoclaw': 1900                 // $19
    };

    const amount = prices[productId] || 1900;

    // Create PaymentIntent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount,
      currency: 'usd',
      receipt_email: email,
      metadata: {
        productId: productId,
        customerEmail: email
      }
    });

    res.status(200).json({
      clientSecret: paymentIntent.client_secret
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
}
