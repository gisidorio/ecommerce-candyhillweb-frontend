import { Component, OnInit } from '@angular/core';
import { ListarProduto } from '../../models/produto/listar-produto';
import { ProdutoService } from '../../services/produto.service';

@Component({
  selector: 'app-listar-produto',
  standalone: false,
  templateUrl: './listar-produto.component.html',
  styleUrl: './listar-produto.component.scss'
})
export class ListarProdutoComponent implements OnInit {

  listaProdutos: ListarProduto [] = [];
  carregando: boolean = true;
  erroCarregamento: boolean = false;

  constructor(private service: ProdutoService) {}

  ngOnInit() {
    this.obterProdutos();
  }

  obterProdutos() {
    this.carregando = true;
    this.erroCarregamento = false;

    this.service.listar().subscribe({
      next: (resposta) => {
        console.log('Lista de todos os produtos: ', resposta);
        this.listaProdutos = resposta;
        this.carregando = false;
      },
      error: (erro) => {
        this.erroCarregamento = true;
        this.carregando = false;
      }        
    });
  }
}
