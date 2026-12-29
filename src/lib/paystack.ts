/**
 * Future Paystack Integration Boundary
 *
 * This frontend-only build does NOT collect card details, invoke live checkout,
 * or pretend a payment succeeded. When a backend is added later:
 *
 * 1. Call POST /api/billing/initialize (server uses PAYSTACK_SECRET_KEY)
 *    with { planId, email, billingCycle }.
 * 2. Redirect or launch Paystack Inline with the returned authorization_url / access_code.
 * 3. Verify payment on the server via Paystack webhook (charge.success)
 *    and GET https://api.paystack.co/transaction/verify/:reference.
 * 4. Persist verified subscription entitlement in the database and refresh user profile.
 */

export interface CheckoutIntent {
  planId: 'pro';
  billingCycle: 'monthly' | 'term';
  amountNGN: number;
  email?: string;
}

export interface CheckoutResult {
  status: 'demo_preview_only';
  message: string;
}

export function startPaystackCheckoutPlaceholder(_intent: CheckoutIntent): CheckoutResult {
  return {
    status: 'demo_preview_only',
    message:
      'Billing is not active in this frontend demo. No payment was collected. You can toggle Pro Preview locally in your profile to test locked modules.',
  };
}
