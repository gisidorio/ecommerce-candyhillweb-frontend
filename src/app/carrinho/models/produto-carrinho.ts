import { ListarProduto } from "../../produtos/models/produto/listar-produto";

export interface ProdutoCarrinho {
    produto: ListarProduto;
    quantidade: number;
}