import {
  CancelTreaty,
  DemandTribute,
  ExchangeKnowledge,
  JoinWar,
  JoinWarWithGift,
  OfferPeace,
  OfferPeaceWithGift,
} from '../Proposals';
import Deal from '@civ-clone/core-deal/Deal';
import Gold from '@civ-clone/base-city-yield-gold/Gold';
import Negotiation from '@civ-clone/core-diplomacy/Negotiation';
import Player from '@civ-clone/core-player/Player';
import ProposeDeal, {
  DealManner,
} from '@civ-clone/core-diplomacy/Negotiation/ProposeDeal';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import { expect } from 'chai';

type Put = (
  by: Player,
  third: Player,
  negotiation: Negotiation,
  deal?: Deal | null
) => ProposeDeal;

const rules = new RuleRegistry(),
  proposals: [string, DealManner, Put][] = [
    [
      'CancelTreaty',
      'request',
      (by, third, negotiation, deal) =>
        new CancelTreaty(third, by, negotiation, rules, deal),
    ],
    [
      'DemandTribute',
      'demand',
      (by, third, negotiation, deal) =>
        new DemandTribute(new Gold(50), by, negotiation, rules, deal),
    ],
    [
      'ExchangeKnowledge',
      'offer',
      (by, third, negotiation, deal) =>
        new ExchangeKnowledge([], by, negotiation, rules, deal),
    ],
    [
      'JoinWar',
      'request',
      (by, third, negotiation, deal) =>
        new JoinWar(third, by, negotiation, rules, deal),
    ],
    [
      'JoinWarWithGift',
      'request',
      (by, third, negotiation, deal) =>
        new JoinWarWithGift(third, new Gold(50), by, negotiation, rules, deal),
    ],
    [
      'OfferPeace',
      'offer',
      (by, third, negotiation, deal) =>
        new OfferPeace(by, negotiation, rules, deal),
    ],
    [
      'OfferPeaceWithGift',
      'offer',
      (by, third, negotiation, deal) =>
        new OfferPeaceWithGift('gold', [], by, negotiation, rules, deal),
    ],
  ];

describe('the deal a proposal puts', (): void => {
  proposals.forEach(([name, manner, put]): void => {
    it(`${name} puts the deal it is given, as ${
      manner === 'offer' ? 'an' : 'a'
    } ${manner}, and none if given none`, (): void => {
      const [by, other, third] = [0, 1, 2].map(() => new Player(rules)),
        negotiation = new Negotiation(by, other, rules),
        deal = new Deal(by, other),
        proposal = put(by, third, negotiation, deal);

      expect(proposal).instanceof(ProposeDeal);
      expect(proposal.deal() === deal).true;
      expect(proposal.manner()).equal(manner);
      expect(proposal.by() === by).true;
      expect(put(by, third, negotiation).deal()).null;
    });
  });
});
