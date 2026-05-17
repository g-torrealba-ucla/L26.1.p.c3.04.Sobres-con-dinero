export default class Cl_cSobrePlain {
    inCodigo;
    inValor;
    inCantidad;
    btCancelar;
    btAceptar;
    vista;
    constructor() {
        this.vista = document.getElementById("Sobre");
        this.inCodigo = document.getElementById("Sobre_inCodigo");
        this.inValor = document.getElementById("Sobre_inValor");
        this.inCantidad = document.getElementById("Sobre_inCantidad");
        this.btCancelar = document.getElementById("Sobre_btCancelar");
        this.btAceptar = document.getElementById("Sobre_btAceptar");
    }
    get codigo() {
        return this.inCodigo.value.trim();
    }
    get valor() {
        return parseFloat(this.inValor.value.trim()) || 0;
    }
    get cantidad() {
        return parseInt(this.inCantidad.value.trim()) || 0;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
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
//# sourceMappingURL=Cl_vSobre.js.map