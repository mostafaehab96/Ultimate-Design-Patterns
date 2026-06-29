"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    constructor(name, isSubscribedToProduct, isSubscribedToOffer) {
        this.name = name;
        this.isSubscribedToProduct = isSubscribedToProduct;
        this.isSubscribedToOffer = isSubscribedToOffer;
        this.name = name;
        this.isSubscribedToOffer = isSubscribedToOffer;
        this.isSubscribedToProduct = isSubscribedToProduct;
    }
    notifyWithProduct(product) {
        console.log(`Notifying user ${this.name} with product ${product.name}`);
    }
    notifyWithOffer(offer) {
        console.log(`Notifying user ${this.name} with offer ${offer.message}`);
    }
}
exports.User = User;
