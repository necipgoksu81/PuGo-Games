# PuGo Games: pugogames.com

Static site for **PuGo Games**, served from GitHub Pages on the domain in `CNAME`.
No build step and no dependencies: push to the default branch and it is live.

## Pages

| Path              | What it is                                                        |
|-------------------|-------------------------------------------------------------------|
| `/`               | Home: the five games, the studio, contact                         |
| `/privacy/`       | Privacy Policy (linked from Google Play and in-game)              |
| `/terms/`         | Terms of Service (linked from the in-game settings)               |
| `/data-deletion/` | Data deletion instructions                                        |

Google Play and the games point at the last three, so those addresses must not change.
`app-ads.txt` must stay at the root: AdMob reads `pugogames.com/app-ads.txt`.

## Files

```
index.html      home page
style.css       all styling
site.js         header colour while scrolling; the site works without it
fonts/          Lilita One (titles) and Onest (text), both SIL Open Font License
images/<game>/  store art for each game: icon, logo, characters, screenshots
images/share.jpg  picture shown when the link is shared
pugo-banner.jpg   Push And Go! banner in the studio section. After replacing it, raise the
                  number in `pugo-banner.jpg?v=2` in index.html so browsers fetch the new one
```

## Games

| Game          | Package                          |
|---------------|----------------------------------|
| Curve Bullet  | `com.pugogames.curvebullet`      |
| Snake In      | `com.pugogames.snakein`          |
| Trash Grinder | `com.pugogames.trashgrinder`     |
| Zing Blast!   | `com.pugogames.slideblockjam`    |
| Blade Drop    | `com.pugogames.bladedrop`        |

Each game owns a colour: its key in the hero, its section, and the header while you
scroll through that section. The colours are listed at the top of `style.css`; the
header colours are the `data-bar` values in `index.html`.

## Editing the legal pages

The legal text sits inside `<div class="legal-wrap">`. Edit the words only. If you add or
rename a numbered heading, update the list in `<nav class="toc">` above it too.
