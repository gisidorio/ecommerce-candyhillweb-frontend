export interface ObterProduto {
    id: number;
    nome: string;
    preco: string;
    quantidade: number;
    descricao?: string;
    urlImagem: string;
    dataCadastro?: Date; 
}
