Feature: Guess the word

  Scenario: Maker starts a game
    When the Maker starts a game
    Then the Maker waits for a Breaker to join

  Scenario: Breaker joins a game
    Given the Maker has started a game with the word "silky"
    When the Breaker joins the Maker's game
    Then the Maker gives the clue "_____"

  Scenario: Breaker makes a guess
    Given the current clue is "_____"
    And the given guessed letters is "e"
    And the word is "silky"
    And the current score is 1
    When the Breaker makes a guess "l"
    Then the Maker gives the clue "__l__"
    And the guessed letters is "el"
    And the score is 2

