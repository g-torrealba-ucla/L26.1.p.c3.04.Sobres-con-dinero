export interface I_vSobre {
  get codigo(): string;
  get valor(): number;
  get cantidad(): number;
  mostrar(): void;
  ocultar(): void;
  onAceptar(callback: () => void): void;
  onCancelar(callback: () => void): void;
}
