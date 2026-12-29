# REAL ESTATE – upute

## Objava (GitHub Pages)
1. Na github.com napravi novi javni repozitorij `real-estate`.
2. Add file > Upload files: prevuci SVE iz raspakovanog foldera (index.html mora biti u korijenu).
3. Settings > Pages > Deploy from a branch > main / (root) > Save.
4. Adresa: https://TVOJ-NALOG.github.io/real-estate-/

Ako adresa nije https://herz-routes.github.io/real-estate-/, promijeni BASE_URL u build.py (izvorni paket) i pokreni `python3 build.py`.

## Aktivacija forme
Na objavljenom sajtu pošalji jedan test upit. Zatim u herzroutes@gmail.com (provjeri i Spam) klikni link za aktivaciju od FormSubmit. Pošalji drugi test i provjeri da je stigao.

## Telegram
config.js > TELEGRAM_URL: "https://t.me/tvoj_username"

## Prave ponude
listings.js: zamijeni DEMO unose provjerenim podacima i postavi demo:false.

## Fotografije
Otvori photos.html da pregledaš sve fotografije. Učitavaju se s Pexelsa (besplatna licenca: https://www.pexels.com/license/).
Zamjena: u build.py i photos.js promijeni ID fotografije.
