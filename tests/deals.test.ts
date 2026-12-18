import {
  AskAlly,
  CancelAlliance,
  CancelTreaty,
  DemandTribute,
  DemandWithdrawal,
  ExchangeKnowledge,
  Gift,
  JoinWar,
  JoinWarWithGift,
  OfferCeasefire,
  OfferPeace,
  OfferPeaceWithGift,
  ProposeAlliance,
  SellAdvance,
  ShareMaps,
} from '../Proposals';
import Advance from '@civ-clone/core-science/Advance';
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
  writing = {} as Advance,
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
      'offer',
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
    [
      'AskAlly',
      'request',
      (by, third, negotiation, deal) =>
        new AskAlly(by, negotiation, rules, deal),
    ],
    [
      'CancelAlliance',
      'notice',
      (by, third, negotiation, deal) =>
        new CancelAlliance(by, negotiation, rules, deal),
    ],
    [
      'DemandWithdrawal',
      'demand',
      (by, third, negotiation, deal) =>
        new DemandWithdrawal(by, negotiation, rules, deal),
    ],
    [
      'OfferCeasefire',
      'offer',
      (by, third, negotiation, deal) =>
        new OfferCeasefire(by, negotiation, rules, deal),
    ],
    [
      'ProposeAlliance',
      'offer',
      (by, third, negotiation, deal) =>
        new ProposeAlliance(by, negotiation, rules, deal),
    ],
    [
      'ShareMaps',
      'offer',
      (by, third, negotiation, deal) =>
        new ShareMaps(by, negotiation, rules, deal),
    ],
    [
      'Gift',
      'offer',
      (by, third, negotiation, deal) =>
        new Gift(new Gold(50), by, negotiation, rules, deal),
    ],
    [
      'SellAdvance',
      'offer',
      (by, third, negotiation, deal) =>
        new SellAdvance(writing, new Gold(50), by, negotiation, rules, deal),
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

  it('a price, or a concession, says what proposal it is for', (): void => {
    const [by, other, third] = [0, 1, 2].map(() => new Player(rules)),
      negotiation = new Negotiation(by, other, rules),
      peace = new OfferPeace(other, negotiation, rules),
      gold = new Gold(50);

    [
      new DemandTribute(gold, by, negotiation, rules, null, 'offer', peace),
      new Gift(gold, by, negotiation, rules, null, peace),
      new JoinWar(third, by, negotiation, rules, null, 'offer', peace),
      new SellAdvance(writing, gold, by, negotiation, rules, null, peace),
    ].forEach((proposal) => {
      expect(proposal.about() === peace).true;
      expect(proposal.manner()).equal('offer');
    });

    expect(new Gift(gold, by, negotiation, rules).about()).null;
  });
});
