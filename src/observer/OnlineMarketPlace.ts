import { User } from "./User";
import { Offer } from "./Offer";
import { Product } from "./Product";

export class OnlineMarketPlace {

  private users: User[] = [];
  private products: Product[] = [];
  private offers: Offer[] = [];

  addUser (user: User) {
    this.users.push(user);
  }

  addProduct (product: Product) {
    this.products.push(product);
    this.users.forEach((user) => {
      if (!user.isSubscribedToProduct) {return;}

      user.notifyWithProduct(product);
    });
  }

  addOffer (offer: Offer) {
    this.offers.push(offer);
    this.users.forEach((user) => {
      if (!user.isSubscribedToOffer) { return;}

      user.notifyWithOffer(offer);
    });
  }

}
