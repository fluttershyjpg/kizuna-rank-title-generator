class CharacterConfig {
  private name: string;
  private color: string;
  private path: string;

  public constructor(name: string, color: string, path: string) {
    this.name = name;
    this.color = color;
    this.path = path;
  }

  public getName(): string {
    return this.name;
  }

  public getColor(): string {
    return this.color;
  }

  public getPath(): string {
    return this.path;
  }
}

export { CharacterConfig };
