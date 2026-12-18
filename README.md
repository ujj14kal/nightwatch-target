# nightwatch-target

A small Express API with known security weaknesses, made during the WeMakeDevs Night Shift hackathon
(December 2026) as the target repo for the [NightWatch_AI](https://github.com/samK777/NightWatch_AI)
crew. Overnight, the crew reads this repo's SonarQube Cloud findings, fixes them with Tirion, checks
each fix with these tests in a Docker sandbox, and opens a pull request. Humans review and merge.

Do not deploy this app. It is weak on purpose.

## Run the tests (one command)

```sh
npm ci
npm test
```

`npm test` runs `node --test` and also writes a JUnit report to `junit.xml`. Node.js 22.18 or newer.

## Docker image for the crew's sandbox

The crew runs the tests with no network, so the image has the dependencies installed already:

```sh
docker build -t nightwatch-target-deps .
docker run --rm --network none nightwatch-target-deps
```

## Known findings

| Rule | File | What is wrong |
|---|---|---|
| S2076 | `src/routes/greet.js` | An OS command is built from the query string |
| S3649 | `src/routes/users.js` | SQL is built by joining strings |
| S2083 | `src/routes/docs.js` | A file path is built from user input |
| S4790 | `src/routes/accounts.js` | Passwords are hashed with MD5 |
| S5146 | `src/routes/redirect.js` | The redirect target comes from user input |
| S2076 | `src/lib/shell.js`, `src/routes/lines.js` | A command line is built in the route and run by the helper; a safe fix changes both files |

## License

MIT, see [LICENSE](LICENSE).
