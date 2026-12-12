# PakFund Screener

Pakistan open-end mutual fund screener. Rankings, cash versus sovereign, and plain-language notes on NAV, fees, and loads. Not an asset manager and not investment advice.

Developed by [Faisal Panawala](https://www.linkedin.com/in/panawala).

## Contact

The contact page does not send email. It opens a prefilled issue on [fpanawala/MUFAP-APP](https://github.com/fpanawala/MUFAP-APP/issues). The sender submits it on GitHub. Review notes there when you want.

## Run locally

```bash
npm install
npm run dev
```

The app listens on port 8080.

## Deploy on Vercel

1. Push this repo to GitHub.
2. Import it in Vercel. Framework preset can stay Other.
3. Build command: `npm run build`.
4. Deploy. Nitro writes the Vercel output.

Publish again after you change `src/lib/site.ts` if the issues repo ever moves.
