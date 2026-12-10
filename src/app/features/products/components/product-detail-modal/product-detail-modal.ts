import { Component, inject } from '@angular/core';
import { ModalHeader } from '../../../../shared/ui/modal/modal-header/modal-header';
import { ModalBody } from '../../../../shared/ui/modal/modal-body/modal-body';
import { ModalFooter } from '../../../../shared/ui/modal/modal-footer/modal-footer';
import { ModalRef } from '../../../../shared/ui/modal/modal-ref';
import { Product } from '../../models/product';
import { injectModalData } from '../../../../shared/ui/modal/modal.tokens';
import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { ImageGallery } from '../../../../shared/ui/image-gallery/image-gallery';

@Component({
  imports: [ModalHeader, ModalBody, ModalFooter, TitleCasePipe, CurrencyPipe, ImageGallery],
  selector: 'app-product-detail-modal',
  styleUrl: './product-detail-modal.scss',
  templateUrl: './product-detail-modal.html',
})
export class ProductDetailModal {
  protected readonly product = injectModalData<Product>();
  protected readonly modalRef = inject(ModalRef);
}
