import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import {
  UnitRegistry,
  instance as unitRegistryInstance,
} from '@civ-clone/core-unit/UnitRegistry';
import Meets from '../Rules/Unit/Meets';
import MeetsBeside from '../Rules/Unit/MeetsBeside';
import Player from '@civ-clone/core-player/Player';
import Unit from '@civ-clone/core-unit/Unit';

// The other players the ruleset has `unit` meet where it stands (`Meets`), each once: those it meets for being there,
//  whether or not it has moved. A ruleset that has neighbours met each turn, not only after a move, adds
//  `neighboursMet` here.
export const playersAdded = (
  unit: Unit,
  ruleRegistry: RuleRegistry = ruleRegistryInstance
): Player[] =>
  Array.from(new Set(ruleRegistry.process(Meets, unit).flat())).filter(
    (other) => other !== unit.player()
  );

// The other players with a unit on a tile next to `unit` that the ruleset has it meet (`MeetsBeside`: every neighbour,
//  with no rule), each once.
export const neighboursMet = (
  unit: Unit,
  unitRegistry: Pick<UnitRegistry, 'getByTile'> = unitRegistryInstance,
  ruleRegistry: RuleRegistry = ruleRegistryInstance
): Player[] =>
  Array.from(
    new Set(
      unit
        .tile()
        .getNeighbours()
        .flatMap((tile) => unitRegistry.getByTile(tile))
        .filter(
          (other) =>
            other.player() !== unit.player() &&
            ruleRegistry
              .process(MeetsBeside, unit, other)
              .every((meets: boolean) => meets)
        )
        .map((other) => other.player())
    )
  );

// The other players `unit` meets where it stands, each once: those with a unit on a neighbouring tile
//  (`neighboursMet`), and whoever the ruleset adds (`playersAdded`). Whether talks may be opened with any of them now
//  is for the caller to ask (`mayNegotiate`), as it knows which of the two is asking.
export const playersMet = (
  unit: Unit,
  unitRegistry: Pick<UnitRegistry, 'getByTile'> = unitRegistryInstance,
  ruleRegistry: RuleRegistry = ruleRegistryInstance
): Player[] =>
  Array.from(
    new Set([
      ...neighboursMet(unit, unitRegistry, ruleRegistry),
      ...playersAdded(unit, ruleRegistry),
    ])
  ).filter((other) => other !== unit.player());

export default playersMet;
