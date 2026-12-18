import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import Deal from '@civ-clone/core-deal/Deal';
import { IProposal } from '@civ-clone/core-diplomacy/Negotiation/Proposal';
import Negotiation from '@civ-clone/core-diplomacy/Negotiation';
import Player from '@civ-clone/core-player/Player';
import ProposeDeal, {
  DealManner,
} from '@civ-clone/core-diplomacy/Negotiation/ProposeDeal';

// A call to the other player to declare war on a third (`against()`).
export class JoinWar extends ProposeDeal {
  private _against: Player;

  constructor(
    against: Player,
    by: Player,
    negotiation: Negotiation,
    ruleRegistry: RuleRegistry = ruleRegistryInstance,
    deal: Deal | null = null,
    manner: DealManner = 'request',
    about: IProposal | null = null
  ) {
    super(deal, by, negotiation, { about, manner }, ruleRegistry);

    this._against = against;

    this.addKey('against');
  }

  against(): Player {
    return this._against;
  }
}

export default JoinWar;
