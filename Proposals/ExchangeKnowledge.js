"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExchangeKnowledge = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const ProposeDeal_1 = require("@civ-clone/core-diplomacy/Negotiation/ProposeDeal");
class ExchangeKnowledge extends ProposeDeal_1.default {
    constructor(advances, by, negotiation, ruleRegistry = RuleRegistry_1.instance, deal = null) {
        super(deal, by, negotiation, { manner: 'offer' }, ruleRegistry);
        this._advances = advances;
        this.addKey('advances');
    }
    advances() {
        return this._advances;
    }
}
exports.ExchangeKnowledge = ExchangeKnowledge;
exports.default = ExchangeKnowledge;
//# sourceMappingURL=ExchangeKnowledge.js.map