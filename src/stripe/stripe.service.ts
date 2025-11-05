// import { Injectable } from '@nestjs/common';
// import Stripe from 'stripe';
// import { Cart } from './Cart.model';

// @Injectable()
// export class StripeService {
// private stripe
// constructor() {
//     this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
//         apiVersion: '2025-10-29.clover',
//     });
// }

// checkout(cart :Cart){
//     const totalAmount = cart.reduce((total, item) => total + item.price * item.quantity, 0);

//     return this.stripe.paymentIntents.create({
//         amount: totalAmount * 100, // amount in cents
//         currency: 'usd',
//         payment_method_types: ['card'],
//     });
// }   



// }

import { Injectable } from '@nestjs/common';
import Stripe from 'stripe';
import type { Cart } from './Cart.model';


@Injectable()
export class StripeService {
private stripe: Stripe;


constructor() {
this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
apiVersion: '2025-10-29.clover',
}); 
}


async createPaymentIntent(cart: Cart, opts?: { currency?: string; orderId?: string; receipt_email?: string }) {
const currency = opts?.currency ?? 'usd';


const totalAmount = cart
.reduce((total, item) => total + item.price * item.quantity, 0);


const amountInCents = Math.round(totalAmount * 100);


const paymentIntent = await this.stripe.paymentIntents.create({
amount: amountInCents,
currency,
payment_method_types: ['card'],
metadata: {
orderId: opts?.orderId ?? 'unknown',
},
receipt_email: opts?.receipt_email,
});


return paymentIntent;
}
}