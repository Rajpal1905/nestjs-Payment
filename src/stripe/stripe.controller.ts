import { Body, Controller, Post } from '@nestjs/common';
import { StripeService } from './stripe.service';
import type { Cart } from './Cart.model';


@Controller('stripe')
export class StripeController {
constructor(private stripeService: StripeService) {}


@Post('checkout')
async checkout(@Body() body: { cart: Cart; orderId?: string; email?: string }) {
const { cart, orderId, email } = body;
const paymentIntent = await this.stripeService.createPaymentIntent(cart, { orderId, receipt_email: email });


return { clientSecret: paymentIntent.client_secret, amount: paymentIntent.amount };
}
}