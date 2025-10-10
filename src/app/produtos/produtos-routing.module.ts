import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SalvarProdutoComponent } from './componentes/salvar-produto/salvar-produto.component';
import { ListarProdutoComponent } from './componentes/listar-produto/listar-produto.component';

const routes: Routes = [
  {
    path: 'listar',
    component: ListarProdutoComponent
  },
  {
    path: 'salvar',
    component: SalvarProdutoComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProdutosRoutingModule { }
