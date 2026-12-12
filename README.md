# Top 10 Today

A tiny Stremio addon with two rows: **Top 10 Movies Today** and **Top 10 Series Today**, the most watched titles on [Trakt](https://trakt.tv) today, across every streaming service. It is a set of static files on GitHub Pages, refreshed every morning by a GitHub Action.

Install: add `https://alharethh.github.io/stremio-top10-today/manifest.json` as an addon in Stremio, Nuvio or any app that takes Stremio addons.

It only lists titles (IMDb IDs, names, posters); streams come from your own addons.

Data from Trakt. This addon is not endorsed or certified by Trakt. Posters via metahub.

## Run it yourself
Fork it, add a repository secret `TRAKT_CLIENT_ID` (the Client ID of your own Trakt API app), turn on GitHub Pages from `main` / `docs`, and run the "Update Top 10" workflow once.
