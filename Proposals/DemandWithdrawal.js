"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DemandWithdrawal = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const ProposeDeal_1 = require("@civ-clone/core-diplomacy/Negotiation/ProposeDeal");
// A demand that the other player's units leave the proposer's land.
class DemandWithdrawal extends ProposeDeal_1.default {
    constructor(by, negotiation, ruleRegistry = RuleRegistry_1.instance, deal = null) {
        super(deal, by, negotiation, { manner: 'demand' }, ruleRegistry);
    }
}
exports.DemandWithdrawal = DemandWithdrawal;
exports.default = DemandWithdrawal;
//# sourceMappingURL=DemandWithdrawal.js.map