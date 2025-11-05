import { Controller, Post, Req, Res, HttpStatus } from '@nestjs/common';
import type { Request, Response } from 'express';
import Stripe from 'stripe';


@Controller('stripe')
export class StripeWebhookController {
private stripe: Stripe;


constructor() {
this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2025-10-29.clover' });
}


@Post('webhook')
async handleWebhook(@Req() req: Request, @Res() res: Response) {
const sig = req.headers['stripe-signature'] as string | undefined;
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;


let event: Stripe.Event;


try {
// req.body is a Buffer because of express.raw() in main.ts
console.log('Raw body:', req.body);
event = this.stripe.webhooks.constructEvent(req.body as Buffer, sig!, webhookSecret);
console.log('✅ Webhook verified:', event.id);
} catch (err) {
console.error('⚠️ Webhook signature verification failed.', err.message);
return res.status(HttpStatus.BAD_REQUEST).send(`Webhook Error: ${err.message}`);
}


// Handle the event
switch (event.type) {
case 'payment_intent.succeeded':
const pi = event.data.object as Stripe.PaymentIntent;
// TODO: mark order paid in DB using pi.metadata.orderId
console.log(`PaymentIntent for ${pi.amount} succeeded.`);
break;


case 'payment_intent.payment_failed':
const failed = event.data.object as Stripe.PaymentIntent;
console.log(`Payment failed: ${failed.last_payment_error?.message}`);
break;


// add other events you care about
default:
console.log(`Unhandled event type ${event.type}`);
}


res.json({ received: true });
}
}