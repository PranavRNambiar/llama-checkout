const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2025-03-31.basil' });

module.exports = async (req, res) => {
    if (req.method !== 'POST') { res.status(405).json({ error: 'Method not allowed' }); return; }
    try {
          const base = `https://${req.headers.host}`;
          const session = await stripe.checkout.sessions.create({
                  mode: 'subscription',
                  line_items: [{ price: process.env.STRIPE_PRICE_ID, quantity: 1 }],
                  success_url: `${base}/?success=1`,
                  cancel_url: `${base}/?canceled=1`,
                  allow_promotion_codes: true,
          });
          res.status(200).json({ url: session.url });
    } catch (err) {
          res.status(500).json({ error: err.message });
    }
};
