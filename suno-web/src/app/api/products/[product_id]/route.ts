import StripeService from '@/lib/stripe/stripe';
import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';

export async function GET(
  _request: NextRequest,
  { params }: { params: { product_id: string } },
) {
  try {
    const productId = params.product_id;
    const stripe = StripeService.init();
    const product = await stripe.getProduct(productId);
    return PrepareApiResponse.response({
      data: product,
      message: 'Products plan data',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
