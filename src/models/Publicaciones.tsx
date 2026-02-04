export class Publicaciones{
    public id: number;
    public userId: number;
    public message: string;
    public createdAt: Date;
    

    constructor(id: number, idUser: number, messagePost: string, createdAt: Date){
        this.id = id;
        this.createdAt = createdAt;
        this.userId = idUser;
        this.message = messagePost;
        
    }
}