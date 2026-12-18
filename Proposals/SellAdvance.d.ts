import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Advance from '@civ-clone/core-science/Advance';
import Deal from '@civ-clone/core-deal/Deal';
import Gold from '@civ-clone/base-city-yield-gold/Gold';
import { IProposal } from '@civ-clone/core-diplomacy/Negotiation/Proposal';
import Negotiation from '@civ-clone/core-diplomacy/Negotiation';
import Player from '@civ-clone/core-player/Player';
import ProposeDeal from '@civ-clone/core-diplomacy/Negotiation/ProposeDeal';
export declare class SellAdvance extends ProposeDeal {
  private _advance;
  private _price;
  constructor(
    advance: Advance,
    price: Gold,
    by: Player,
    negotiation: Negotiation,
    ruleRegistry?: RuleRegistry,
    deal?: Deal | null,
    about?: IProposal | null
  );
  advance(): Advance;
  price(): Gold;
}
export default SellAdvance;
