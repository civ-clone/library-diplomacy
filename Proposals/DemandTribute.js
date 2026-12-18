"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DemandTribute = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const Gold_1 = require("@civ-clone/base-city-yield-gold/Gold");
const ProposeDeal_1 = require("@civ-clone/core-diplomacy/Negotiation/ProposeDeal");
class DemandTribute extends ProposeDeal_1.default {
    constructor(tribute, by, negotiation, ruleRegistry = RuleRegistry_1.instance, deal = null, manner = 'demand', about = null) {
        super(deal, by, negotiation, { about, manner }, ruleRegistry);
        this._tribute = tribute;
        this.addKey('kind', 'tribute');
    }
    // What is demanded, 'gold' or 'advance', for the wording.
    kind() {
        return this._tribute instanceof Gold_1.default ? 'gold' : 'advance';
    }
    tribute() {
        return this._tribute;
    }
}
exports.DemandTribute = DemandTribute;
exports.default = DemandTribute;
//# sourceMappingURL=DemandTribute.js.map