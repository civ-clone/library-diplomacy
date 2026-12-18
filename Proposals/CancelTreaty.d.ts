import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Deal from '@civ-clone/core-deal/Deal';
import Negotiation from '@civ-clone/core-diplomacy/Negotiation';
import Player from '@civ-clone/core-player/Player';
import ProposeDeal from '@civ-clone/core-diplomacy/Negotiation/ProposeDeal';
export declare class CancelTreaty extends ProposeDeal {
  private _with;
  constructor(
    withPlayer: Player,
    by: Player,
    negotiation: Negotiation,
    ruleRegistry?: RuleRegistry,
    deal?: Deal | null
  );
  with(): Player;
}
export default CancelTreaty;
