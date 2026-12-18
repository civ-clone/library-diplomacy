import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import Advance from '@civ-clone/core-science/Advance';
import Gold from '@civ-clone/base-city-yield-gold/Gold';
import Deal from '@civ-clone/core-deal/Deal';
import Negotiation from '@civ-clone/core-diplomacy/Negotiation';
import Player from '@civ-clone/core-player/Player';
import ProposeDeal from '@civ-clone/core-diplomacy/Negotiation/ProposeDeal';

export class DemandTribute extends ProposeDeal {
  private _tribute: Advance | Gold;

  constructor(
    tribute: Advance | Gold,
    by: Player,
    negotiation: Negotiation,
    ruleRegistry: RuleRegistry = ruleRegistryInstance,
    deal: Deal | null = null
  ) {
    super(deal, by, negotiation, { manner: 'demand' }, ruleRegistry);

    this._tribute = tribute;

    this.addKey('kind', 'tribute');
  }

  // What is demanded, 'gold' or 'advance', for the wording.
  kind(): string {
    return this._tribute instanceof Gold ? 'gold' : 'advance';
  }

  tribute(): Advance | Gold {
    return this._tribute;
  }
}

export default DemandTribute;
