export default class Cl_mSobre {
  private _codigo: string = "";
  private _valor: number = 0;
  private _cantidad: number = 0;

  constructor({
    codigo,
    valor,
    cantidad,
  }: {
    codigo: string;
    valor: number;
    cantidad: number;
  }) {
    this.codigo = codigo;
    this.valor = valor;
    this.cantidad = cantidad;
  }

  set codigo(value: string) {
    this._codigo = value;
  }
  get codigo(): string {
    return this._codigo;
  }
  set valor(value: number) {
    this._valor = +value;
  }
  get valor(): number {
    return this._valor;
  }
  set cantidad(value: number) {
    this._cantidad = +value;
  }
  get cantidad(): number {
    return this._cantidad;
  }
  get total(): number {
    return this._valor * this._cantidad;
  }
}
