import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import Advance from '@civ-clone/core-science/Advance';
import Deal from '@civ-clone/core-deal/Deal';
import Gold from '@civ-clone/base-city-yield-gold/Gold';
import { IProposal } from '@civ-clone/core-diplomacy/Negotiation/Proposal';
import Negotiation from '@civ-clone/core-diplomacy/Negotiation';
import Player from '@civ-clone/core-player/Player';
import ProposeDeal from '@civ-clone/core-diplomacy/Negotiation/ProposeDeal';

// An offer to sell the other player an advance (`advance()`) for gold (`price()`).
export class SellAdvance extends ProposeDeal {
  private _advance: Advance;
  private _price: Gold;

  constructor(
    advance: Advance,
    price: Gold,
    by: Player,
    negotiation: Negotiation,
    ruleRegistry: RuleRegistry = ruleRegistryInstance,
    deal: Deal | null = null,
    about: IProposal | null = null
  ) {
    super(deal, by, negotiation, { about, manner: 'offer' }, ruleRegistry);

    this._advance = advance;
    this._price = price;

    this.addKey('advance', 'price');
  }

  advance(): Advance {
    return this._advance;
  }

  price(): Gold {
    return this._price;
  }
}

export default SellAdvance;
