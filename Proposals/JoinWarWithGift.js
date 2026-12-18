"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JoinWarWithGift = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const JoinWar_1 = require("./JoinWar");
// A call to declare war on a third player (`against()`), with gold the proposer pays if the call is answered
//  (civ-clone/web-renderer#1788: Civ1's "*HELPME").
class JoinWarWithGift extends JoinWar_1.default {
    constructor(against, gift, by, negotiation, ruleRegistry = RuleRegistry_1.instance, deal = null) {
        super(against, by, negotiation, ruleRegistry, deal, 'offer');
        this._gift = gift;
        this.addKey('gift');
    }
    gift() {
        return this._gift;
    }
}
exports.JoinWarWithGift = JoinWarWithGift;
exports.default = JoinWarWithGift;
//# sourceMappingURL=JoinWarWithGift.js.map