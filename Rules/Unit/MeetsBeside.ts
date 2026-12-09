import Rule from '@civ-clone/core-rule/Rule';
import Unit from '@civ-clone/core-unit/Unit';

// Whether `unit` meets the owner of `other`, another player's unit on a neighbouring tile (`playersMet`): a ruleset's
//  say on which neighbours count. Every match must be true; with none, every neighbour counts.
export class MeetsBeside extends Rule<[Unit, Unit], boolean> {}

export default MeetsBeside;
