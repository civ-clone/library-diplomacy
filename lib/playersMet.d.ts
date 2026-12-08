import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import { UnitRegistry } from '@civ-clone/core-unit/UnitRegistry';
import Player from '@civ-clone/core-player/Player';
import Unit from '@civ-clone/core-unit/Unit';
export declare const playersMet: (
  unit: Unit,
  unitRegistry?: Pick<UnitRegistry, 'getByTile'>,
  ruleRegistry?: RuleRegistry
) => Player[];
export default playersMet;
