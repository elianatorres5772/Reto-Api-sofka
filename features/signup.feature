@api
Feature: Demoblaze signup service
  As a Demoblaze API client
  I want to register users through the /signup service
  So that I can validate its responses

  Scenario: Sign up a new user
    Given the user has a new username with password "Qa12345*"
    When they sign up through the signup service
    Then the response status code should be 200
    And the response body should be empty

  Scenario: Try to sign up a user that already exists
    Given the user is already registered with password "Qa12345*"
    When they sign up again with the same credentials
    Then the response status code should be 200
    And the response should have the error message "This user already exist."