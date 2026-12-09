import Effect from '@civ-clone/core-rule/Effect';
import Criterion from '@civ-clone/core-rule/Criterion';
import Meets from '../Rules/Unit/Meets';
import MeetsBeside from '../Rules/Unit/MeetsBeside';
import Player from '@civ-clone/core-player/Player';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';
import UnitRegistry from '@civ-clone/core-unit/UnitRegistry';
import { expect } from 'chai';
import playersMet, { neighboursMet, playersAdded } from '../lib/playersMet';

describe('playersMet', (): void => {
  // A unit of `me` with two neighbouring tiles, and the units standing on each of them.
  const setUp = (standing: (me: Player, others: Player[]) => Player[][]) => {
    const ruleRegistry = new RuleRegistry(),
      me = new Player(ruleRegistry),
      others = [new Player(ruleRegistry), new Player(ruleRegistry)],
      neighbours = standing(me, others).map((players) => ({
        players,
      })),
      unitRegistry = {
        getByTile: (tile: Tile): Unit[] =>
          (tile as unknown as { players: Player[] }).players.map(
            (player) => ({ player: () => player } as unknown as Unit)
          ),
      } as unknown as UnitRegistry,
      unit = {
        player: () => me,
        tile: () => ({ getNeighbours: () => neighbours }),
      } as unknown as Unit;

    return { me, others, ruleRegistry, unit, unitRegistry };
  };

  it('should be the other players with a unit next door, each once, and never the unit’s own', (): void => {
    const { others, ruleRegistry, unit, unitRegistry } = setUp((me, [a, b]) => [
      [a, a, me],
      [b, a],
    ]);

    expect(playersMet(unit, unitRegistry, ruleRegistry)).to.eql(others);
  });

  it('should be nobody with nobody next door and no rule', (): void => {
    const { ruleRegistry, unit, unitRegistry } = setUp((me) => [[me], []]);

    expect(playersMet(unit, unitRegistry, ruleRegistry)).to.eql([]);
  });

  it('should add the players a rule names to those next door, rather than take their place', (): void => {
    const { me, others, ruleRegistry, unit, unitRegistry } = setUp(
      (me, [a]) => [[a], []]
    );

    ruleRegistry.register(
      new Meets(new Effect((): Player[] => [others[1], others[0], me])),
      new Meets(new Effect((): Player[] => []))
    );

    expect(playersMet(unit, unitRegistry, ruleRegistry)).to.eql(others);
    // Those the rules add, without the neighbours: who it meets for standing there.
    expect(playersAdded(unit, ruleRegistry)).to.eql([others[1], others[0]]);
  });

  it('should add nobody with no rule', (): void => {
    const { ruleRegistry, unit } = setUp((me, [a]) => [[a]]);

    expect(playersAdded(unit, ruleRegistry)).to.eql([]);
  });

  it('should leave out the neighbours a rule says the unit doesn’t meet, and only those', (): void => {
    const { others, ruleRegistry, unit, unitRegistry } = setUp((me, [a, b]) => [
      [a, me],
      [b],
    ]);

    ruleRegistry.register(
      new MeetsBeside(
        new Criterion(
          (meeting: Unit, other: Unit): boolean => meeting === unit
        ),
        new Effect(
          (meeting: Unit, other: Unit): boolean => other.player() !== others[1]
        )
      ),
      new MeetsBeside(new Effect((): boolean => true))
    );

    expect(neighboursMet(unit, unitRegistry, ruleRegistry)).to.eql([others[0]]);
    expect(playersMet(unit, unitRegistry, ruleRegistry)).to.eql([others[0]]);
  });

  it('should still add those a rule names that no neighbour brings', (): void => {
    const { others, ruleRegistry, unit, unitRegistry } = setUp((me, [a, b]) => [
      [b],
    ]);

    ruleRegistry.register(
      new MeetsBeside(new Effect((): boolean => false)),
      new Meets(new Effect((): Player[] => [others[1]]))
    );

    expect(neighboursMet(unit, unitRegistry, ruleRegistry)).to.eql([]);
    expect(playersMet(unit, unitRegistry, ruleRegistry)).to.eql([others[1]]);
  });
});
