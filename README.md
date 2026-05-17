# GitHub User Activity

A Node.js application to fetch and display GitHub user activity using the GitHub API.

## Description

This project retrieves recent activity from a GitHub user and displays it in a formatted manner. It fetches events from the GitHub API and shows various activities such as repository creation, pushes, issues, starred repos, and forks.

## Features

- Fetch GitHub user activity via the GitHub API
- Display user events including:
  - Created repositories
  - Pushed commits
  - Issues
  - Starred repositories
  - Forked repositories
- Error handling for invalid usernames and API issues

## Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

Run the application with:

```bash
npm start
```

Or directly with Node.js:

```bash
node index.js <username>
```

Replace `<username>` with the GitHub username you want to check.

## Project Source

This project is based on the roadmap from: https://roadmap.sh/projects/github-user-activity

## Author

Diya Dhardev

## License

ISC
