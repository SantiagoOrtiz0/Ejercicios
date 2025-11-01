interface ICuenta{
    titular:string;
    saldo:number;
    monto:number;
    depositar():number;
    retirar():number;
}
class CuentaBancaria implements ICuenta {
titular:string;
saldo:number;
monto:number;
constructor (titular:string, saldo:number, monto:number){
    this.titular= titular
    this.saldo= saldo
    this.monto= monto

}
depositar():number{
    return this.saldo + this.monto;
}
retirar(): number {
    return this.saldo - this.monto;
}
    }
const Cuenta1 = new CuentaBancaria("Jose",10000,4000)
console.log(`El usuario ${Cuenta1.titular}va a depositar ${Cuenta1.monto} y ahora tiene en su cuenta ${Cuenta1.depositar()}`)
console.log(`El usuario ${Cuenta1.titular}va a retirar ${Cuenta1.monto} y ahora tiene en su cuenta ${Cuenta1.retirar()}`)

