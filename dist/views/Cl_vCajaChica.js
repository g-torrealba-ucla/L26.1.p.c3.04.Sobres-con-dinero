const html = String.raw;
export default class Cl_cCajaChica {
    lblCantidadSobres;
    lblCntBilletesUltimoSobre;
    lblCodigosSobresMasBilletesUltimo;
    btNuevoSobre;
    tbSobres;
    vista;
    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoSobre = document.getElementById("body_btNuevoSobre");
        this.lblCantidadSobres = document.getElementById("body_lblCantidadSobres");
        this.lblCntBilletesUltimoSobre = document.getElementById("body_lblCntBilletesUltimoSobre");
        this.lblCodigosSobresMasBilletesUltimo = document.getElementById("body_lblCodigosSobresMasBilletesUltimo");
        this.tbSobres = document.getElementById("body_Sobres");
    }
    onNuevoSobre(callback) {
        this.btNuevoSobre.onclick = callback;
    }
    mostrarSobres({ Sobres, cantidadSobres, cntBilletesUltimoSobre, codigosSobresMasBilletesUltimo, }) {
        this.tbSobres.innerHTML = "";
        Sobres.forEach((Sobre) => {
            const tr = document.createElement("tr");
            tr.innerHTML = html `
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
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vCajaChica.js.map