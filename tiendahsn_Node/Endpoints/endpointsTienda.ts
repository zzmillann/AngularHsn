import express, {NextFunction, Router, Request, Response} from 'express';
import mongoose from 'mongoose'
//nos creamos un objeto router para definir las rutas
import bcrypt from 'bcrypt';
import Cliente from '../modelos/modelos_ORM_mongoose/Cliente';

const objetoRouterCliente:Router = express.Router();

objetoRouterCliente.post
('/Registro', async (req:Request, res:Response, next:NextFunction)=>{
    try {
        console.log('datos mandados por el cliente ANGULAR en el cuerpo de la peticion POST /Registro:',req.body);
        const { nombre, apellidos, genero, email, password } = req.body;

        //1º crear objeto cliente a partir de los datos recibidos en req.body segun esquema ORM de mongoose e insertarlo en la coleccion clientes de la BBDD mongodb
        await mongoose.connect(process.env.URL_MONGODB!);
        const nuevoCliente=new Cliente(
            {
                nombre,
                apellidos,
                genero,
                cuenta: {
                    email,
                    password: bcrypt.hashSync(password,10),
                    fechaCreacionCuenta:Date.now(),
                    cuentaActiva: false,
                    imagenAvatar: '',
                    telefonoContacto: '',
                    tipoCuenta: 'particular'
                },
                nifcif: ' ',
                fechaNacimiento: Date.now(),
                direcciones: [],
                pedidos: [],
                listaFavoritos: [],
                metodosPago: [],
                opiniones: [],
            }
        ) ;


        const resInsert = await nuevoCliente.save();
        console.log('resultado de la inserccion del nuevo clioente en la BBDD mongo', resInsert)

    }catch(error){

    }})

export default objetoRouterCliente;