import { Component } from '@angular/core';
import { CarrinhoService } from '../../services/carrinho.service';
import { ProdutoCarrinho } from '../../models/produto-carrinho';

@Component({
  selector: 'app-carrinho',
  standalone: false,
  templateUrl: './carrinho.component.html',
  styleUrl: './carrinho.component.scss'
})
export class CarrinhoComponent {
  itensCarrinho: ProdutoCarrinho[] = [];

  constructor(private carrinhoService: CarrinhoService) {}

  ngOnInit() {
    this.itensCarrinho = this.carrinhoService.obterProdutos();
  }

  salvarCarrinho() {
    localStorage.setItem('carrinho', JSON.stringify(this.itensCarrinho));
  }

  removerProduto(id: number) {
    this.carrinhoService.removerProduto(id);
    this.itensCarrinho = this.carrinhoService.obterProdutos(); 
  }

  limparCarrinho() {
    this.carrinhoService.limparCarrinho();
    this.itensCarrinho = [];
  }

  aumentarQuantidade(produto: ProdutoCarrinho): void {
    produto.quantidade++;
    this.salvarCarrinho();
  }

  diminuirQuantidade(produto: ProdutoCarrinho): void {
    if (produto.quantidade > 1) {
      produto.quantidade--;
    }
    else {
      this.itensCarrinho = this.itensCarrinho.filter(i => i !== produto);
    }

    this.salvarCarrinho();
  }

  get subtotalCarrinho(): number {
    return this.itensCarrinho.reduce(
      (total, item) => total + item.produto.preco * item.quantidade,
      0
    );
  }

  get totalCarrinho(): number {
    // Exemplo simples — você pode somar frete e impostos aqui depois
    const entrega = 0; // ou um valor fixo se quiser cobrar entrega
    return this.subtotalCarrinho + entrega;
  }

}
