var CuentaBancaria = /** @class */ (function () {
    function CuentaBancaria(titular, saldo, monto) {
        this.titular = titular;
        this.saldo = saldo;
        this.monto = monto;
    }
    CuentaBancaria.prototype.depositar = function () {
        return this.saldo + this.monto;
    };
    CuentaBancaria.prototype.retirar = function () {
        return this.saldo - this.monto;
    };
    return CuentaBancaria;
}());
var Cuenta1 = new CuentaBancaria("Jose", 10000, 4000);
console.log("El usuario ".concat(Cuenta1.titular, "va a depositar ").concat(Cuenta1.monto, " y ahora tiene en su cuenta ").concat(Cuenta1.depositar()));
console.log("El usuario ".concat(Cuenta1.titular, "va a retirar ").concat(Cuenta1.monto, " y ahora tiene en su cuenta ").concat(Cuenta1.retirar()));
