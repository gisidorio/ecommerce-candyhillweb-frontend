import { Injectable } from '@angular/core';
import { ProdutoCarrinho } from '../models/produto-carrinho';
import { ListarProduto } from '../../produtos/models/produto/listar-produto';

@Injectable({
  providedIn: 'root'
})
export class CarrinhoService {

  private readonly storageKey = 'carrinho';

  obterProdutos(): ProdutoCarrinho[] {
    const produtosJSON = localStorage.getItem(this.storageKey);
    return produtosJSON ? JSON.parse(produtosJSON) : [];
  }

  adicionarProduto(produto: ListarProduto) {
    const dados = localStorage.getItem('carrinho');
    let carrinho: ProdutoCarrinho[] = dados ? JSON.parse(dados) : [];

    const existente = carrinho.find(item => item.produto.id === produto.id);

    if (existente) {
      if (existente.quantidade < produto.quantidade) {
        existente.quantidade++;
      } else {
        alert('Quantidade máxima disponível em estoque!');
      }
    } else {
      const novoItem: ProdutoCarrinho = {
        produto: produto,
        quantidade: 1
      };
      console.log('Produto enviado para o carrinho: ', novoItem);
      carrinho.push(novoItem);
    }

    localStorage.setItem('carrinho', JSON.stringify(carrinho));
  }

  removerProduto(id: number): void {
    const produtos = this.obterProdutos().filter(p => p.produto.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(produtos));
  }

  limparCarrinho(): void {
    localStorage.removeItem(this.storageKey);
  }
}
