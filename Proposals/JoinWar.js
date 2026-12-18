"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JoinWar = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const ProposeDeal_1 = require("@civ-clone/core-diplomacy/Negotiation/ProposeDeal");
// A call to the other player to declare war on a third (`against()`).
class JoinWar extends ProposeDeal_1.default {
    constructor(against, by, negotiation, ruleRegistry = RuleRegistry_1.instance, deal = null, manner = 'request', about = null) {
        super(deal, by, negotiation, { about, manner }, ruleRegistry);
        this._against = against;
        this.addKey('against');
    }
    against() {
        return this._against;
    }
}
exports.JoinWar = JoinWar;
exports.default = JoinWar;
//# sourceMappingURL=JoinWar.js.map