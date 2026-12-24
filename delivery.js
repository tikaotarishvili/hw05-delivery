// This program calculates delivery cost.
// Delivery is free for members and orders of 50 or more.
// Otherwise, delivery costs 3 + 0.5 per kilometer.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;
// calculation
let deliveryFee = 3 + 0.5 * distanceKm;
// decision
let isFreeDelivery;
if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
  isFreeDelivery = true;
} else {
  isFreeDelivery = false;
}
// result
if (isFreeDelivery) {
  console.log(`Your order total is ${orderTotal} GEL. Delivery is free!`);
} else {
  console.log(
    `Your order total is ${orderTotal} GEL. Delivery costs ${deliveryFee} GEL.`,
  );
}
