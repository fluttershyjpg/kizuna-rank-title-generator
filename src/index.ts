import inquirer from 'inquirer';

import { generate } from './generator';
import { characterConfigMap } from './characterConfigMap';

import { Answers, CharacterOption, TitleLevel, TitleSize } from './types';

(async () => {
  const characterOptions: CharacterOption[] = Array.from(
    characterConfigMap,
    ([key, value]) => ({
      name: value.getName(),
      value: key,
    })
  );
  const answers = await inquirer.prompt<Answers>([
    {
      type: 'list',
      name: 'titleSize',
      message: 'Title size',
      choices: [
        { name: 'Main', value: TitleSize.MAIN },
        { name: 'Sub', value: TitleSize.SUB },
      ],
    },
    {
      type: 'list',
      name: 'titleLevel',
      message: 'Title level',
      choices: [
        { name: '1', value: TitleLevel.ONE },
        { name: '2', value: TitleLevel.TWO },
        { name: '3', value: TitleLevel.THREE },
      ],
    },
    {
      type: 'rawlist',
      name: 'lCharacter',
      message: 'Character (left side)',
      choices: characterOptions,
      pageSize: 10,
    },
    {
      type: 'rawlist',
      name: 'rCharacter',
      message: 'Character (right side)',
      choices: characterOptions,
      pageSize: 10,
    },
    {
      type: 'input',
      name: 'filename',
      message: 'Filename',
    },
  ]);
  await generate(
    answers.titleSize,
    answers.titleLevel,
    answers.lCharacter,
    answers.rCharacter
  );
})();
