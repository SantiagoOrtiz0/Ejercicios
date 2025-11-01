var producto = /** @class */ (function () {
    function producto(nombre, precio, cantidad) {
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
    }
    producto.prototype.calcularTotal = function () {
        return this.precio * this.cantidad;
    };
    return producto;
}());
var Producto1 = new producto("Uniformes", 3000, 4);
Producto1.calcularTotal();
console.log("El total a pagar por 3 ".concat(Producto1.nombre, " es de ").concat(Producto1.calcularTotal()));
