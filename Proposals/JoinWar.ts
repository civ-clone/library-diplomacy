import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import Deal from '@civ-clone/core-deal/Deal';
import Negotiation from '@civ-clone/core-diplomacy/Negotiation';
import Player from '@civ-clone/core-player/Player';
import ProposeDeal from '@civ-clone/core-diplomacy/Negotiation/ProposeDeal';

// A call to the other player to declare war on a third (`against()`).
export class JoinWar extends ProposeDeal {
  private _against: Player;

  constructor(
    against: Player,
    by: Player,
    negotiation: Negotiation,
    ruleRegistry: RuleRegistry = ruleRegistryInstance,
    deal: Deal | null = null
  ) {
    super(deal, by, negotiation, { manner: 'request' }, ruleRegistry);

    this._against = against;

    this.addKey('against');
  }

  against(): Player {
    return this._against;
  }
}

export default JoinWar;
