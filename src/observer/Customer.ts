import { Subscriber } from "./Subscriber";

export class Customer implements Subscriber {
  constructor (public name: string) {
    this.name = name;
  }

  notify (message: string) {
    console.log(`Notifying customer ${this.name} with ${message}.`);
  }

}
