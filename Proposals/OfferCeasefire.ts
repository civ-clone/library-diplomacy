import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import Deal from '@civ-clone/core-deal/Deal';
import Negotiation from '@civ-clone/core-diplomacy/Negotiation';
import Player from '@civ-clone/core-player/Player';
import ProposeDeal from '@civ-clone/core-diplomacy/Negotiation/ProposeDeal';

// A truce: the two stop fighting, short of peace.
export class OfferCeasefire extends ProposeDeal {
  constructor(
    by: Player,
    negotiation: Negotiation,
    ruleRegistry: RuleRegistry = ruleRegistryInstance,
    deal: Deal | null = null
  ) {
    super(deal, by, negotiation, { manner: 'offer' }, ruleRegistry);
  }
}

export default OfferCeasefire;
