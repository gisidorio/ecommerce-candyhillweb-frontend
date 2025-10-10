export interface Pedido {
    Id: number;
    NomeCliente: string;
    EmailCliente: string;
    StatusPedido: string;
    Total: number;
    DataPedido?: Date;
}