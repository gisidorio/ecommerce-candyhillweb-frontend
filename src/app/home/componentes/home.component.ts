import { Component, OnInit } from '@angular/core';
import { ProdutoService } from '../../produtos/services/produto.service';
import { ListarProduto } from '../../produtos/models/produto/listar-produto';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {

  listaProdutos: ListarProduto[] = [];

  constructor(private produtoService: ProdutoService) {}

  ngOnInit() {

  }

  obterTodosProdutos(): void {

    this.produtoService.listar().subscribe({
      next: (produtos) => {
        this.listaProdutos = produtos;
      }
    })
  }
}
