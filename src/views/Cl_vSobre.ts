import { I_vSobre } from "../interfaces/I_vSobre";

export default class Cl_cSobrePlain implements I_vSobre {
  inCodigo: HTMLInputElement;
  inValor: HTMLInputElement;
  inCantidad: HTMLInputElement;
  btCancelar: HTMLButtonElement;
  btAceptar: HTMLButtonElement;
  vista: HTMLElement;
  constructor() {
    this.vista = document.getElementById("Sobre") as HTMLElement;
    this.inCodigo = document.getElementById(
      "Sobre_inCodigo",
    ) as HTMLInputElement;
    this.inValor = document.getElementById("Sobre_inValor") as HTMLInputElement;
    this.inCantidad = document.getElementById(
      "Sobre_inCantidad",
    ) as HTMLInputElement;
    this.btCancelar = document.getElementById(
      "Sobre_btCancelar",
    ) as HTMLButtonElement;
    this.btAceptar = document.getElementById(
      "Sobre_btAceptar",
    ) as HTMLButtonElement;
  }
  get codigo(): string {
    return this.inCodigo.value.trim();
  }
  get valor(): number {
    return parseFloat(this.inValor.value.trim()) || 0;
  }
  get cantidad(): number {
    return parseInt(this.inCantidad.value.trim()) || 0;
  }

  onAceptar(callback: () => void): void {
    this.btAceptar.onclick = callback;
  }
  onCancelar(callback: () => void): void {
    this.btCancelar.onclick = callback;
  }

  mostrar(): void {
    if (this.vista === null) return;
    this.vista.hidden = false;
  }
  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}
