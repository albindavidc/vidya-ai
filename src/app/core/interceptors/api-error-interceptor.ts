import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';

export const apiErrorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse): Observable<never> => {
      let errorMessage = 'An unexpected network error occured';

      if (error.error && typeof error.error === 'object') {
        const errorBody = error.error as Record<string, string | Record<string, string>>;

        if (
          errorBody['error'] &&
          typeof errorBody['error'] === 'object' &&
          'message' in errorBody['error']
        ) {
          errorMessage = String((errorBody['error'] as Record<string, string>)['message']);
        } else if ('message' in errorBody) {
          errorMessage = String(errorBody['message']);
        }
      }
      return throwError(() => new Error(errorMessage));
    }),
  );
};
