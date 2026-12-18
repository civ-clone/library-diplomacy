"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AskAlly = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const ProposeDeal_1 = require("@civ-clone/core-diplomacy/Negotiation/ProposeDeal");
// A request to an ally for a gift: what it gives, if anything, is its own choice.
class AskAlly extends ProposeDeal_1.default {
    constructor(by, negotiation, ruleRegistry = RuleRegistry_1.instance, deal = null) {
        super(deal, by, negotiation, { manner: 'request' }, ruleRegistry);
    }
}
exports.AskAlly = AskAlly;
exports.default = AskAlly;
//# sourceMappingURL=AskAlly.js.map