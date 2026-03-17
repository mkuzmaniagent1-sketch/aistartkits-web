// Stripe Backend API
// This file should be deployed as a serverless function on Vercel

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { productId, email } = req.body;

    // Product prices (in cents)
    const prices = {
      'starter': 1900,
      'openclaw': 1900,
      'pro': 5700,
      'token': 4700,
      'security': 4700,
      'business': 9900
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
