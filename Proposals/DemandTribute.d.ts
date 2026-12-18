import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Advance from '@civ-clone/core-science/Advance';
import Gold from '@civ-clone/base-city-yield-gold/Gold';
import Deal from '@civ-clone/core-deal/Deal';
import { IProposal } from '@civ-clone/core-diplomacy/Negotiation/Proposal';
import Negotiation from '@civ-clone/core-diplomacy/Negotiation';
import Player from '@civ-clone/core-player/Player';
import ProposeDeal, {
  DealManner,
} from '@civ-clone/core-diplomacy/Negotiation/ProposeDeal';
export declare class DemandTribute extends ProposeDeal {
  private _tribute;
  constructor(
    tribute: Advance | Gold,
    by: Player,
    negotiation: Negotiation,
    ruleRegistry?: RuleRegistry,
    deal?: Deal | null,
    manner?: DealManner,
    about?: IProposal | null
  );
  kind(): string;
  tribute(): Advance | Gold;
}
export default DemandTribute;
