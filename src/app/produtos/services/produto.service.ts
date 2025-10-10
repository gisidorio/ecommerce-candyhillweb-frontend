import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { SalvarProduto } from '../models/produto/salvar-produto';
import { ListarProduto } from '../models/produto/listar-produto';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  constructor(private http: HttpClient) { }

  salvar(salvarProduto: SalvarProduto) : Observable<SalvarProduto> {
   
    return this.http.post<SalvarProduto>('https://localhost:44357/api/produtos', salvarProduto)
  }

  listar() : Observable<ListarProduto[]> {
    return this.http.get<ListarProduto[]>('https://localhost:44357/api/produtos');
  }
}
