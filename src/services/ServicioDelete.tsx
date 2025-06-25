export class ServicioDelete {
    public static async petcionDelete (urlSerrvico: string): Promise<any>{
        const token = localStorage.getItem("TOKEN_AUTORIZACION")as string;

        const datosEnviar ={
            method: "DELETE",
            headers:{
                "content-Type":"application/json; charset=UTF-8",
                "authorization":token
            }
        }

        const respuesta = fetch(urlSerrvico, datosEnviar)
        .then((res)=>{
            return res.json();
        }).then((losDatos)=>{
            return losDatos;
        }).catch((elError)=>{
            return elError;
        });
        return respuesta;
    } 
}