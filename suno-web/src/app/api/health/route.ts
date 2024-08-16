import { PrepareApiResponse } from '@/shared/utils';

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
export async function GET(_request: Request) {
  try {
    await fetch('http://localhost:3000/api/suno?sync=other', {
      cache: 'no-cache',
      headers: {
        'x-secret-token': process.env.SECRET_TOKEN,
        'Content-Type': 'application/json',
      },
    }).then((res) => res.json());
  } catch (error) {
    console.error(error);
  }
  return PrepareApiResponse.response({
    data: { live: true },
  });
}
