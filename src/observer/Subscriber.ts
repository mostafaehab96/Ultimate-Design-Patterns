import { EventType } from "./EventType";

export interface Subscriber {
  notify (message: string): void;
}
