"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const OnlineMarketPlace_1 = require("./observer/OnlineMarketPlace");
const Customer_1 = require("./observer/Customer");
const Product_1 = require("./observer/Product");
const Offer_1 = require("./observer/Offer");
const EventType_1 = require("./observer/EventType");
const JobFinder_1 = require("./observer/JobFinder");
const marketPlace = new OnlineMarketPlace_1.OnlineMarketPlace();
const mostafa = new Customer_1.Customer("Mostafa");
const ahmed = new Customer_1.Customer("Ahmed");
const mohamed = new Customer_1.Customer("Mohamed");
const hassan = new JobFinder_1.JobFinder("Hassan");
marketPlace.addSubscriber(EventType_1.EventType.NEW_PRODUCT, mostafa);
marketPlace.addSubscriber(EventType_1.EventType.NEW_OFFER, mostafa);
marketPlace.addSubscriber(EventType_1.EventType.NEW_OFFER, ahmed);
marketPlace.addSubscriber(EventType_1.EventType.NEW_PRODUCT, mohamed);
marketPlace.addSubscriber(EventType_1.EventType.JOB_FINDER, hassan);
/*
marketPlace.addUser(new Customer("Mostafa", true, true));
marketPlace.addUser(new Customer("Ahmed", false, true));
marketPlace.addUser(new Customer("Mohamed", true, false));
marketPlace.addUser(new Customer("Hassan", false, false));
 */
marketPlace.addProduct(new Product_1.Product("iPhone 16", 100000));
marketPlace.addOffer(new Offer_1.Offer("20% discount on all items"));
marketPlace.addJob("NodeJs Developer");
