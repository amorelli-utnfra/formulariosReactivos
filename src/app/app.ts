import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { UsuariosService } from './servicios/usuarios';
import { usuarioExisteAsyncValidator } from './validators/usuario.validator';
import { confirmarCalveValidator } from './validators/clave.validator';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  
  miFormulario!: FormGroup;
  miControl  = new FormControl('', [Validators.required, Validators.minLength(4)]);

  constructor(private usuariosService: UsuariosService, private fb: FormBuilder) {}

  ngOnInit(): void {
    // this.miControl.valueChanges.subscribe((valor) => {
    //   console.log("Mi control ha cambiado", valor);
    // });
    // this.miFormulario = this.fb.group(
    //   {
    //   usuario: ['', {
    //     asyncValidators: usuarioExisteAsyncValidator(this.usuariosService),
    //     updateOn: 'blur'
    //   }],
    //   nombre: ["", [Validators.pattern('^[a-zA-Z]+$')]],
    //   edad: ["", [Validators.min(18), Validators.max(99)]],
    //   mail: ["", Validators.email],
    //   clave: ["", Validators.minLength(4)],
    //   repiteClave: [null, Validators.required]

    // }, { validators: confirmarCalveValidator() });

    //     updateOn: 'blur'
    //   }),
    //   nombre: new FormControl("", [Validators.pattern('^[a-zA-Z]+$')]),
    //   edad: new FormControl("", [Validators.min(18), Validators.max(99)]),
    //   mail: new FormControl("", Validators.email),
    //   clave: new FormControl("", Validators.minLength(4)),
    //   repiteClave: new FormControl(null, Validators.required)
  
    // }, confirmarCalveValidator());

    this.miFormulario = new FormGroup({
      usuario: new FormControl('', {
        validators: Validators.required,
        asyncValidators: usuarioExisteAsyncValidator(this.usuariosService),
        updateOn: 'blur'
      }),
      nombre: new FormControl("", [Validators.pattern('^[a-zA-Z]+$')]),
      edad: new FormControl("", [Validators.min(18), Validators.max(99)]),
      mail: new FormControl("", Validators.email),
      clave: new FormControl("", Validators.minLength(4)),
      repiteClave: new FormControl(null, Validators.required)
    }, confirmarCalveValidator());

    this.miFormulario.valueChanges.subscribe((valor) => {
      console.log("El formulario ha cambiado", valor);
    });
  }

  get usuario() {
    return this.miFormulario.get('usuario');
  }
  get nombre() {
    return this.miFormulario.get('nombre');
  }
  get edad() {
    return this.miFormulario.get('edad');
  }
  get mail() {
    return this.miFormulario.get('mail');
  }
  get clave() {
    return this.miFormulario.get('clave');
  }
  get repiteClave() {
    return this.miFormulario.get('repiteClave');
  }

  enviarForm() {

    this.miFormulario.markAllAsTouched();

    if (this.miFormulario.invalid) {
      console.log("Formulario inválido");
      return;
    }

  }

  resetearForm() {
    this.miFormulario.reset();
  }
}
