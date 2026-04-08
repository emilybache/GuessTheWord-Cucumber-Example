import { Given, When, Then } from '@cucumber/cucumber';
import assert from 'assert';
import { Game, GameState } from '../../src/game';

let game: Game;

When('the Maker starts a game', function () {
  game = new Game();
  game.start();
});

Then('the Maker waits for a Breaker to join', function () {
  assert.strictEqual(game.state, GameState.WAITING_FOR_BREAKER);
});

Given('the Maker has started a game with the word {string}', function (word: string) {
  game = new Game();
  game.start(word);
});

When('the Breaker joins the Maker\'s game', function () {
  game.join();
});

Then('the Breaker must guess a word with {int} characters', function (expectedLength: number) {
  assert.strictEqual(game.getWordLength(), expectedLength);
});

Then('the Maker gives the clue {string}', function (expectedClue: string) {
  assert.strictEqual(game.getClue(), expectedClue);
});

Given('the current clue is {string}', function (currentClue: string) {
  game = new Game();
  for (const char of currentClue) {
    if (char !== '_') {
      game.addGuessedLetter(char);
    }
  }
});

Given('the word is {string}', function (word: string) {
  game.setWord(word);
});

Given('the current score is {int}', function (score: number) {
  game.setScore(score);
});

Given('the given guessed letters is {string}', function (guessedLetters: string) {
  for (const char of guessedLetters) {
    game.addGuessedLetter(char);
  }
});

Then('the guessed letters is {string}', function (expectedGuessedLetters: string) {
  assert.strictEqual(game.getGuessedLetters(), expectedGuessedLetters);
});

When('the Breaker makes a guess {string}', function (guess: string) {
  game.makeGuess(guess);
});

Then('the score is {int}', function (expectedScore: number) {
  assert.strictEqual(game.getScore(), expectedScore);
});

When('makes a guess {string}', function (guess: string) {
  game.makeGuess(guess);
});

Then('the Maker gives the score', function () {
  assert.ok(game.getScore() >= 0);
});

Given('the Maker has chosen a word', function () {
  game = new Game();
  game.start('silky');
});

When('the Breaker makes a guess', function () {
  game.makeGuess('s');
});

Then('the Maker is asked to score', function () {
  assert.ok(game.getScore() >= 0);
});
