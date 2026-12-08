// Placeholder payment helpers. Real eSewa and Khalti calls must go through a
// server (for example a Supabase Edge Function) so secret keys never reach the browser.

const providers = {
  esewa: { label: "eSewa" },
  khalti: { label: "Khalti" },
};

export function startPayment(providerName, amount) {
  const provider = providers[providerName];
  if (!provider) {
    throw new Error(`Unknown payment provider: ${providerName}`);
  }
  alert(`${provider.label} payment of Rs. ${amount} will be connected here.`);
}
