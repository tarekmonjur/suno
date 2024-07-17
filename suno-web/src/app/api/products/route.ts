import StripeService from '@/lib/stripe/stripe';
import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';

export async function GET(_request: NextRequest) {
  try {
    const stripe = StripeService.init();
    const products = await stripe.getProducts();
    return PrepareApiResponse.response({
      data: products?.data,
      message: 'Products plan data',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
