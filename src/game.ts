export enum GameState {
  WAITING_FOR_BREAKER,
  GAME_IN_PROGRESS,
}

export class Game {
  public state: GameState = GameState.WAITING_FOR_BREAKER;
  private word: string = '';
  private score: number = 0;
  private guessedLetters: Set<string> = new Set();

  start(word: string = ''): void {
    this.word = word;
    this.state = GameState.WAITING_FOR_BREAKER;
    this.score = 0;
    this.guessedLetters.clear();
  }

  join(): void {
    if (this.state === GameState.WAITING_FOR_BREAKER) {
      this.state = GameState.GAME_IN_PROGRESS;
    }
  }

  getWordLength(): number {
    return this.word.length;
  }

  makeGuess(guess: string): void {
    this.score++;
    if (guess.length === 1) {
      this.guessedLetters.add(guess);
    }
  }

  getScore(): number {
    return this.score;
  }

  getGuessedLetters(): string {
    return Array.from(this.guessedLetters).join('');
  }

  setScore(score: number): void {
    this.score = score;
  }

  getClue(): string {
    return this.word
      .split('')
      .map((letter) => (this.guessedLetters.has(letter) ? letter : '_'))
      .join('');
  }

  setWord(word: string): void {
    this.word = word;
  }

  addGuessedLetter(letter: string): void {
    this.guessedLetters.add(letter);
  }
}
