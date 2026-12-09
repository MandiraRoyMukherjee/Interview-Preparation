class User {

  constructor(
    public readonly id: number,
    public name: string,
    private password: string
  ) {}

  getUserDetails(): string {
    return `Name: ${this.name}, ID: ${this.id}`;
  }

  changePassword(
    newPassword: string
  ): void {

    this.password = newPassword;

    console.log(
      "Password updated successfully"
    );
  }
}

const user = new User(
  1,
  "Mandira",
  "1234"
);

console.log(
  user.getUserDetails()
);

user.changePassword("abcd");