export default class Cl_vPromedio {
    vista;
    lblPromedio;
    btAgregar;
    constructor() {
        this.vista = document.getElementById("promedio");
        this.lblPromedio = document.getElementById("promedio_lblPromedio");
        this.btAgregar = document.getElementById("promedio_btAgregar");
        this.mostrar();
    }
    reportar({ promedio, persona }) {
        this.lblPromedio.innerText = `${promedio.calcularPromedio()}`;
    }
    mostrar() {
        this.vista.hidden = false;
    }
    ocultar() {
        this.vista.hidden = true;
    }
}
