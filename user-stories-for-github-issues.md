# User Stories — paste each one as a separate GitHub Issue

Repo: `fullstack-capstone-project` → Issues tab → New issue → paste title + body →
apply the suggested label → repeat for all 8 → screenshot the Issues list as
`userstories.png` for Task 2.

---

## 1. Title: User can register an account
**Label:** `new`

As a new visitor, I want to create an account with my name, email, and password,
so that I can list items and save my activity on GiftLink.

**Acceptance Criteria:**
1. Given valid details, when I submit the form, then my account is created and I'm logged in.
2. Given an email that's already registered, when I submit, then I see a clear error.

**Story Points:** 3

---

## 2. Title: User can log in
**Label:** `new`

As a returning user, I want to log in with my email and password, so that I can
access my account and continue using GiftLink.

**Acceptance Criteria:**
1. Given correct credentials, when I submit, then I'm logged in and redirected to the home page.
2. Given incorrect credentials, when I submit, then I see an error and stay on the login page.

**Story Points:** 2

---

## 3. Title: User can browse all available gifts
**Label:** `new`

As any visitor, I want to see all currently listed gift items on the home page,
so that I can discover things I might want before signing up.

**Acceptance Criteria:**
1. Given items exist in the database, when I load the home page, then I see them listed.
2. Given no items match the active category filter, then I see an empty state message.

**Story Points:** 3

---

## 4. Title: User can view full details of a gift item
**Label:** `new`

As a visitor, I want to open a single gift item and see its full description,
condition, and comments, so that I can decide whether to claim it.

**Acceptance Criteria:**
1. Given a valid item id, when I open its details page, then I see name, category, condition, and description.
2. Given an invalid id, when I open the details page, then I see a not-found message.

**Story Points:** 2

---

## 5. Title: User can search and filter gifts by category
**Label:** `backlog`

As a visitor, I want to filter listings by category, condition, or keyword,
so that I can quickly find relevant items instead of scrolling through everything.

**Acceptance Criteria:**
1. Given a category filter, when I search, then only items in that category are shown.
2. Given a keyword, when I search, then items whose name matches the keyword are shown.

**Story Points:** 5

---

## 6. Title: User can comment on a gift item with sentiment shown
**Label:** `backlog`

As a logged-in user, I want to leave a comment on a gift item and see whether it
reads as positive or negative, so that gifters get a sense of community feedback.

**Acceptance Criteria:**
1. Given a comment is submitted, when it's saved, then it appears in the item's comment list.
2. Given a comment's text, when it's analyzed, then a sentiment label (positive/neutral/negative) is shown next to it.

**Story Points:** 5

---

## 7. Title: User can edit their profile information
**Label:** `icebox`

As a logged-in user, I want to update my display name, so that my listings show
up-to-date information to other users.

**Acceptance Criteria:**
1. Given I change my name and save, when the update succeeds, then my new name is reflected immediately.
2. Given the update fails, when I retry, then I see a clear error message.

**Story Points:** 3

---

## 8. Title: Set up automated CI/CD pipeline
**Label:** `technical debt`

As the developer, I want every push to automatically install dependencies, run
tests, and build all three services, so that broken code never reaches the main
branch unnoticed.

**Acceptance Criteria:**
1. Given a push to main, when the workflow runs, then backend, sentiment, and frontend each install, test/build successfully.
2. Given a failing test, when the workflow runs, then the pipeline fails and blocks the merge.

**Story Points:** 5
