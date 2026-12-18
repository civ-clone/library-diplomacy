import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import Deal from '@civ-clone/core-deal/Deal';
import Negotiation from '@civ-clone/core-diplomacy/Negotiation';
import Player from '@civ-clone/core-player/Player';
import ProposeDeal from '@civ-clone/core-diplomacy/Negotiation/ProposeDeal';

// A call to end a peace treaty with a third player (`with()`), the proposer's enemy.
export class CancelTreaty extends ProposeDeal {
  private _with: Player;

  constructor(
    withPlayer: Player,
    by: Player,
    negotiation: Negotiation,
    ruleRegistry: RuleRegistry = ruleRegistryInstance,
    deal: Deal | null = null
  ) {
    super(deal, by, negotiation, { manner: 'request' }, ruleRegistry);

    this._with = withPlayer;

    this.addKey('with');
  }

  with(): Player {
    return this._with;
  }
}

export default CancelTreaty;
