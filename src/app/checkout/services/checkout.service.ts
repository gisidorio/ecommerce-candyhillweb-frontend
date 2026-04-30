import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CheckoutService {

  private readonly storageKey = 'carrinho';

  obterItensCarrinho() {
    const produtosJSON = localStorage.getItem(this.storageKey);
    return produtosJSON ? JSON.parse(produtosJSON) : [];
  }
}
