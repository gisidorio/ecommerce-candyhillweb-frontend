import { ProdutoCarrinho } from "../../carrinho/models/produto-carrinho";

export interface Pedido {
    id: number;
    NumeroPedido: string;
    NomeCliente: string;
    SobrenomeCliente: string;
    EmailCliente: string;
    TelefoneCliente: string;
    EndereçoCliente: string;
    CidadeCliente: string;
    EstadoCliente: string;
    CEPCliente: string;
    Pagamento: string;
    NomeCartao: string;
    NumeroCartao: number;
    VecimentoCartao: string;
    CodigoSegurancaCartao: string; 
    itensCarrinho: ProdutoCarrinho[];
}