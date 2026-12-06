export class Credentials {
  constructor(
    readonly username: string,
    readonly password: string,
  ) {}

  static withRandomUsername(password: string): Credentials {
    return new Credentials(`qa_user_${Date.now()}`, password);
  }

  toRequestBody() {
    return {
      username: this.username,
      password: Buffer.from(this.password).toString('base64'),
    };
  }
}
