export const dynamic = 'force-dynamic';
import { PrepareApiResponse } from '@/shared/utils';
import { IsAuthenticated } from '@/app/api/helpers';
import { NextRequest } from 'next/server';
import { EActionType, HttpStatus, IUnsafeObject } from '@/shared/types';
import { getSunoOperationAccount } from '@api/suno/suno.service';
import { getStyles } from '@/lib/suno/sunoService';

export async function GET(request: NextRequest) {
  try {
    const userSession = await IsAuthenticated(undefined, true);
    const isSuno = request.nextUrl.searchParams.get('source') === 'true';

    const styles: IUnsafeObject<any> = {
      styles: [] as string[],
      co_relation: {} as IUnsafeObject<IUnsafeObject<string>>,
    };
    if (isSuno) {
      const sunoAccount = await getSunoOperationAccount(
        userSession?.uid,
        EActionType.OTHER,
      );
      const stylesResult = await getStyles(sunoAccount?.session_client);
      styles.styles = stylesResult?.default_styles ?? [];
      styles.co_relation = stylesResult?.co_existing_styles_dict ?? {};
    }

    return PrepareApiResponse.response({
      data: styles,
      message: '',
      statusCode: HttpStatus.OK,
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
