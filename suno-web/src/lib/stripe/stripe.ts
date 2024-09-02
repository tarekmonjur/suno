import {
  ESubscriptionStatus,
  ICreateCustomer,
  ISubscription,
} from '@/shared/types';
import Stripe from 'stripe';
import StripeError from './stripeError';

export default class StripeService {
  static instance = null as unknown as StripeService;
  stripe: Stripe;

  constructor() {
    this.stripe = new Stripe(String(process.env.STRIPE_SECRET_KEY));
  }

  static init() {
    if (this.instance && this.instance?.stripe) {
      return this.instance;
    } else {
      this.instance = new StripeService();
    }
    return this.instance;
  }

  preparePlanDetails(product = {} as Stripe.Product, isFree = false) {
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 30);

    return {
      productId: product?.id ?? String(process.env.STRIPE_FREE_PRODUCT_ID),
      planName: product?.name ?? 'Basic Plan',
      startDate: new Date().toISOString(),
      endDate: endDate.toISOString(),
      status: isFree
        ? ESubscriptionStatus.FREE
        : product?.active
          ? ESubscriptionStatus.PENDING
          : ESubscriptionStatus.FREE,
      creditsLimit: +(product?.metadata?.credits_limit ?? 50),
      creditsUsage: 0,
      creditsRemain: +(product?.metadata?.credits_limit ?? 50),
      songsLimit: +(product?.metadata?.songs_limit ?? 10),
      songsUsage: 0,
      songsRemain: +(product?.metadata?.songs_limit ?? 10),
      jobsLimit: +(product?.metadata?.jobs_at_once ?? 2),
      jobsUsage: 0,
      jobsRemain: +(product?.metadata?.jobs_at_once ?? 2),
    } as ISubscription;
  }

  async getFreePlanDetails() {
    try {
      const product = await this.getProduct(
        String(process.env.STRIPE_FREE_PRODUCT_ID),
      );
      return this.preparePlanDetails(product, true);
    } catch (error) {
      console.warn('Stripe plan details error:', error);
      return this.preparePlanDetails();
    }
  }

  async getPlanDetails(productId: string) {
    try {
      const product = await this.getProduct(productId);
      return this.preparePlanDetails(product);
    } catch (error) {
      console.warn('Stripe plan details error:', error);
      throw new StripeError(error);
    }
  }

  async createCustomer(customerInfo: ICreateCustomer) {
    try {
      return await this.stripe.customers.create(customerInfo);
    } catch (error) {
      console.error('Stripe create customer error:', error);
      throw new StripeError(error);
    }
  }

  async getProduct(productId: string) {
    try {
      return await this.stripe.products.retrieve(String(productId));
    } catch (error) {
      console.warn('Stripe product list error:', error);
      throw new StripeError(error);
    }
  }

  async getProducts() {
    try {
      const products = (
        await this.stripe.products.list({
          active: true,
        })
      ).data;
      const prices = (await this.stripe.prices.list()).data;

      const results = products.map((product) => {
        const price = prices.find((p) => p.product === product?.id);
        const isFree = price?.type == 'one_time' && price?.unit_amount === 0;
        return {
          ...product,
          price: price,
          free: isFree,
        };
      });

      return results.reverse();
    } catch (error) {
      console.error('Stripe product list error:', error);
      throw new StripeError(error);
    }
  }

  async createPortalSession(customerId: string, returnUrl: string) {
    try {
      const portalSession = await this.stripe.billingPortal.sessions.create({
        customer: customerId,
        return_url: returnUrl,
      });
      return portalSession;
    } catch (error) {
      console.error('Stripe create portal session error:', error);
      throw new StripeError(error);
    }
  }

  async createCheckoutSession(
    productId: string,
    customerId: string,
    successUrl: string,
    cancelUrl: string,
  ) {
    try {
      const product = await this.getProduct(productId);
      let priceId = '';
      if (typeof product?.default_price === 'object') {
        const { id } = product?.default_price as unknown as Stripe.Price;
        priceId = id;
      } else {
        priceId = product?.default_price as string;
      }
      const portalSession = await this.stripe.checkout.sessions.create({
        customer: customerId,
        mode: 'subscription',
        payment_method_types: ['card'],
        line_items: [
          {
            price: priceId,
            quantity: 1,
          },
        ],
        metadata: { product_id: productId },
        success_url: successUrl,
        cancel_url: cancelUrl,
      });
      return portalSession;
    } catch (error) {
      console.error('Stripe create portal session error:', error);
      throw new StripeError(error);
    }
  }

  async getSubscription(subscriptionId: string) {
    try {
      return await this.stripe.subscriptions.retrieve(String(subscriptionId));
    } catch (error) {
      console.warn('Stripe subscription list error:', error);
      throw new StripeError(error);
    }
  }

  async getSubscriptionByCustomerId(customerId: string) {
    try {
      return (await this.stripe.subscriptions.list({ customer: customerId }))
        .data;
    } catch (error) {
      console.warn('Stripe subscription list error:', error);
      throw new StripeError(error);
    }
  }

  async getCustomer(customerId: string) {
    try {
      return await this.stripe.customers.retrieve(customerId);
    } catch (error) {
      console.warn('Stripe customer error:', error);
      throw new StripeError(error);
    }
  }

  async updateSubscription(subscriptionId: string, productId: string) {
    try {
      const subscription = await this.getSubscription(subscriptionId);
      const itemId = subscription?.items?.data?.[0]?.id;
      const product = await this.getProduct(productId);
      let newPriceId = '';
      if (typeof product?.default_price === 'object') {
        const { id } = product?.default_price as unknown as Stripe.Price;
        newPriceId = id;
      } else {
        newPriceId = product?.default_price as string;
      }
      return await this.stripe.subscriptions.update(subscriptionId, {
        items: [
          {
            id: itemId,
            price: newPriceId,
          },
        ],
      });
    } catch (error) {
      console.warn('Stripe subscription update error:', error);
      throw new StripeError(error);
    }
  }

  async cancelSubscription(subscriptionId: string) {
    try {
      return await this.stripe.subscriptions.update(subscriptionId, {
        cancel_at_period_end: true,
      });
    } catch (error) {
      console.warn('Stripe subscription cancel error:', error);
      throw new StripeError(error);
    }
  }

  async resumeSubscription(subscriptionId: string) {
    try {
      return await this.stripe.subscriptions.update(subscriptionId, {
        cancel_at_period_end: false,
      });
    } catch (error) {
      console.warn('Stripe subscription resume error:', error);
      throw new StripeError(error);
    }
  }
}
