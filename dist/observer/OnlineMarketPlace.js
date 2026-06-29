"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OnlineMarketPlace = void 0;
const EventType_1 = require("./EventType");
class OnlineMarketPlace {
    constructor() {
        this.subscribers = new Map();
        this.products = [];
        this.offers = [];
        this.initSubscribers();
    }
    initSubscribers() {
        this.subscribers.set(EventType_1.EventType.NEW_OFFER, new Array());
        this.subscribers.set(EventType_1.EventType.NEW_PRODUCT, new Array());
        this.subscribers.set(EventType_1.EventType.JOB_FINDER, new Array());
    }
    addProduct(product) {
        var _a;
        this.products.push(product);
        (_a = this.subscribers.get(EventType_1.EventType.NEW_PRODUCT)) === null || _a === void 0 ? void 0 : _a.forEach((subscriber) => subscriber.notify(`product ${product.name} was added`));
    }
    addOffer(offer) {
        var _a;
        this.offers.push(offer);
        (_a = this.subscribers.get(EventType_1.EventType.NEW_OFFER)) === null || _a === void 0 ? void 0 : _a.forEach((subscriber) => subscriber.notify(`offer ${offer.message}`));
    }
    addSubscriber(eventType, subscriber) {
        var _a;
        (_a = this.subscribers.get(eventType)) === null || _a === void 0 ? void 0 : _a.push(subscriber);
    }
    addJob(name) {
        var _a;
        (_a = this.subscribers.get(EventType_1.EventType.JOB_FINDER)) === null || _a === void 0 ? void 0 : _a.forEach((subscriber) => subscriber.notify(name));
    }
}
exports.OnlineMarketPlace = OnlineMarketPlace;
