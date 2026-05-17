import { I_vSobre } from "../interfaces/I_vSobre.js";
import Cl_mSobre from "../models/Cl_mSobre.js";

export default class Cl_cSobre {
  private vista: I_vSobre;
  private callback!: (Sobre: Cl_mSobre | null) => void;
  constructor(vista: I_vSobre) {
    this.vista = vista;
    // El controlador se suscribe a los eventos de la interfaz
    this.vista.onCancelar(() => this.btCancelarOnClick());
    this.vista.onAceptar(() => this.btAceptarOnClick());
  }
  // Método para que la Curso llame a este controlador
  solicitarSobre(callback: (Sobre: Cl_mSobre | null) => void) {
    this.callback = callback;
    this.vista.mostrar();
  }
  private btCancelarOnClick() {
    this.callback(null);
    this.vista.ocultar();
  }
  private btAceptarOnClick() {
    this.callback(
      new Cl_mSobre({
        codigo: this.vista.codigo,
        valor: this.vista.valor,
        cantidad: this.vista.cantidad,
      }),
    );
    this.vista.ocultar();
  }
}
