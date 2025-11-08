import inquirer from 'inquirer';
import { Message, MessageType } from './classes/message.class';
import { UsersData } from './classes/usersData.class';

enum Action {
  List = 'list',
  Add = 'add',
  Remove = 'remove',
  Edit = 'edit',  
  Quit = 'quit',
}

type InquirerAnswers = {
  action: Action;
};

const users = new UsersData();


const startApp = () => {
  inquirer.prompt([{
    name: 'action',
    type: 'input',
    message: 'How can I help you?',
  }]).then(async (answers: InquirerAnswers) => {
    switch (answers.action) {
      case Action.List:
        users.showAll();
        break;

      case Action.Add:
        const user = await inquirer.prompt([{
          name: 'name',
          type: 'input',
          message: 'Enter the name: ',
        }, {
          name: 'age',
          type: 'number',
          message: 'Enter the age: ',
        }]);
        users.add(user);
        break;

      case Action.Remove:
        const name = await inquirer.prompt([{
          name: 'name',
          type: 'input',
          message: 'Enter the name: ',
        }]);
        users.remove(name.name);
        break;

      case Action.Edit:
        const userToEdit_input = await inquirer.prompt([{
          name: 'name',
          type: 'input',
          message: 'Enter the name of the user you want to edit: '
        }])
        const userToEdit = users.findByName(userToEdit_input.name)
        if(userToEdit) {
          const newUser = await inquirer.prompt([{
            name: 'name',
            type: 'input',
            message: `Enter new name (${userToEdit.name}): `
          }, {
            name: 'age',
            type: 'number',
            message: `Enter new age (${userToEdit.age}): `
          }])
          users.edit(userToEdit, newUser)
        } else Message.showColorized(MessageType.Error, 'User not found!')
        break;

      case Action.Quit:
        Message.showColorized(MessageType.Info, "Bye bye!");
        return;

      default:
        Message.showColorized(MessageType.Error, 'Command not found!');
    }

    startApp();
  });
}

startApp();