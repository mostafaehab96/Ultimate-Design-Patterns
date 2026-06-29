"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OnlineMarketPlace = void 0;
class OnlineMarketPlace {
    constructor() {
        this.users = [];
        this.products = [];
        this.offers = [];
    }
    addUser(user) {
        this.users.push(user);
    }
    addProduct(product) {
        this.products.push(product);
        this.users.forEach((user) => {
            if (!user.isSubscribedToProduct) {
                return;
            }
            user.notifyWithProduct(product);
        });
    }
    addOffer(offer) {
        this.offers.push(offer);
        this.users.forEach((user) => {
            if (!user.isSubscribedToOffer) {
                return;
            }
            user.notifyWithOffer(offer);
        });
    }
}
exports.OnlineMarketPlace = OnlineMarketPlace;
