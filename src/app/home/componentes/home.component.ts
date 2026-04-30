import { Component, OnInit } from '@angular/core';
import { ProdutoService } from '../../produtos/services/produto.service';
import { ListarProduto } from '../../produtos/models/produto/listar-produto';
import { Routes, RouterModule } from '@angular/router';
import { CarrinhoService } from '../../carrinho/services/carrinho.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {

  listaProdutos: ListarProduto[] = [];

  constructor(private produtoService: ProdutoService, private carrinhoService: CarrinhoService) {}

  ngOnInit() {
    this.obterTodosProdutos();
  }

  obterTodosProdutos(): void {

    this.produtoService.listar().subscribe({
      next: (produtos) => {
        console.log(this.listaProdutos);
        this.listaProdutos = produtos;
      }
    })
  }

  adicionarAoCarrinho(produto: ListarProduto) {
    console.log('Produto antes de ser enviado ao carrinho: ', produto);
    this.carrinhoService.adicionarProduto(produto);
  }
}
