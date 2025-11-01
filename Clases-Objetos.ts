// VEHICULO
interface IVehiculo {
    Marca: string;
    Modelo: string;
    acelerar(): void;
    frenar(): void;
}
class vehiculo implements IVehiculo {
    Marca: string;
    Modelo: string;
    constructor(Marca: string, Modelo: string) {
        this.Marca = Marca;
        this.Modelo = Modelo;
    }
    acelerar(): void {
        console.log(`El vehiculo es un ${this.Marca} modelo ${this.Modelo} esta acelerando`)
    }
    frenar(): void {
    console.log(`El vehiculo es un ${this.Marca} modelo ${this.Modelo} esta frenando`)
    }
}
const vehiculo1 = new vehiculo("Suzuki","Swift sport")
vehiculo1.acelerar();
vehiculo1.frenar();
