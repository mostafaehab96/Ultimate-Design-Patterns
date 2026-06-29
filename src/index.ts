import { OnlineMarketPlace } from "./observer/OnlineMarketPlace";
import { User } from "./observer/User";
import { Product } from "./observer/Product";
import { Offer } from "./observer/Offer";

const marketPlace = new OnlineMarketPlace();
marketPlace.addUser(new User("Mostafa", true, true));
marketPlace.addUser(new User("Ahmed", false, true));
marketPlace.addUser(new User("Mohamed", true, false));
marketPlace.addUser(new User("Hassan", false, false));

marketPlace.addProduct(new Product("iPhone 16", 100000));
marketPlace.addOffer(new Offer("20% discount on all items"));
