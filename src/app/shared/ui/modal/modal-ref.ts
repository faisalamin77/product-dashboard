import { ReplaySubject } from 'rxjs';

export class ModalRef<TResult = void> {
  private readonly closedSubject = new ReplaySubject<TResult | undefined>(1);

  private isClosed = false;

  readonly afterClosed$ = this.closedSubject.asObservable();

  close(result?: TResult): void {
    if (this.isClosed) {
      return;
    }

    this.isClosed = true;
    this.closedSubject.next(result);
    this.closedSubject.complete();
  }
}
