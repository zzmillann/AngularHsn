//modulo ts par aconfigurar la pipelinde middlewares etc

import express, {Express} from 'express';
import cookieParser from 'cookie-parser'
import cors from 'cors';
import objetoRouterCliente from '../Endpoints/endpointsTienda';

export default function configurePipeline(serverExpress:Express):void{

    serverExpress.use(cookieParser());

    serverExpress.use(express.json());

    serverExpress.use(express.urlencoded({extended:false}));

    serverExpress.use(cors());


    serverExpress.use('/api/Tienda', require('./Endpoints/endpointsTienda'))
}