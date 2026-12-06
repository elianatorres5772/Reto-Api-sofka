@api
Feature: Demoblaze login service
  As a Demoblaze API client
  I want to log in through the /login service
  So that I can validate its responses

  Background:
    Given the user is already registered with password "Qa12345*"

  Scenario: Log in with valid username and password
    When the user logs in with password "Qa12345*"
    Then the response status code should be 200
    And the response should contain an authentication token

  Scenario: Log in with a wrong password
    When the user logs in with password "ClaveMala123"
    Then the response status code should be 200
    And the response should have the error message "Wrong password."

  Scenario: Log in with a user that does not exist
    When the user logs in as a non-existent user with password "Qa12345*"
    Then the response status code should be 200
    And the response should have the error message "User does not exist."

  Scenario: Log in sending only the password
    When the user logs in sending only the password
    Then the response status code should be 200
    And the response should have the error message "Bad parameter, missing username"

  Scenario: Log in without credentials
    When the user logs in without credentials
    Then the response status code should be 200
    And the response should have the error message "Bad parameter, missing username"
