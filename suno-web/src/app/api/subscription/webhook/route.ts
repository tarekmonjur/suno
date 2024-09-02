export const dynamic = 'force-dynamic';
import StripeService from '@/lib/stripe/stripe';
import { HttpStatus } from '@/shared/types';
import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { handleCustomerSubscriptionUpdate } from './webhook.service';

export async function POST(request: NextRequest) {
  try {
    const stripeSignature = request.headers.get('stripe-signature');
    if (!stripeSignature) {
      return PrepareApiResponse.response({
        data: null,
        message: 'Signature not found',
        statusCode: HttpStatus.BAD_REQUEST,
      });
    }

    const stripe = StripeService.init();
    const event = stripe.stripe.webhooks.constructEvent(
      await request.text(),
      stripeSignature,
      process.env.STRIPE_WEBHOOK_SECRET as string,
    );
    const subscriptionObject = event?.data?.object;
    // console.log('subscription==================', subscriptionObject);
    if (subscriptionObject?.object !== 'subscription') {
      return PrepareApiResponse.response({
        data: {},
        message: 'Webhook Success',
      });
    }

    switch (event.type) {
      case 'customer.subscription.created':
      case 'customer.subscription.updated':
        await handleCustomerSubscriptionUpdate(subscriptionObject);
        break;
      case 'customer.subscription.deleted':
        await handleCustomerSubscriptionUpdate(subscriptionObject);
        break;
      case 'customer.subscription.paused':
        await handleCustomerSubscriptionUpdate(subscriptionObject);
        break;
      case 'customer.subscription.resumed':
        await handleCustomerSubscriptionUpdate(subscriptionObject);
        break;
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    return PrepareApiResponse.response({
      data: {},
      message: 'Webhook Success',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
