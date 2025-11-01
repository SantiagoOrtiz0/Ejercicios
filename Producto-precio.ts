// PRODUCTO-Y-PRECIO
interface IProducto {
nombre:string;
precio:number;
cantidad:number;
calcularTotal():number;
}
class producto implements IProducto{
   nombre:string;
    precio:number;
    cantidad:number;
    constructor(nombre:string, precio:number, cantidad:number){
        this.nombre= nombre;
        this.precio= precio;
        this.cantidad = cantidad;
    }
    calcularTotal(): number {
        return this.precio * this.cantidad;
        
        
        
    }
    
}
const Producto1 = new producto ("Uniformes", 3000, 4)
Producto1.calcularTotal();
console.log(`El total a pagar por 3 ${Producto1.nombre} es de ${Producto1.calcularTotal()}`)