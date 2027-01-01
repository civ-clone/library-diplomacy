"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.contactRules = void 0;
const contactMaker_1 = require("./contactMaker");
const Created_1 = require("@civ-clone/core-unit/Rules/Created");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const Priorities_1 = require("@civ-clone/core-rule/Priorities");
const Moved_1 = require("@civ-clone/core-unit/Rules/Moved");
const TurnStart_1 = require("@civ-clone/core-player/Rules/TurnStart");
// The rules that have each unit look round for somebody its player hasn't met: once it has moved, once it's made, and
//  as its player's turn starts. Whom it then makes contact with is for the ruleset's own `MakesContact` rules. Their ids
//  start `<prefix>:`.
const contactRules = (prefix, dependencies) => {
    const { lookRound, lookRoundAll } = (0, contactMaker_1.default)(dependencies);
    return [
        new Moved_1.default(`${prefix}:unit/moved/contact`, new Effect_1.default((unit) => lookRound(unit))),
        new Created_1.default(`${prefix}:unit/created/contact`, new Priorities_1.Low(), new Effect_1.default((unit) => lookRound(unit))),
        new TurnStart_1.default(`${prefix}:player/turn-start/contact`, new Effect_1.default((player) => lookRoundAll(player))),
    ];
};
exports.contactRules = contactRules;
exports.default = exports.contactRules;
//# sourceMappingURL=contactRules.js.map