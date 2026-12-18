"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProposeAlliance = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const ProposeDeal_1 = require("@civ-clone/core-diplomacy/Negotiation/ProposeDeal");
// An alliance, between two players already at peace.
class ProposeAlliance extends ProposeDeal_1.default {
    constructor(by, negotiation, ruleRegistry = RuleRegistry_1.instance, deal = null) {
        super(deal, by, negotiation, { manner: 'offer' }, ruleRegistry);
    }
}
exports.ProposeAlliance = ProposeAlliance;
exports.default = ProposeAlliance;
//# sourceMappingURL=ProposeAlliance.js.map