export class ServicioGet{

    public static async peticionGet(urlServicio: string):Promise<any>{
        const token = localStorage.getItem("TOKEN_AUTORIZACION") as string;

        const datosEnviar = {
            method: "GET",
            headers: {
                "Content-Type": "application/json; charset=UTF-8",
                "authorization": `Bearer ${token}`

            }
        }
        const respuesta = fetch(urlServicio, datosEnviar)
        .then((res)=> {
            return res.json();
        }).then((losDatos)=> {
            return losDatos;
        }).catch((elError)=>{
            return elError;
        });
        return respuesta;
    }

   
}