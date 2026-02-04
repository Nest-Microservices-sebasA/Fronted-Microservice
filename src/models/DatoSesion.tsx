export class DatoSesion {
  public userId: number;
  public email: string;

  constructor(userId: number, email: string) {
    this.userId = userId;
    this.email = email;
  }
}