import { Character } from './Character';
import { TitleLevel } from './TitleLevel';
import { TitleSize } from './TitleSize';

interface Answers {
  titleSize: TitleSize;
  titleLevel: TitleLevel;
  lCharacter: Character;
  rCharacter: Character;
  filename: string;
}

export { Answers };
