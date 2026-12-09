"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.playersMet = exports.neighboursMet = exports.playersAdded = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const UnitRegistry_1 = require("@civ-clone/core-unit/UnitRegistry");
const Meets_1 = require("../Rules/Unit/Meets");
const MeetsBeside_1 = require("../Rules/Unit/MeetsBeside");
// The other players the ruleset has `unit` meet where it stands (`Meets`), each once: those it meets for being there,
//  whether or not it has moved. A ruleset that has neighbours met each turn, not only after a move, adds
//  `neighboursMet` here.
const playersAdded = (unit, ruleRegistry = RuleRegistry_1.instance) => Array.from(new Set(ruleRegistry.process(Meets_1.default, unit).flat())).filter((other) => other !== unit.player());
exports.playersAdded = playersAdded;
// The other players with a unit on a tile next to `unit` that the ruleset has it meet (`MeetsBeside`: every neighbour,
//  with no rule), each once.
const neighboursMet = (unit, unitRegistry = UnitRegistry_1.instance, ruleRegistry = RuleRegistry_1.instance) => Array.from(new Set(unit
    .tile()
    .getNeighbours()
    .flatMap((tile) => unitRegistry.getByTile(tile))
    .filter((other) => other.player() !== unit.player() &&
    ruleRegistry
        .process(MeetsBeside_1.default, unit, other)
        .every((meets) => meets))
    .map((other) => other.player())));
exports.neighboursMet = neighboursMet;
// The other players `unit` meets where it stands, each once: those with a unit on a neighbouring tile
//  (`neighboursMet`), and whoever the ruleset adds (`playersAdded`). Whether talks may be opened with any of them now
//  is for the caller to ask (`mayNegotiate`), as it knows which of the two is asking.
const playersMet = (unit, unitRegistry = UnitRegistry_1.instance, ruleRegistry = RuleRegistry_1.instance) => Array.from(new Set([
    ...(0, exports.neighboursMet)(unit, unitRegistry, ruleRegistry),
    ...(0, exports.playersAdded)(unit, ruleRegistry),
])).filter((other) => other !== unit.player());
exports.playersMet = playersMet;
exports.default = exports.playersMet;
//# sourceMappingURL=playersMet.js.map