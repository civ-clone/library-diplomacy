"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OfferCeasefire = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const ProposeDeal_1 = require("@civ-clone/core-diplomacy/Negotiation/ProposeDeal");
// A truce: the two stop fighting, short of peace.
class OfferCeasefire extends ProposeDeal_1.default {
    constructor(by, negotiation, ruleRegistry = RuleRegistry_1.instance, deal = null) {
        super(deal, by, negotiation, { manner: 'offer' }, ruleRegistry);
    }
}
exports.OfferCeasefire = OfferCeasefire;
exports.default = OfferCeasefire;
//# sourceMappingURL=OfferCeasefire.js.map