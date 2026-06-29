import { Product } from "./Product";
import { Offer } from "./Offer";

export class User {
  constructor (
    public name: string, public isSubscribedToProduct: boolean,
    public isSubscribedToOffer: boolean
  ) {
    this.name = name;
    this.isSubscribedToOffer = isSubscribedToOffer;
    this.isSubscribedToProduct = isSubscribedToProduct;
  }

  notifyWithProduct (product: Product) {
    console.log(`Notifying user ${this.name} with product ${product.name}`);
  }

  notifyWithOffer (offer: Offer) {
    console.log(`Notifying user ${this.name} with offer ${offer.message}`);
  }
}
