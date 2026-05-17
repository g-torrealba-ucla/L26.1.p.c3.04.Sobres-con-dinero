import { I_vCajaChica } from "../interfaces/I_vCajaChica";
import Cl_mSobre from "../models/Cl_mSobre";

const html = String.raw;

export default class Cl_cCajaChica implements I_vCajaChica {
  lblCantidadSobres: HTMLLabelElement;
  lblCntBilletesUltimoSobre: HTMLLabelElement;
  lblCodigosSobresMasBilletesUltimo: HTMLLabelElement;
  btNuevoSobre: HTMLButtonElement;
  tbSobres: HTMLTableElement;
  vista: HTMLElement | null;
  constructor() {
    this.vista = document.getElementById("body");
    this.btNuevoSobre = document.getElementById(
      "body_btNuevoSobre",
    ) as HTMLButtonElement;
    this.lblCantidadSobres = document.getElementById(
      "body_lblCantidadSobres",
    ) as HTMLLabelElement;
    this.lblCntBilletesUltimoSobre = document.getElementById(
      "body_lblCntBilletesUltimoSobre",
    ) as HTMLLabelElement;
    this.lblCodigosSobresMasBilletesUltimo = document.getElementById(
      "body_lblCodigosSobresMasBilletesUltimo",
    ) as HTMLLabelElement;
    this.tbSobres = document.getElementById("body_Sobres") as HTMLTableElement;
  }
  onNuevoSobre(callback: () => void): void {
    this.btNuevoSobre.onclick = callback;
  }
  mostrarSobres({
    Sobres,
    cantidadSobres,
    cntBilletesUltimoSobre,
    codigosSobresMasBilletesUltimo,
  }: {
    Sobres: Cl_mSobre[];
    cantidadSobres: number;
    cntBilletesUltimoSobre: number;
    codigosSobresMasBilletesUltimo: string[];
  }): void {
    this.tbSobres.innerHTML = "";
    Sobres.forEach((Sobre) => {
      const tr = document.createElement("tr");
      tr.innerHTML = html`
        <td>${Sobre.codigo}</td>
        <td>${Sobre.valor}</td>
        <td>${Sobre.cantidad}</td>
        <td>${Sobre.total}</td>
      `;
      this.tbSobres.appendChild(tr);
    });
    this.lblCantidadSobres.innerHTML = cantidadSobres.toString();
    this.lblCntBilletesUltimoSobre.innerHTML =
      cntBilletesUltimoSobre.toString();
    this.lblCodigosSobresMasBilletesUltimo.innerHTML =
      codigosSobresMasBilletesUltimo.join(", ");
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
