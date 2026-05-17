import Cl_mSobre from "./Cl_mSobre.js";

export default class Cl_mCajaChica {
  public sobres: Cl_mSobre[] = [];

  agregarSobre(Sobre: Cl_mSobre) {
    this.sobres.push(Sobre);
  }

  cantidadSobres() {
    return this.sobres.length;
  }

  cantidadBilletesUltimoSobre(): number {
    const ultimoSobre = this.sobres[this.sobres.length - 1];
    return ultimoSobre.cantidad;
  }
  codigosSobresMasBilletesQueUltimoSobre(): string[] {
    let codigos: string[] = [];
    const cantidadUltimoSobre = this.cantidadBilletesUltimoSobre();
    this.sobres.forEach((sobre) => {
      if (sobre.cantidad > cantidadUltimoSobre) {
        codigos.push(sobre.codigo);
      }
    });
    return codigos;
  }
}
