import fs from 'node:fs';
import path from 'node:path';
import sharp, { OutputInfo, OverlayOptions, Sharp } from 'sharp';

import { characterConfigMap } from './characterConfigMap';

import { Character, TitleLevel, TitleSize } from './types';
import { CharacterConfig } from './CharacterConfig';

const backgroundAssetsPath = 'assets/background';
const iconAssetsPath = 'assets/icons';

/**
 * Generates a Kizuna Rank title
 * @param size Size of the title, determines if large or small title
 * @param level Level of the title, determines the title border
 * @param lCharacter Character found on the left side
 * @param rCharacter Character found on the right side
 * @param filename Name of the resulting file, optional
 * @returns Output info of the file
 */
const generate = async (
  size: TitleSize,
  level: TitleLevel,
  lCharacter: Character,
  rCharacter: Character,
  filename: string | undefined = undefined
): Promise<OutputInfo> => {
  const lCharacterConfig: CharacterConfig = characterConfigMap.get(lCharacter);
  const rCharacterConfig: CharacterConfig = characterConfigMap.get(rCharacter);

  let combined: Sharp;
  let sizePathStub: string;
  switch (size) {
    case TitleSize.MAIN:
      combined = await generateMain(level, lCharacterConfig, rCharacterConfig);
      sizePathStub = 'main';
      break;
    case TitleSize.SUB:
      combined = await generateSub(level, lCharacterConfig, rCharacterConfig);
      sizePathStub = 'sub';
      break;
  }

  const levelPathStubMap: Record<TitleLevel, string> = {
    [TitleLevel.ONE]: '1',
    [TitleLevel.TWO]: '2',
    [TitleLevel.THREE]: '3',
  };
  const levelPathStub: string = levelPathStubMap[level];

  return combined.png({ compressionLevel: 0 }).toFile(
    path.join(
      process.cwd(),

      filename ??
        `./output/${removeInvalidFilenameCharacters(
          lCharacterConfig.getName()
        )} and ${removeInvalidFilenameCharacters(
          rCharacterConfig.getName()
        )} Kizuna Rank title level ${levelPathStub} (${sizePathStub}).png`
    )
  );
};

/**
 * Generates the large version of a title
 * @param level The level of the title, determines the title border
 * @param lCharacterConfig Configuration of the character on the left side
 * @param rCharacterConfig Configuration of the character on the right side
 * @returns A sharp object for further processing
 */
const generateMain = async (
  level: TitleLevel,
  lCharacterConfig: CharacterConfig,
  rCharacterConfig: CharacterConfig
): Promise<Sharp> => {
  const finalWidth = 380;
  const finalHeight = 80;

  const temporaryHeight = 136;
  const topOffset = 93;

  const levelPathStubMap: Record<TitleLevel, string> = {
    [TitleLevel.ONE]: '1',
    [TitleLevel.TWO]: '2',
    [TitleLevel.THREE]: '3',
  };

  const combined: Buffer = await sharp({
    create: {
      width: finalWidth,
      height: temporaryHeight,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([
      ...getCharacterBackgroundLayers(
        finalWidth,
        temporaryHeight,
        lCharacterConfig.getColor(),
        rCharacterConfig.getColor()
      ),
      {
        input: getImageBuffer(
          `./${backgroundAssetsPath}/degree_bgTexture_main.png`
        ),
        left: 0,
        top: 43,
      },
      {
        input: getImageBuffer(
          `./${iconAssetsPath}/${lCharacterConfig.getPath()}`
        ),
        left: 5,
        top: 0,
      },
      {
        input: getImageBuffer(
          `./${iconAssetsPath}/${rCharacterConfig.getPath()}`
        ),
        left: 220,
        top: 0,
      },
      {
        input: getImageBuffer(`./${backgroundAssetsPath}/mask_degree_main.png`),
        blend: 'dest-in',
        left: 0,
        top: temporaryHeight - topOffset,
      },
      {
        input: getImageBuffer(
          `./${backgroundAssetsPath}/frame_degree_m_${levelPathStubMap[level]}.png`
        ),
        left: 0,
        top: temporaryHeight - topOffset,
      },
    ])
    .png()
    .toBuffer();

  return sharp(combined).extract({
    left: 0,
    top: temporaryHeight - topOffset,
    width: finalWidth,
    height: finalHeight,
  });
};

/**
 * Generates the small version of a title
 * @param level The level of the title, determines the title border
 * @param lCharacterConfig Configuration of the character on the left side
 * @param rCharacterConfig Configuration of the character on the right side
 * @returns A sharp object for further processing
 */
const generateSub = async (
  level: TitleLevel,
  lCharacterConfig: CharacterConfig,
  rCharacterConfig: CharacterConfig
): Promise<Sharp> => {
  const levelPathStubMap: Record<TitleLevel, string> = {
    [TitleLevel.ONE]: '1',
    [TitleLevel.TWO]: '2',
    [TitleLevel.THREE]: '3',
  };
  const finalWidth = 180;
  const finalHeight = 80;

  const temporaryHeight = 102;
  const topOffset = 80;

  const originalCharacterIconHeight = 136;
  const originalCharacterIconWeight = 160;
  const resizedCharacterIconWidth =
    (temporaryHeight / originalCharacterIconHeight) *
    originalCharacterIconWeight;

  const lCharacterLeftOffset = 2;
  const rCharacterLCrop = 32;

  const lCharacterIconBuffer = await sharp(
    getImageBuffer(`./${iconAssetsPath}/${lCharacterConfig.getPath()}`)
  )
    .resize({ height: temporaryHeight })
    .extract({
      left: 0,
      top: 0,
      width: finalWidth / 2 - lCharacterLeftOffset,
      height: temporaryHeight,
    })
    .toBuffer();
  const rCharacterIconBuffer = await sharp(
    getImageBuffer(`./${iconAssetsPath}/${rCharacterConfig.getPath()}`)
  )
    .resize({ height: temporaryHeight })
    .extract({
      left: rCharacterLCrop,
      top: 0,
      width: resizedCharacterIconWidth - rCharacterLCrop,
      height: temporaryHeight,
    })
    .toBuffer();

  const combined = await sharp({
    create: {
      width: finalWidth,
      height: temporaryHeight,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([
      ...getCharacterBackgroundLayers(
        finalWidth,
        temporaryHeight,
        lCharacterConfig.getColor(),
        rCharacterConfig.getColor()
      ),
      {
        input: lCharacterIconBuffer,
        left: lCharacterLeftOffset,
        top: 0,
      },
      {
        input: rCharacterIconBuffer,
        left: finalWidth / 2,
        top: 0,
      },
      // insert bg here
      {
        input: getImageBuffer(`./${backgroundAssetsPath}/mask_degree_sub.png`),
        blend: 'dest-in',
        left: 0,
        top: temporaryHeight - topOffset,
      },
      {
        input: getImageBuffer(
          `./${backgroundAssetsPath}/frame_degree_s_${levelPathStubMap[level]}.png`
        ),
        left: 0,
        top: temporaryHeight - topOffset,
      },
    ])
    .png()
    .toBuffer();

  return sharp(combined).extract({
    left: 0,
    top: temporaryHeight - topOffset,
    width: finalWidth,
    height: finalHeight,
  });
};

/**
 * Gets the background layers based on the two characters
 * @param width Width of the layers
 * @param height Height of the layers
 * @param lCharacterColor Color of the left side layer
 * @param rCharacterColor Color of the right side layer
 * @returns An array of overlap options to be used within sharp.compose
 */
const getCharacterBackgroundLayers = (
  width: number,
  height: number,
  lCharacterColor: string,
  rCharacterColor: string
): OverlayOptions[] => {
  return [
    {
      input: {
        create: {
          width: width / 2,
          height: height,
          channels: 4,
          background: lCharacterColor,
        },
      },
      top: 0,
      left: 0,
    },
    {
      input: {
        create: {
          width: width / 2,
          height: height,
          channels: 4,
          background: rCharacterColor,
        },
      },
      top: 0,
      left: width / 2,
    },
  ];
};

/**
 * Reads in an image as a buffer, since sharp does not play nice with pkg's snapshot virtual file system
 * @param imagePath The path of the image relative to this file
 * @returns
 */
const getImageBuffer = (imagePath: string): Buffer => {
  return fs.readFileSync(new URL(imagePath, import.meta.url));
};

const removeInvalidFilenameCharacters = (str: string): string =>
  str.replace(/[/\\?%*:|"<>]/g, '');

export { generate };
