import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import Deal from '@civ-clone/core-deal/Deal';
import Gold from '@civ-clone/base-city-yield-gold/Gold';
import JoinWar from './JoinWar';
import Negotiation from '@civ-clone/core-diplomacy/Negotiation';
import Player from '@civ-clone/core-player/Player';

// A call to declare war on a third player (`against()`), with gold the proposer pays if the call is answered
//  (civ-clone/web-renderer#1788: Civ1's "*HELPME").
export class JoinWarWithGift extends JoinWar {
  private _gift: Gold;

  constructor(
    against: Player,
    gift: Gold,
    by: Player,
    negotiation: Negotiation,
    ruleRegistry: RuleRegistry = ruleRegistryInstance,
    deal: Deal | null = null
  ) {
    super(against, by, negotiation, ruleRegistry, deal, 'offer');

    this._gift = gift;

    this.addKey('gift');
  }

  gift(): Gold {
    return this._gift;
  }
}

export default JoinWarWithGift;
