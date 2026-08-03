import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';

interface ZodIssue {
  message: string;
}

interface NestedError {
  message?: string;
  error?: ZodIssue[];
}

interface ApiErrorBody {
  message?: string;
  error?: NestedError;
}

export const apiErrorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse): Observable<never> => {
      const errorMessage = 'An unexpected network error occured';

      const body = error.error as ApiErrorBody | null;

      if (body) {
        const nestedError = body.error;
        const zodMessage = nestedError?.error?.[0]?.message;

        const message = zodMessage ?? nestedError?.message ?? body.message ?? errorMessage;
        return throwError(() => new Error(message));
      }

      return throwError(() => new Error(errorMessage));
    }),
  );
};
