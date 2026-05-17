import Cl_mSobre from "../models/Cl_mSobre.js";
export default class Cl_cSobre {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        // El controlador se suscribe a los eventos de la interfaz
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }
    // Método para que la Curso llame a este controlador
    solicitarSobre(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
        this.callback(new Cl_mSobre({
            codigo: this.vista.codigo,
            valor: this.vista.valor,
            cantidad: this.vista.cantidad,
        }));
        this.vista.ocultar();
    }
}
//# sourceMappingURL=Cl_cSobre.js.map