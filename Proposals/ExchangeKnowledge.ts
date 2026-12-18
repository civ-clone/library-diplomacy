import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import Advance from '@civ-clone/core-science/Advance';
import Deal from '@civ-clone/core-deal/Deal';
import Negotiation from '@civ-clone/core-diplomacy/Negotiation';
import Player from '@civ-clone/core-player/Player';
import ProposeDeal from '@civ-clone/core-diplomacy/Negotiation/ProposeDeal';

export class ExchangeKnowledge extends ProposeDeal {
  private _advances: Advance[];

  constructor(
    advances: Advance[],
    by: Player,
    negotiation: Negotiation,
    ruleRegistry: RuleRegistry = ruleRegistryInstance,
    deal: Deal | null = null
  ) {
    super(deal, by, negotiation, { manner: 'offer' }, ruleRegistry);

    this._advances = advances;

    this.addKey('advances');
  }

  advances(): Advance[] {
    return this._advances;
  }
}

export default ExchangeKnowledge;
