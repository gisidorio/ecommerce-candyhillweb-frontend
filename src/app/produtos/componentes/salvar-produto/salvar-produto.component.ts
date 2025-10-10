import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms'
import { ProdutoService } from '../../services/produto.service';

@Component({
  selector: 'app-produto',
  standalone: false,
  templateUrl: './salvar-produto.component.html',
  styleUrl: './salvar-produto.component.scss'
})
export class SalvarProdutoComponent {

  camposFormulario: FormGroup;

  constructor(private service: ProdutoService) {
    this.camposFormulario = new FormGroup({
      nome: new FormControl('', Validators.required),
      descricao: new FormControl('', Validators.required),
      preco: new FormControl('', Validators.required),
      quantidade: new FormControl('', Validators.required)
    })
  }

  salvar() {
    this.camposFormulario.markAllAsTouched();

    if (this.camposFormulario.valid) {
      this.service.salvar(this.camposFormulario.value)
      .subscribe( produto => {
        console.log('Produto salvo com sucesso!', produto);
      })
    }
  }

  verificarSeCampoEstaInvalido(nomeCampo: string) : boolean {
    const campo = this.camposFormulario.get(nomeCampo);

    return (campo?.invalid && campo.touched && campo?.errors?.['required']) || false;
  }
}
