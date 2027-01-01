import { ContactDependencies } from './contactMaker';
import Created from '@civ-clone/core-unit/Rules/Created';
import Moved from '@civ-clone/core-unit/Rules/Moved';
import TurnStart from '@civ-clone/core-player/Rules/TurnStart';
export declare const contactRules: (
  prefix: string,
  dependencies: ContactDependencies
) => (Created | Moved | TurnStart)[];
export default contactRules;
