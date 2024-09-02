import StripeService from '@/lib/stripe/stripe';
import { ISubscription } from '@/shared/types';
import { CustomError } from '@/shared/validations';
import Stripe from 'stripe';
import { updateProfileSubscription } from '@/app/api/subscription/subscription.service';

export async function getCustomerFromSubscription(
  subscription: Stripe.Subscription,
) {
  if (!subscription?.customer) {
    throw new CustomError('Customer is empty.', {
      message: 'Subscription object customer id not found.',
    });
  }
  const stripe = StripeService.init();
  return (await stripe.getCustomer(
    subscription?.customer as string,
  )) as Stripe.Customer;
}

export async function getPlanDetailsFromSubscription(
  subscription: Stripe.Subscription,
) {
  const item = subscription?.items?.data?.[0] || {};
  const productId = item?.plan?.product;

  if (!productId) {
    throw new CustomError('Product is empty.', {
      message: 'Subscription object product id not found.',
    });
  }

  const stripe = StripeService.init();
  const planDetails = await stripe.getPlanDetails(productId as string);
  return {
    ...planDetails,
    subscriptionId: subscription?.id,
    status: subscription?.status,
  } as ISubscription;
}

export async function handleCustomerSubscriptionUpdate(
  subscription: Stripe.Subscription,
) {
  try {
    const customer = await getCustomerFromSubscription(subscription);
    const userId = customer?.metadata?.uid;
    const planDetails = await getPlanDetailsFromSubscription(subscription);
    if (!userId || !planDetails?.productId) {
      throw new CustomError('Customer/Product is empty.', {
        message: 'Subscription object customer/Product id not found.',
      });
    }

    return await updateProfileSubscription(
      {
        uid: userId,
        subscription: planDetails,
      },
      subscription,
    );
  } catch (error) {
    console.log('Error: handle customer subscription update event');
    throw error;
  }
}
