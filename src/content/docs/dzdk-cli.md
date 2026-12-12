---
title: DZDK CLI for Dzaleka Online Services
description: Browse Dzaleka in a terminal, search public records, draw charts and export data for scripts.
section: developers
lastUpdated: 2026-12-12
---

Use `dzdk` to find a service, check an event or look up a job without leaving your terminal. The app reads the [public API](/api-docs) without an account or API key. This guide covers [version 0.2.1](https://pypi.org/project/dzdk/0.2.1/).

## Install and open the app

You need Python 3.9 or later. Choose one installation method. With [uv](https://docs.astral.sh/uv/), run

```bash
uv tool install dzdk
```

If you use pipx, run `pipx install dzdk`. Inside an activated Python virtual environment, use `python -m pip install dzdk`.

Check the version and launch the app.

```bash
dzdk --version
dzdk
```

In an interactive terminal, `dzdk` opens the same screen as `dzdk tui`. When input or output is redirected, it prints a command overview. Use `dzdk help` to see that overview at any time.

**Upgrading from an earlier release?** Run `uv tool upgrade dzdk`, `pipx upgrade dzdk` or `python -m pip install --upgrade dzdk` with the installer you used originally.

## Find a service

Open the Services tab directly and keep your current terminal size.

```bash
dzdk tui --tab services --no-resize
```

Press `/`, type a name or category, then press `Esc` to return to the list. Use the arrow keys to move between matches. Press `Enter` to read the details, `o` to open the website or `y` to copy the link.

| Key | Action |
| --- | --- |
| `1` to `9`, then `0` | Switch tabs when the cursor is outside a text field |
| `Ctrl+P` | Find a command, change the theme or jump to a loaded item |
| `Tab` | Move between panes or charts |
| `s` | Change the sort column |
| `[` and `]` | Resize the list pane |
| `z` | Expand the focused pane or restore the layout |
| `Backspace` | Return to the previous encyclopedia entry |
| `r` | Reload from the API |
| `F1` and `q` | Show help or quit |

The app asks supported terminals for a window of 140 columns by 42 rows. Below 110 columns, details appear under the list. To keep your window size on future launches, run `dzdk config --window-size off`.

## Search across collections

Search by keyword, or repeat `--type` to narrow the search to particular collections.

```bash
dzdk search "legal aid" --limit 5
dzdk search water --type encyclopedia --type resources
dzdk wiki search water
dzdk wiki get dzaleka-refugee-camp
```

The `services`, `events`, `jobs`, `news`, `resources` and `photos` groups each support `list`, `get` and `open`. Use the ID from the list to display a record or open its page in a browser.

```bash
dzdk services list --search advocacy
dzdk services get inua-advocacy
dzdk services open inua-advocacy
dzdk jobs list --status open --sort-by deadline
dzdk news list --sort-by date --sort-order desc --per-page 5
```

Lists show 12 records per page by default. Use `--page 2` for the next page. Run `dzdk jobs list --help` to see the filters and sort fields for jobs. For other collections, run `dzdk browse` to see the available names, then try `dzdk browse poets`.

## View charts and current information

Open **Insights** to explore population, needs, directory, activity and weather charts. You can also print a single chart or a whole group directly in the terminal.

```bash
dzdk chart --list
dzdk chart population-growth
dzdk chart --group Needs
```

The population growth chart covers 1994–2024. Check the reporting date before quoting a figure. For a population summary or current updates, use

```bash
dzdk population stats
dzdk stats overview
dzdk alerts
dzdk weather
```

## Export records and download files

For scripts, add `--json` to a list command to get **all matching records**, regardless of page size. A detail command with `--json` returns one record.

```bash
dzdk jobs list --status open --json > open-jobs.json
dzdk services get inua-advocacy --json
dzdk export csv --type services --output services.csv
dzdk export report --type services --output services.md
dzdk export all --output collections.json
```

To download a document, run `dzdk resources list` and replace `RESOURCE_ID` with the ID of a PDF in the results.

```bash
dzdk resources fetch --id RESOURCE_ID --output report.pdf
dzdk batch download --help
```

The CLI is read-only. Photo uploads, photo edits and batch uploads were removed in version 0.2. Use the [photo submission form](/photos/submit) or [resource submission form](/resources/submit) to contribute.

## Work with a slow connection

Responses stay fresh for five minutes by default. If the network fails, the client can show a previously cached response with a warning. Check the date before relying on time-sensitive information.

```bash
dzdk show-config
dzdk --no-cache events list
dzdk config --cache-ttl 3600
```

The last command changes the cache lifetime to one hour. Use `dzdk config --cache-ttl 300` to restore five minutes. Settings live in `~/.config/dzdk/config.yaml`, with cached responses in `~/.config/dzdk/cache`. Set `DZDK_CONFIG_DIR` to choose another directory.

## Check the connection

Run `dzdk status` for API information or `dzdk health` to check the status endpoint and main collections. A failed health check returns exit code 1. If the configured URL is wrong, restore the public API address and the default 30-second timeout.

```bash
dzdk config --url https://services.dzaleka.com/api --timeout 30
dzdk health
```

## Other ways to use dzdk

- **Interactive shell** — Run `dzdk shell` for command history and completion. Enter commands without the `dzdk` prefix and type `exit` to finish.
- **Browser** — Inside a virtual environment, install `python -m pip install "dzdk[serve]"`, then run `dzdk serve --port 8000` and visit [localhost on port 8000](http://localhost:8000).
- **AI assistants** — Run `dzdk mcp` to list the available tools and connection instructions. The [agent access guide](/docs/agent-access-guide) explains the read-only MCP server.

See the [full command reference](https://github.com/Dzaleka-Connect/dzdk-cli/blob/main/doc.md), [release notes](https://github.com/Dzaleka-Connect/dzdk-cli/blob/main/CHANGELOG.md) or [DZDK source repository](https://github.com/Dzaleka-Connect/dzdk-cli). For help with a listing, [contact the help desk](/help-desk).
