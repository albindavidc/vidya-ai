import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RefreshCoordinator {
  private _isRefreshing = false;
  readonly refreshCompleted$ = new BehaviorSubject<boolean>(false);

  get isRefreshing(): boolean {
    return this._isRefreshing;
  }

  startRefresh(): void {
    this._isRefreshing = true;
    this.refreshCompleted$.next(false);
  }
  finishRefresh(): void {
    this._isRefreshing = false;
    this.refreshCompleted$.next(true);
  }
  failRefresh(): void {
    this._isRefreshing = false;
    this.refreshCompleted$.next(false);
  }
}
