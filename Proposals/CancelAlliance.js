"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CancelAlliance = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const ProposeDeal_1 = require("@civ-clone/core-diplomacy/Negotiation/ProposeDeal");
// The end of the alliance between the two, who stay at peace.
class CancelAlliance extends ProposeDeal_1.default {
    constructor(by, negotiation, ruleRegistry = RuleRegistry_1.instance, deal = null) {
        super(deal, by, negotiation, { manner: 'notice' }, ruleRegistry);
    }
}
exports.CancelAlliance = CancelAlliance;
exports.default = CancelAlliance;
//# sourceMappingURL=CancelAlliance.js.map