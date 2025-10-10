import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProdutosRoutingModule } from './produtos-routing.module';
import { SalvarProdutoComponent } from './componentes/salvar-produto/salvar-produto.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ListarProdutoComponent } from './componentes/listar-produto/listar-produto.component';
import { DetalhesProdutoComponent } from './componentes/detalhes-produto/detalhes-produto.component'


@NgModule({
  declarations: [
    SalvarProdutoComponent,
    ListarProdutoComponent,
    DetalhesProdutoComponent
  ],
  imports: [
    CommonModule,
    ProdutosRoutingModule,
    ReactiveFormsModule
  ]
})
export class ProdutosModule { }
