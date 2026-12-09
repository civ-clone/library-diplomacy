"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.playersMet = exports.playersAdded = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const UnitRegistry_1 = require("@civ-clone/core-unit/UnitRegistry");
const Meets_1 = require("../Rules/Unit/Meets");
// The other players the ruleset has `unit` meet where it stands (`Meets`), each once: those it meets for being there,
//  whether or not it has moved.
const playersAdded = (unit, ruleRegistry = RuleRegistry_1.instance) => Array.from(new Set(ruleRegistry.process(Meets_1.default, unit).flat())).filter((other) => other !== unit.player());
exports.playersAdded = playersAdded;
// The other players `unit` meets where it stands, each once: those with a unit on a neighbouring tile, and whoever
//  the ruleset adds (`playersAdded`). Whether talks may be opened with any of them now is for the caller to ask
//  (`mayNegotiate`), as it knows which of the two is asking.
const playersMet = (unit, unitRegistry = UnitRegistry_1.instance, ruleRegistry = RuleRegistry_1.instance) => Array.from(new Set([
    ...unit
        .tile()
        .getNeighbours()
        .flatMap((tile) => unitRegistry.getByTile(tile).map((tileUnit) => tileUnit.player())),
    ...(0, exports.playersAdded)(unit, ruleRegistry),
])).filter((other) => other !== unit.player());
exports.playersMet = playersMet;
exports.default = exports.playersMet;
//# sourceMappingURL=playersMet.js.map