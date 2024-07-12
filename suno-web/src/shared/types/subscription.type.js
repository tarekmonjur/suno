"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ESubscriptionStatus = void 0;
var ESubscriptionStatus;
(function (ESubscriptionStatus) {
    ESubscriptionStatus["ACTIVE"] = "active";
    ESubscriptionStatus["INACTIVE"] = "inactive";
    ESubscriptionStatus["PENDING"] = "pending";
    ESubscriptionStatus["TRIALING"] = "trialing";
    ESubscriptionStatus["CANCELED"] = "canceled";
    ESubscriptionStatus["PAST_DUE"] = "past_due";
    ESubscriptionStatus["UNPAID"] = "unpaid";
    ESubscriptionStatus["COMPLETED"] = "completed";
    ESubscriptionStatus["FREE"] = "free";
})(ESubscriptionStatus || (exports.ESubscriptionStatus = ESubscriptionStatus = {}));
