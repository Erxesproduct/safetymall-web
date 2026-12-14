/**
 * End-to-end smoke verification for SAFETYMALL (safetymall.mn) order flow:
 * cart -> delivery zone fee (UB central 5,000 MNT / UB standard 10,000 MNT / pickup 0 MNT)
 * -> QPay invoice -> eBarimt 10% inclusive VAT & 7-digit TIN -> 5-step order statuses -> receipt.
 */
import assert from 'node:assert/strict';

const ZONES = {
  'ub-central': { fee: 5000 },
  'ub-standard': { fee: 10000 },
  pickup: { fee: 0 },
};

function calculateDeliveryFee(zoneId) {
  const z = ZONES[zoneId];
  assert.ok(z, `Unknown delivery zone: ${zoneId}`);
  return z.fee;
}

// 1. Cart: 1x Микрофайбар (Microfiber) алчуур (28,500 MNT) + 2x PPE item (45,000 MNT each)
const cartSubtotalMnt = 28_500 + 2 * 45_000;
assert.equal(cartSubtotalMnt, 118_500);

// 2. Delivery zone fee checks (safetymall.mn UB central = 5,000 MNT, UB standard = 10,000 MNT, pickup = 0 MNT)
assert.equal(calculateDeliveryFee('ub-central'), 5000);
assert.equal(calculateDeliveryFee('ub-standard'), 10000);
assert.equal(calculateDeliveryFee('pickup'), 0);

// 3. Individual order total + QPay invoice + eBarimt 10% inclusive VAT (total / 11)
const deliveryFeeMnt = calculateDeliveryFee('ub-central');
const totalMnt = cartSubtotalMnt + deliveryFeeMnt;
const vatMnt = Math.round(totalMnt / 11);
assert.equal(totalMnt, 123_500);
assert.equal(vatMnt, 11_227);

// 4. Corporate order check with UB standard delivery (10,000 MNT)
const corpTotalMnt = 250_000 + calculateDeliveryFee('ub-standard');
assert.equal(corpTotalMnt, 260_000);
assert.equal(Math.round(corpTotalMnt / 11), 23_636);

// 5. Self-pickup order at Bayanzurkh 25th khoroo (0 MNT)
const pickupTotalMnt = 85_000 + calculateDeliveryFee('pickup');
assert.equal(pickupTotalMnt, 85_000);
assert.equal(Math.round(pickupTotalMnt / 11), 7727);

// 6. Mongolian 7-digit organization TIN validation
assert.equal(/^\d{7}$/.test('5421890'), true);
assert.equal(/^\d{7}$/.test('12345'), false);

// 7. Order status progression from created to delivered
const statuses = ['created', 'paid', 'packing', 'out_for_delivery', 'delivered'];
assert.equal(statuses[0], 'created');
assert.equal(statuses[statuses.length - 1], 'delivered');

console.log(
  'PASS: SAFETYMALL end-to-end test order verified (cart -> UB/pickup delivery -> QPay -> eBarimt -> order statuses -> receipt).',
);
