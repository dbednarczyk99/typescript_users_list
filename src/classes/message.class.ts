import consola from 'consola';

enum MessageType {
  Success = 'success',
  Error = 'error',
  Info = 'info',
}

class Message {
  private content: string;

  constructor(content: string) {
    this.content = content
  };

  public show(): void {
    console.log(this.content);
  }

  public capitalize(): void {
    this.content = this.content.charAt(0).toUpperCase() + this.content.slice(1).toLocaleLowerCase();
  }

  public toUpperCase(): void {
    this.content = this.content.toUpperCase();
  }

  public toLowerCase(): void {
    this.content = this.content.toLowerCase();
  }

  public static showColorized(type: MessageType, content: string): void {
    switch (type) {
      case MessageType.Success:
        consola.success(content);
        break;
      case MessageType.Error:
        consola.error(content);
        break;
      case MessageType.Info:
        consola.info(content);
        break;
      default:
        console.log(content);
    }
  }
}

export { Message, MessageType };