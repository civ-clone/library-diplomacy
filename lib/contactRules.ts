import contactMaker, { ContactDependencies } from './contactMaker';
import Created from '@civ-clone/core-unit/Rules/Created';
import Effect from '@civ-clone/core-rule/Effect';
import { Low } from '@civ-clone/core-rule/Priorities';
import Moved from '@civ-clone/core-unit/Rules/Moved';
import Player from '@civ-clone/core-player/Player';
import TurnStart from '@civ-clone/core-player/Rules/TurnStart';
import Unit from '@civ-clone/core-unit/Unit';

// The rules that have each unit look round for somebody its player hasn't met: once it has moved, once it's made, and
//  as its player's turn starts. Whom it then makes contact with is for the ruleset's own `MakesContact` rules. Their ids
//  start `<prefix>:`.
export const contactRules = (
  prefix: string,
  dependencies: ContactDependencies
): (Created | Moved | TurnStart)[] => {
  const { lookRound, lookRoundAll } = contactMaker(dependencies);

  return [
    new Moved(
      `${prefix}:unit/moved/contact`,
      new Effect((unit: Unit): void => lookRound(unit))
    ),
    new Created(
      `${prefix}:unit/created/contact`,
      new Low(),
      new Effect((unit: Unit): void => lookRound(unit))
    ),
    new TurnStart(
      `${prefix}:player/turn-start/contact`,
      new Effect((player: Player): void => lookRoundAll(player))
    ),
  ];
};

export default contactRules;
