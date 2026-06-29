import { Subscriber } from "./Subscriber";

export class JobFinder implements Subscriber {
  constructor (public name: string) {}

  notify (message: string): void {
    console.log(`${this.name} is receiving a new job opening about ${message}`);
  }
}
