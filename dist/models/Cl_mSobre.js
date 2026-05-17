export default class Cl_mSobre {
    _codigo = "";
    _valor = 0;
    _cantidad = 0;
    constructor({ codigo, valor, cantidad, }) {
        this.codigo = codigo;
        this.valor = valor;
        this.cantidad = cantidad;
    }
    set codigo(value) {
        this._codigo = value;
    }
    get codigo() {
        return this._codigo;
    }
    set valor(value) {
        this._valor = +value;
    }
    get valor() {
        return this._valor;
    }
    set cantidad(value) {
        this._cantidad = +value;
    }
    get cantidad() {
        return this._cantidad;
    }
    get total() {
        return this._valor * this._cantidad;
    }
}
//# sourceMappingURL=Cl_mSobre.js.map