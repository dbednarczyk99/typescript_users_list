import { Message, MessageType } from "./message.class";

export interface User {
  name: string;
  age: number;
}

class UsersData {

  private data: User[] = [];

  public showAll(): void {
    Message.showColorized(MessageType.Info, 'Users data:');
    if (this.data.length === 0) {
      Message.showColorized(MessageType.Info, 'No data...');
    } else {
      console.table(this.data);
    }
  }

  public findByName(user: string): User | undefined {
    return this.data.find(u => u.name === user)
  }

  public add(user: User): void {
    if (
      typeof user.name === 'string'
      && typeof user.age === 'number'
      && user.name.length > 0
      && user.age > 0
    ) {
      this.data.push(user);
      Message.showColorized(MessageType.Success, 'User has been successfully added!');
    }
    else Message.showColorized(MessageType.Error, 'Wrong data!');
  }

  public remove(user: string): void {
    if (this.data.length > 0 && this.data.some(u => u.name === user)) {
      this.data = this.data.filter(u => u.name !== user);
      Message.showColorized(MessageType.Success, `User "${user}" has been successfully removed!`);
    }
    else Message.showColorized(MessageType.Error, `User "${user}" not found!`);
  }

  public edit(user: User, newUser: User): void {;
    newUser.name.length > 0 ? user.name = newUser.name: user.name = user.name;
    newUser.age ? user.age = newUser.age : user.age = user.age;
  }
}

export { UsersData };