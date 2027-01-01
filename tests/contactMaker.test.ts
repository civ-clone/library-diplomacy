import Barbarian from '@civ-clone/base-civilization-barbarian/Barbarian';
import City from '@civ-clone/core-city/City';
import Contact from '@civ-clone/base-diplomacy-interaction-contact/Contact';
import Created from '@civ-clone/core-unit/Rules/Created';
import Effect from '@civ-clone/core-rule/Effect';
import { Game } from '@civ-clone/core-game';
import MakesContact from '../Rules/Unit/MakesContact';
import Moved from '@civ-clone/core-unit/Rules/Moved';
import Player from '@civ-clone/core-player/Player';
import TurnStart from '@civ-clone/core-player/Rules/TurnStart';
import Unit from '@civ-clone/core-unit/Unit';
import contactMaker, { ContactDependencies } from '../lib/contactMaker';
import contactRules from '../lib/contactRules';
import { expect } from 'chai';

describe('contactMaker', (): void => {
  const setUp = () => {
    const game = new Game(),
      players = [0, 1, 2].map(() => new Player(game.rules)),
      [me, other, barbarians] = players,
      units = players.map(
        (player): Unit =>
          Object.assign(Object.create(Unit.prototype), {
            destroyed: () => false,
            player: () => player,
            tile: () => null,
          })
      ),
      dependencies: ContactDependencies = {
        cityRegistry: game.cities,
        interactionRegistry: game.interactions,
        playerRegistry: game.players,
        ruleRegistry: game.rules,
        turn: game.turn,
        unitRegistry: game.units,
      },
      contacts = (): number =>
        game.interactions.filter((each) => each instanceof Contact).length;

    let asked = 0;

    barbarians.setCivilization(new Barbarian());
    game.players.register(...players);
    units.forEach((unit) => game.units.register(unit));
    game.rules.register(
      new MakesContact(
        new Effect((): Player[] => {
          asked++;

          return [me, other, barbarians];
        })
      ),
      ...contactRules('test', dependencies)
    );

    return { asked: () => asked, contacts, dependencies, game, units };
  };

  it('should make contact once a pair, and never with barbarians or oneself', (): void => {
    const { contacts, dependencies, units } = setUp(),
      { lookRound } = contactMaker(dependencies);

    units.forEach(lookRound);
    units.forEach(lookRound);
    expect(contacts()).to.equal(1);
  });

  it('should be one for each game', (): void => {
    const { dependencies } = setUp();

    expect(contactMaker(dependencies)).to.equal(
      contactMaker({ ...dependencies })
    );
    expect(contactMaker(setUp().dependencies)).not.to.equal(
      contactMaker(dependencies)
    );
  });

  it('should have a unit look round as it moves, and not once everybody is met', (): void => {
    const { asked, contacts, game, units } = setUp(),
      [unit] = units,
      moved = (): void => {
        game.rules.process(Moved, unit, null as any);
      };

    moved();
    expect([contacts(), asked()]).to.eql([1, 1]);
    game.rules.process(TurnStart, unit.player());
    moved();
    expect(asked()).to.equal(1);
    // Somebody new, whom nobody has looked for.
    game.players.register(new Player(game.rules));
    moved();
    expect(asked()).to.equal(2);
  });

  it('should have a unit look round when it’s made', (): void => {
    const { contacts, game, units } = setUp();

    game.rules.process(Created, units[0]);
    expect(contacts()).to.equal(1);
  });

  it('should go on looking for somebody with a city and no units', (): void => {
    const { asked, game, units } = setUp(),
      [unit] = units,
      late = new Player(game.rules);

    game.rules.process(Moved, unit, null as any);
    game.players.register(late);
    game.cities.register(
      Object.assign(Object.create(City.prototype), { player: () => late })
    );
    game.rules.process(TurnStart, unit.player());

    const before = asked();

    game.rules.process(Moved, unit, null as any);
    expect(asked()).to.equal(before + 1);
  });

  it('should have every unit look round as its player’s turn starts', (): void => {
    const { contacts, game, units } = setUp();

    game.rules.process(TurnStart, units[2].player());
    expect(contacts()).to.equal(0);
    game.rules.process(TurnStart, units[0].player());
    expect(contacts()).to.equal(1);
  });
});
