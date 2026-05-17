/**
 * 4. SOBRES CON DINERO
 * Se tienen N sobres con dinero, cada uno con billetes del mismo valor. De cada sobre se
 * conoce el valor del billete y la cantidad. Se requiere determinar el total de dinero: a. en cada
 * sobre, b. entre todos los sobres.
 * El Sobre entrega el siguiente formato para la presentación de la salida:
 * El sobre Nº1 tiene $50
 * El sobre Nº2 tiene $40
 * El sobre Nº3 tiene $400
 * El sobre Nº4 tiene $150
 * El total entre todos los sobres es de $640
 * Se procesaron para este ejemplo 4 sobres: a) 5 billetes de $10, b) 2 de $20, c) 4 de $100 y
 * d) 3 de $50

 */

import Cl_mSobre from "../models/Cl_mSobre.js";
import Cl_mCajaChica from "../models/Cl_mCajaChica.js";
import { I_vCajaChica } from "../interfaces/I_vCajaChica.js";
import Cl_cSobre from "./Cl_cSobre.js";

export default class Cl_cCajaChica {
  private mCajaChica: Cl_mCajaChica = new Cl_mCajaChica();
  private vCajaChica: I_vCajaChica;
  private cSobre: Cl_cSobre;

  // Recibe la vista de la bodega y el controlador del Sobre ya armado
  constructor(vistaCajaChica: I_vCajaChica, controladorSobre: Cl_cSobre) {
    this.vCajaChica = vistaCajaChica;
    this.cSobre = controladorSobre;

    this.vCajaChica.onNuevoSobre(() => this.procesar1Sobre());
    this.cargarSobresIniciales();
    this.vCajaChica.mostrarSobres({
      Sobres: this.mCajaChica.sobres,
      cantidadSobres: this.mCajaChica.cantidadSobres(),
      cntBilletesUltimoSobre: this.mCajaChica.cantidadBilletesUltimoSobre(),
      codigosSobresMasBilletesUltimo:
        this.mCajaChica.codigosSobresMasBilletesQueUltimoSobre(),
    });
  }

  private cargarSobresIniciales() {
    this.mCajaChica.agregarSobre(
      new Cl_mSobre({ codigo: "S1", valor: 10, cantidad: 5 }),
    );
    this.mCajaChica.agregarSobre(
      new Cl_mSobre({ codigo: "S2", valor: 20, cantidad: 2 }),
    );
    this.mCajaChica.agregarSobre(
      new Cl_mSobre({ codigo: "S3", valor: 100, cantidad: 4 }),
    );
    this.mCajaChica.agregarSobre(
      new Cl_mSobre({ codigo: "S4", valor: 50, cantidad: 3 }),
    );
  }

  private procesar1Sobre() {
    this.cSobre.solicitarSobre((Sobre) => {
      if (Sobre !== null) {
        this.mCajaChica.agregarSobre(Sobre);
        this.vCajaChica.mostrarSobres({
          Sobres: this.mCajaChica.sobres,
          cantidadSobres: this.mCajaChica.cantidadSobres(),
          cntBilletesUltimoSobre: this.mCajaChica.cantidadBilletesUltimoSobre(),
          codigosSobresMasBilletesUltimo:
            this.mCajaChica.codigosSobresMasBilletesQueUltimoSobre(),
        });
      }
    });
  }
}
