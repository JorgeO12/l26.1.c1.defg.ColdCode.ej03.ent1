import Cl_mPersonas from "../models/Cl_mPersonas";
import Cl_mPromedio from "../models/Cl_mPromedio";

export default class Cl_vPromedio {
    vista: HTMLElement;
    lblPromedio: HTMLElement;
    btAgregar: HTMLButtonElement;
    

    constructor() {
        this.vista = document.getElementById("promedio") as HTMLElement;
        this.lblPromedio = document.getElementById("promedio_lblPromedio") as HTMLElement;
        this.btAgregar = document.getElementById("promedio_btAgregar") as HTMLButtonElement;
        this.mostrar(); 
    }

    reportar({ promedio, persona}: { promedio: Cl_mPromedio; persona: Cl_mPersonas }): void {
        this.lblPromedio.innerText = `${promedio.calcularPromedio()}`;
      
    }

    mostrar(): void {
        this.vista.hidden = false;
    }

    ocultar(): void {
        this.vista.hidden = true;
    }

}