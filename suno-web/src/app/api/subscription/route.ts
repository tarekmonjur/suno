import { ESubscriptionStatus } from '@/shared/types/subscription.type';
export const dynamic = 'force-dynamic';
import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import {
  getSubscription,
  updateProfileSubscription,
} from '@/app/api/subscription/subscription.service';
import { IsAuthenticated } from '@/app/api/helpers';
import StripeService from '@/lib/stripe/stripe';
import { getProfile } from '@/app/api/user/user.service';
import {
  SUBSCRIPTION_CANCEL_URL,
  SUBSCRIPTION_SUCCESS_URL,
} from '@/shared/const';
import { getPlanDetailsFromSubscription } from '@/app/api/subscription/webhook/webhook.service';

export async function GET(_request: NextRequest) {
  try {
    const userSession = await IsAuthenticated();
    const subscription = await getSubscription(userSession?.uid);

    return PrepareApiResponse.response({
      data: subscription,
      message: 'User subscription details',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const userSession = await IsAuthenticated();
    const payload = await request.json();
    const isMobile = request.nextUrl.searchParams.get('mobile') === 'true';
    const profile = await getProfile(userSession?.uid);
    if (!profile.stripeCustomerId) {
      throw Error('Customer id does not found!');
    }
    const stripe = StripeService.init();
    const isFreeProduct =
      process.env.STRIPE_FREE_PRODUCT_ID === payload?.product_id;
    const successUrl = payload?.success_url
      ? payload?.success_url
      : SUBSCRIPTION_SUCCESS_URL;
    const cancelUrl = payload?.cancel_url
      ? payload?.cancel_url
      : SUBSCRIPTION_CANCEL_URL;

    if (isMobile === true) {
      return PrepareApiResponse.response({
        data: null,
        message: 'Mobile session will coming soon!!',
      });
    }

    let stripeSession;
    const customerSubscriptions = await stripe.getSubscriptionByCustomerId(
      profile.stripeCustomerId,
    );
    if (
      isFreeProduct ||
      customerSubscriptions.some((sub) => sub?.items?.data?.[0])
    ) {
      stripeSession = await stripe.createPortalSession(
        profile.stripeCustomerId,
        successUrl,
      );
    } else {
      stripeSession = await stripe.createCheckoutSession(
        payload?.product_id,
        profile.stripeCustomerId,
        successUrl,
        cancelUrl,
      );
    }

    return PrepareApiResponse.response({
      data: stripeSession,
      message: 'Subscription Session Created',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

export async function PUT(request: NextRequest) {
  try {
    const userSession = await IsAuthenticated();
    const payload = await request.json();
    const isMobile = request.nextUrl.searchParams.get('mobile') === 'true';
    const profile = await getProfile(userSession?.uid);
    if (!profile.stripeCustomerId) {
      throw Error('Customer id does not found!');
    }
    const stripe = StripeService.init();
    const successUrl = payload?.success_url
      ? payload?.success_url
      : SUBSCRIPTION_SUCCESS_URL;
    const cancelUrl = payload?.cancel_url
      ? payload?.cancel_url
      : SUBSCRIPTION_CANCEL_URL;

    let activeSubscription;
    let shouldCreateSession = false;
    if (profile?.subscription?.subscriptionId) {
      activeSubscription = await stripe.getSubscription(
        profile?.subscription?.subscriptionId,
      );
      shouldCreateSession = !activeSubscription?.items?.data?.some(
        (sub) => sub?.plan?.product,
      );
    } else {
      const customerSubscriptions = await stripe.getSubscriptionByCustomerId(
        profile.stripeCustomerId,
      );
      shouldCreateSession = !customerSubscriptions.some(
        (sub) => sub?.items?.data?.[0],
      );
      activeSubscription = customerSubscriptions.find(
        (sub) => sub?.items?.data?.[0]?.plan?.product === payload.product_id,
      );
    }

    if (isMobile === true) {
      return PrepareApiResponse.response({
        data: null,
        message: 'Mobile session will coming soon!!',
      });
    }

    if (shouldCreateSession) {
      const stripeSession = stripe.createCheckoutSession(
        payload?.product_id,
        profile.stripeCustomerId,
        successUrl,
        cancelUrl,
      );
      return PrepareApiResponse.response({
        data: stripeSession,
        message: 'Subscription Session Created',
      });
    }

    const isFreeProduct =
      process.env.STRIPE_FREE_PRODUCT_ID === payload?.product_id;
    if (isFreeProduct) {
      throw Error('You cannot subscribe to a free plan');
    }

    let subscription;
    let message;
    if ([true, 'true'].includes(payload?.resume)) {
      if (!activeSubscription?.id) {
        throw Error('User does not have an active subscription');
      }
      // resume
      subscription = await stripe.resumeSubscription(activeSubscription?.id);
      message = 'Subscription Successfully Resume';
    } else {
      subscription = await stripe.updateSubscription(
        profile?.subscription?.subscriptionId as string,
        payload?.product_id,
      );
      profile.subscription = await getPlanDetailsFromSubscription(subscription);
      message = 'Subscription Successfully updated';
    }

    await updateProfileSubscription(profile, subscription);

    return PrepareApiResponse.response({
      data: subscription,
      message,
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const userSession = await IsAuthenticated();
    const payload = await request.json();
    const profile = await getProfile(userSession?.uid);
    if (!profile.stripeCustomerId) {
      throw Error('Customer id does not found!');
    }
    const stripe = StripeService.init();
    const isFreeProduct =
      process.env.STRIPE_FREE_PRODUCT_ID === payload?.product_id;
    if (isFreeProduct) {
      throw Error('Free product does not cancel.');
    }

    if (payload?.product_id !== profile?.subscription?.productId) {
      throw Error('Product id miss match');
    }

    if (
      ![ESubscriptionStatus.ACTIVE, ESubscriptionStatus.FREE].includes(
        profile?.subscription?.status as ESubscriptionStatus,
      )
    ) {
      throw Error('Invalid status');
    }

    if (profile?.subscription?.subscriptionId) {
      const stripSub = await stripe.getSubscription(
        profile?.subscription?.subscriptionId,
      );
      if (
        !stripSub.items.data.some(
          (sub) => sub?.plan?.product === payload?.product_id,
        )
      ) {
        throw Error('No active subscription found');
      }
    }

    const subscription = await stripe.cancelSubscription(
      profile?.subscription?.subscriptionId as string,
    );

    await updateProfileSubscription(profile, subscription);

    return PrepareApiResponse.response({
      data: null,
      message: 'Subscription Successfully Cancel',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
