import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Advance from '@civ-clone/core-science/Advance';
import Deal from '@civ-clone/core-deal/Deal';
import Negotiation from '@civ-clone/core-diplomacy/Negotiation';
import Player from '@civ-clone/core-player/Player';
import ProposeDeal from '@civ-clone/core-diplomacy/Negotiation/ProposeDeal';
export declare class ExchangeKnowledge extends ProposeDeal {
  private _advances;
  constructor(
    advances: Advance[],
    by: Player,
    negotiation: Negotiation,
    ruleRegistry?: RuleRegistry,
    deal?: Deal | null
  );
  advances(): Advance[];
}
export default ExchangeKnowledge;
