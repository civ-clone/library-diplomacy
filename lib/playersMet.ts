import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import {
  UnitRegistry,
  instance as unitRegistryInstance,
} from '@civ-clone/core-unit/UnitRegistry';
import Meets from '../Rules/Unit/Meets';
import Player from '@civ-clone/core-player/Player';
import Unit from '@civ-clone/core-unit/Unit';

// The other players the ruleset has `unit` meet where it stands (`Meets`), each once: those it meets for being there,
//  whether or not it has moved.
export const playersAdded = (
  unit: Unit,
  ruleRegistry: RuleRegistry = ruleRegistryInstance
): Player[] =>
  Array.from(new Set(ruleRegistry.process(Meets, unit).flat())).filter(
    (other) => other !== unit.player()
  );

// The other players `unit` meets where it stands, each once: those with a unit on a neighbouring tile, and whoever
//  the ruleset adds (`playersAdded`). Whether talks may be opened with any of them now is for the caller to ask
//  (`mayNegotiate`), as it knows which of the two is asking.
export const playersMet = (
  unit: Unit,
  unitRegistry: Pick<UnitRegistry, 'getByTile'> = unitRegistryInstance,
  ruleRegistry: RuleRegistry = ruleRegistryInstance
): Player[] =>
  Array.from(
    new Set([
      ...unit
        .tile()
        .getNeighbours()
        .flatMap((tile) =>
          unitRegistry.getByTile(tile).map((tileUnit) => tileUnit.player())
        ),
      ...playersAdded(unit, ruleRegistry),
    ])
  ).filter((other) => other !== unit.player());

export default playersMet;
