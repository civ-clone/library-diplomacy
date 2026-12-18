import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Deal from '@civ-clone/core-deal/Deal';
import { IProposal } from '@civ-clone/core-diplomacy/Negotiation/Proposal';
import Negotiation from '@civ-clone/core-diplomacy/Negotiation';
import Player from '@civ-clone/core-player/Player';
import ProposeDeal, {
  DealManner,
} from '@civ-clone/core-diplomacy/Negotiation/ProposeDeal';
export declare class JoinWar extends ProposeDeal {
  private _against;
  constructor(
    against: Player,
    by: Player,
    negotiation: Negotiation,
    ruleRegistry?: RuleRegistry,
    deal?: Deal | null,
    manner?: DealManner,
    about?: IProposal | null
  );
  against(): Player;
}
export default JoinWar;
