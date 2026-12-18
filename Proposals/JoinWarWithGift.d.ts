import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Deal from '@civ-clone/core-deal/Deal';
import Gold from '@civ-clone/base-city-yield-gold/Gold';
import JoinWar from './JoinWar';
import Negotiation from '@civ-clone/core-diplomacy/Negotiation';
import Player from '@civ-clone/core-player/Player';
export declare class JoinWarWithGift extends JoinWar {
  private _gift;
  constructor(
    against: Player,
    gift: Gold,
    by: Player,
    negotiation: Negotiation,
    ruleRegistry?: RuleRegistry,
    deal?: Deal | null
  );
  gift(): Gold;
}
export default JoinWarWithGift;
