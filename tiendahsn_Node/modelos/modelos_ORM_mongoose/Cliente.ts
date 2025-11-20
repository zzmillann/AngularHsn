// definicion schema mongoose para crear objetos "Cliente" que se mapean
//contra documentos de la coleccion clientes de la BBDD mongodb

import mongoose, { Schema } from "mongoose";




const esquemaCuenta = new Schema({


     email: {type: String, required: true},
    password: {type: String, required: true},
    fechaAlta: {type: Number, required: true ,default:Date.now},
     cuentaActiva: {type: Boolean, required: true},
    imagenAvatar: String,
    telefonoContacto:String,
    tipoCuenta: { type:String , required:true , default:'particular'},


})





const esquemaCliente = new mongoose.Schema({
    nombre: {type: String, required: true},
    apellidos: {type: String, required: true},
    genero: {type: String, required: true, default:'Hombre'},
    cuenta: {type: esquemaCuenta, required: true},
    fechaNacimiento: {type: Number, required: true},
    direcciones: [],
    pedidos: [],
    listaFavoritos:[],
    metodosPago:[],
    opiniones: [],


})
//em emtodo mongoose.model() crea y exporta el modelo ORM de mongoose
//el primer parametro es el nombre del modelo u objetos de la clase para crear
//el segundo es el ESQUEMA mongoose que de fine la estructura de los documentos mapeados por el modelo
//

export default mongoose.model('Cliente', esquemaCliente, 'clientes');