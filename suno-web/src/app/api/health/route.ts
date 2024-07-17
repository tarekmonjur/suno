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
  return PrepareApiResponse.response({
    data: { live: true },
  });
}
