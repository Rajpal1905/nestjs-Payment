import { Module } from '@nestjs/common';

import { StripeModule } from './stripe/stripe.module';
import { ConfigModule } from '@nestjs/config';
import { OrderModule } from './order/order.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    StripeModule,
    OrderModule],

})
export class AppModule {}
