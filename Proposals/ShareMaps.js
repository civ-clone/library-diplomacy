"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShareMaps = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const ProposeDeal_1 = require("@civ-clone/core-diplomacy/Negotiation/ProposeDeal");
// Each side shows the other its map: the tiles it knows, with what is on them.
class ShareMaps extends ProposeDeal_1.default {
    constructor(by, negotiation, ruleRegistry = RuleRegistry_1.instance, deal = null) {
        super(deal, by, negotiation, { manner: 'offer' }, ruleRegistry);
    }
}
exports.ShareMaps = ShareMaps;
exports.default = ShareMaps;
//# sourceMappingURL=ShareMaps.js.map