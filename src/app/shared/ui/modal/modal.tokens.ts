import { inject, InjectionToken } from '@angular/core';
import { ModalConfig } from './modal-config';

export const MODAL_DATA = new InjectionToken<unknown>('MODAL_DATA');

export function injectModalData<T>(): T {
  return inject(MODAL_DATA) as T;
}

export const MODAL_CONFIG = new InjectionToken<ModalConfig>('MODAL_CONFIG');
