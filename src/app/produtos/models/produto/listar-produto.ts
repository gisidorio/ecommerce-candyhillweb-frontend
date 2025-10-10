export interface ListarProduto {
    id: number;
    nome: string;
    preco: string;
    quantidade: number;
    descricao?: string;
    dataCadastro?: Date; 
}
