import { Offer } from "./Offer";
import { Product } from "./Product";
import { Subscriber } from "./Subscriber";
import { EventType } from "./EventType";

export class OnlineMarketPlace {

  private subscribers: Map<EventType, Subscriber[]> = new Map();
  private products: Product[] = [];
  private offers: Offer[] = [];

  constructor () {
    this.initSubscribers();
  }

  initSubscribers () {
    this.subscribers.set(EventType.NEW_OFFER, new Array<Subscriber>());
    this.subscribers.set(EventType.NEW_PRODUCT, new Array<Subscriber>());
    this.subscribers.set(EventType.JOB_FINDER, new Array<Subscriber>());
  }

  addProduct (product: Product) {
    this.products.push(product);
    this.subscribers.get(EventType.NEW_PRODUCT)?.forEach(
      (subscriber) => subscriber.notify(`product ${product.name} was added`));
  }

  addOffer (offer: Offer) {
    this.offers.push(offer);
    this.subscribers.get(EventType.NEW_OFFER)?.forEach(
      (subscriber) => subscriber.notify(`offer ${offer.message}`));
  }

  addSubscriber (eventType: EventType, subscriber: Subscriber) {
    this.subscribers.get(eventType)?.push(subscriber);
  }

  addJob (name: string) {
    this.subscribers.get(EventType.JOB_FINDER)?.forEach(
      (subscriber) => subscriber.notify(name));
  }

}
