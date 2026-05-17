export default class Cl_mCajaChica {
    sobres = [];
    agregarSobre(Sobre) {
        this.sobres.push(Sobre);
    }
    cantidadSobres() {
        return this.sobres.length;
    }
    cantidadBilletesUltimoSobre() {
        const ultimoSobre = this.sobres[this.sobres.length - 1];
        return ultimoSobre.cantidad;
    }
    codigosSobresMasBilletesQueUltimoSobre() {
        let codigos = [];
        const cantidadUltimoSobre = this.cantidadBilletesUltimoSobre();
        this.sobres.forEach((sobre) => {
            if (sobre.cantidad > cantidadUltimoSobre) {
                codigos.push(sobre.codigo);
            }
        });
        return codigos;
    }
}
//# sourceMappingURL=Cl_mCajaChica.js.map