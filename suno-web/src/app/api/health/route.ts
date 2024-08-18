export const dynamic = 'force-dynamic';
import { PrepareApiResponse } from '@/shared/utils';
import { NextRequest } from 'next/server';

/**
 * @swagger
 * /api/health:
 *  get:
 *    description: Application health check endpoint
 *    summary: health check
 *    tags:
 *      - Default
 *    responses:
 *      200:
 *        description: health response
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/schemas/HealthResponse'
 *      default:
 *        $ref: '#/components/schemas/DefaultResponse'
 */
export async function GET(request: NextRequest) {
  try {
    const source = request.nextUrl.searchParams.get('source');
    if (source) {
      await fetch('http://0.0.0.0:3000/api/suno?sync=other', {
        cache: 'no-cache',
        headers: {
          'x-secret-token': process.env.SECRET_TOKEN ?? '',
          'Content-Type': 'application/json',
        },
      }).then((res) => res.json());
    }
  } catch (error) {
    console.error(error);
  }
  return PrepareApiResponse.response({
    data: { live: true },
  });
}
