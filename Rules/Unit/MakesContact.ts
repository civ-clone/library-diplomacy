import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';
import Unit from '@civ-clone/core-unit/Unit';

// The players `unit` makes contact with where it stands: every rule's players, together. A ruleset's own rules say who
//  that is (civ1-diplomacy's: the players whose units are beside it), and an add-on may add to them (Culture: whoever
//  holds the land it stands on or beside). Each match adds its players; none takes any away. A rule may name the
//  unit's own player or the barbarians: whoever asks leaves them out, as civ1-diplomacy's `lib/contact` does.
export class MakesContact extends Rule<[Unit], Player[]> {}

export default MakesContact;
