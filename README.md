# Hidden Flag Website Challenge

## Challenge description

A company has accidentally exposed sensitive information on its website. Your task is to inspect the site and find the hidden flag.

## What this site is

This is a small static website built with HTML, CSS, and JavaScript. It simulates a company homepage, but it also contains hidden information that a participant can discover with simple web inspection techniques.

## How to run it

1. Open `index.html` in a browser.
2. Optionally, serve the folder with a local static server if you prefer.

## What the participant needs to do

- Inspect the HTML source of `index.html`
- Open browser developer tools
- Review the JavaScript console, page source, or try to discover hidden files
- Find the hidden flag

## Intended solution

The flag is hidden in the site files:

- `script.js` contains a debugging message and a hidden flag variable
- There is also an unlinked hidden page: `secret.html`

The expected flag is:

```
GCS{hidden_flag_found}
```

## Learning objective

This challenge teaches basic web security awareness:

- how sensitive data can be accidentally exposed in source code
- the importance of not embedding secrets in client-side files
- how to use browser developer tools and source inspection to find hidden information
