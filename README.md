# Garage door landing page

A landing page for a local repair company. The visitor picks what the door is doing, the door on the page acts it out, and the likely cause, price range and visit time show up before the form.

**Live demo:** https://danbws.github.io/garage-door-landing/

This is a portfolio demo. The company, towns, prices and phone number are fictional.

![Landing page](docs/desktop.png)

## What it shows

- One choice drives the drawing, the price and the booking form
- Prices, towns and form rules live in one file, `quote.js`, so the owner can change a price in one place
- Works with the keyboard, respects reduced motion, and the main content shows without JavaScript
- On a phone, the call button stays at the bottom of the screen
- No framework, no build step, no image files to download besides the icon

The form checks the fields but does not send anything. On a real site it would go to the owner by email or text message.

## Run it

You need Node 20 or newer.

```
npm start
npm test
```

Built by Daniel Bichof with AI assistance.
