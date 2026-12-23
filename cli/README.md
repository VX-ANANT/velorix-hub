# @velorix/cli

Official zero-dependency command-line tool for the [VeloRix Tournaments](https://velorix-esports.tech/developers) public read-only API.

Requires Node.js 18+.

## Commands

```bash
velorix info
velorix status
velorix apk
velorix pages list --limit 10
velorix pages get refund-policy
```

Add `--json` to any command for structured JSON output suitable for scripts and AI agents.

## Run from source

```bash
node cli/bin/velorix.mjs status
node cli/bin/velorix.mjs status --json
```

## Publishing to npm

Once you are signed into an npm account with publish rights for `@velorix/cli` (or rename `name` in `package.json` to an unscoped/owned scope):

```bash
cd cli
npm publish --access public
```
