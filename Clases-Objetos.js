var vehiculo = /** @class */ (function () {
    function vehiculo(Marca, Modelo) {
        this.Marca = Marca;
        this.Modelo = Modelo;
    }
    vehiculo.prototype.acelerar = function () {
        console.log("El vehiculo es un ".concat(this.Marca, " modelo ").concat(this.Modelo, " esta acelerando"));
    };
    vehiculo.prototype.frenar = function () {
        console.log("El vehiculo es un ".concat(this.Marca, " modelo ").concat(this.Modelo, " esta frenando"));
    };
    return vehiculo;
}());
var vehiculo1 = new vehiculo("Suzuki", "Swift sport");
vehiculo1.acelerar();
vehiculo1.frenar();
