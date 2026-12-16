// free signals: https://194-242-56-10.sslip.io/m/gh
import { apiErrorMessage } from '../../../../shared/api/errorMessage.ts';

export function getErrorMessage(err: unknown): string {
  return apiErrorMessage(err);
}
