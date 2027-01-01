import CityRegistry from '@civ-clone/core-city/CityRegistry';
import InteractionRegistry from '@civ-clone/core-diplomacy/InteractionRegistry';
import Player from '@civ-clone/core-player/Player';
import PlayerRegistry from '@civ-clone/core-player/PlayerRegistry';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import Turn from '@civ-clone/core-turn-based-game/Turn';
import UnitRegistry from '@civ-clone/core-unit/UnitRegistry';
import Unit from '@civ-clone/core-unit/Unit';
export interface ContactDependencies {
  cityRegistry: CityRegistry;
  interactionRegistry: InteractionRegistry;
  playerRegistry: PlayerRegistry;
  ruleRegistry: RuleRegistry;
  turn: Turn;
  unitRegistry: UnitRegistry;
}
export interface ContactMaker {
  lookRound: (unit: Unit) => void;
  lookRoundAll: (player: Player) => void;
}
export declare const contactMaker: (
  dependencies: ContactDependencies
) => ContactMaker;
export default contactMaker;
