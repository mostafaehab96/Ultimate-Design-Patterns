import { OnlineMarketPlace } from "./observer/OnlineMarketPlace";
import { Customer } from "./observer/Customer";
import { Product } from "./observer/Product";
import { Offer } from "./observer/Offer";
import { EventType } from "./observer/EventType";
import { JobFinder } from "./observer/JobFinder";

const marketPlace = new OnlineMarketPlace();
const mostafa = new Customer("Mostafa");
const ahmed = new Customer("Ahmed");
const mohamed = new Customer("Mohamed");
const hassan = new JobFinder("Hassan");

marketPlace.addSubscriber(EventType.NEW_PRODUCT, mostafa);
marketPlace.addSubscriber(EventType.NEW_OFFER, mostafa);
marketPlace.addSubscriber(EventType.NEW_OFFER, ahmed);
marketPlace.addSubscriber(EventType.NEW_PRODUCT, mohamed);
marketPlace.addSubscriber(EventType.JOB_FINDER, hassan);

/*
marketPlace.addUser(new Customer("Mostafa", true, true));
marketPlace.addUser(new Customer("Ahmed", false, true));
marketPlace.addUser(new Customer("Mohamed", true, false));
marketPlace.addUser(new Customer("Hassan", false, false));
 */

marketPlace.addProduct(new Product("iPhone 16", 100000));
marketPlace.addOffer(new Offer("20% discount on all items"));
marketPlace.addJob("NodeJs Developer");
