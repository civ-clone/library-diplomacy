import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';
import Unit from '@civ-clone/core-unit/Unit';

// The players `unit` meets where it stands, beyond those with a unit on a neighbouring tile (`playersMet`): a
//  ruleset's say on who else is close enough to talk to. Each match adds its players; none takes any away.
export class Meets extends Rule<[Unit], Player[]> {}

export default Meets;
