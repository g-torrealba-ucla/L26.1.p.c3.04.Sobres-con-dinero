import Cl_mSobre from "../models/Cl_mSobre";

// src/interfaces/I_vCurso.ts
export interface I_vCajaChica {
  // En lugar de exponer el botón HTML, exponemos una acción
  onNuevoSobre(callback: () => void): void;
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
  }): void;
}
