import 'dotenv/config' //<---------- 1º solucion del modulo principal que lee fichero .env y crea
// variables de entorno con contenido sensible...


//importacion express
import express , {Express} from "express"
import configurePipeline from './Config_server_express/pipeline'
//nos creamos un servidor web express a partir de la funcion "express()"
const app:Express = express();



//configuramos la piepline

configurePipeline(app);

app.listen(3000,(err:any) => {
    if(err){
        console.log('Error al iniciar el servidor ', err)
        return;
    }
    console.log('Servidor levantado atope maquina!!!')
})




















