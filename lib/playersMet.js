"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.playersMet = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const UnitRegistry_1 = require("@civ-clone/core-unit/UnitRegistry");
const Meets_1 = require("../Rules/Unit/Meets");
// The other players `unit` meets where it stands, each once: those with a unit on a neighbouring tile, and whoever
//  the ruleset adds (`Meets`). Whether talks may be opened with any of them now is for the caller to ask
//  (`mayNegotiate`), as it knows which of the two is asking.
const playersMet = (unit, unitRegistry = UnitRegistry_1.instance, ruleRegistry = RuleRegistry_1.instance) => Array.from(new Set([
    ...unit
        .tile()
        .getNeighbours()
        .flatMap((tile) => unitRegistry.getByTile(tile).map((tileUnit) => tileUnit.player())),
    ...ruleRegistry.process(Meets_1.default, unit).flat(),
])).filter((other) => other !== unit.player());
exports.playersMet = playersMet;
exports.default = exports.playersMet;
//# sourceMappingURL=playersMet.js.map