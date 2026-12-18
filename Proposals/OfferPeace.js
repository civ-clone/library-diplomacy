"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OfferPeace = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const ProposeDeal_1 = require("@civ-clone/core-diplomacy/Negotiation/ProposeDeal");
class OfferPeace extends ProposeDeal_1.default {
    constructor(by, negotiation, ruleRegistry = RuleRegistry_1.instance, deal = null) {
        super(deal, by, negotiation, { manner: 'offer' }, ruleRegistry);
    }
}
exports.OfferPeace = OfferPeace;
exports.default = OfferPeace;
//# sourceMappingURL=OfferPeace.js.map