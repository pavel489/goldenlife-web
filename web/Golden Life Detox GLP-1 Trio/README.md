# Detox GLP-1 trio — krátký a dlouhý popis

- Dlouhý popis: [Golden-Life-Detox-GLP-1-Trio-cz.html](Golden-Life-Detox-GLP-1-Trio-cz.html)
- Krátký popis: [maly/Golden-Life-Detox-GLP-1-Trio-maly-cz.html](maly/Golden-Life-Detox-GLP-1-Trio-maly-cz.html)

Jde o dva samostatné HTML fragmenty podle struktury ostatních produktů ve web/: dlouhý soubor v produktové složce, krátký v maly/. Nejsou to přejmenované kopie jedné celé stránky. Dlouhý obsahuje hero, piktogramy, přehled balíčku, jednotlivé produkty, FAQ a užívání; krátký obsahuje stručný úvod, tři piktogramy a přehled tří balení.

CSS je vložené přímo do fragmentů, omezené na jejich vlastní datové obaly. Neobsahují html/head/body, globální CSS pro celý obchod, košík ani sledovací skripty. Vlastní font-family nezasahuje do hostitelského webu; dlouhý popis má prefixované ID a kotvy. Žádné vypůjčené číselné ID jiného produktu. Ikony a fonty mají absolutní adresy připnuté na už existující commit 9a49f9a15aa7ae4f732533fa9f680177db15a30e. Obrázky jednotlivých produktů nyní používají ověřené hlavní fotografie z jejich vlastních galerií, včetně shake cappuccino odpovídajícího dodané fotce. Fungují tak i po vložení fragmentu do jiné stránky. Preview není součástí tohoto cílového adresáře.

Stávající tři efekty jsou pracovním návrhem k ověření pro finální složení tria. Tato připomínka patří do předávacího podkladu, nikoli do zákaznického HTML nebo jeho náhledů. Podrobný rozpis je v [kontrole tvrzení](../../previews/detox-glp1-trio/CLAIMS-REVIEW.md). Nejde o schválení zdravotních tvrzení; schválené znění pro přesný nový balíček v podkladech chybí. Nejsou domyšlené dávky, příchuť, cena ani zahrnutí šejkru. Vzhled vychází ze zadaného produktu Slim GLP-1 Activator s Berberinem a manuálu Golden Life v2.1; obaly jsou z dodané skutečné fotografie. Přidání do Gitu není zásah do živého e-shopu.

Model: gpt-6.1-sol. Bez placeného generování a hostingu. Cena modelového provozu není prostředím vyčíslena.

## Aktualizace produktových fotografií

- activator: https://www.golden-life.cz/slim-glp-1-activator-s-berberinem/
- booster: https://www.golden-life.cz/slim-detox-power-plus-booster/
- shake-cappuccino: https://www.golden-life.cz/svacinka-slim-glp-1-shake-s-prichuti-cappuccino/

V obou popisech byly změněny pouze tři příslušné zdrojové adresy obrázků; ostatní HTML, piktogramy, texty a styly byly zachovány. Balíček má v katalogu skrytou viditelnost a jeho veřejná URL vrací 404, proto jeho novou nahranou hlavní fotografii nebylo možné získat veřejnou cestou. Původní společná fotografie zůstává beze změny do dodání přímé adresy obrázku. Žádné zveřejnění produktu ani zásah do živého e-shopu nebyl proveden.


## Oprava podle tří screenshotů
- Dlouhý hero i sekce „zblízka“ již neobsahují původní telefonní momentku. Na přesně ověřené stránce `/detox-glp-1-trio/` přebírají první nativní obrázek z `#main-slider`, mimo samotný popis. Ověřují canonical, nativní H1, číselné productId a odpovídající ID souboru. Jiný produkt ani vlastní vnořené obrázky nesmějí být zdrojem. Žádné čtení cen, žádné změny nákupního formuláře, žádná síťová API volání.
- Veřejná stránka balíčku při opravě stále vrací 404. Skutečná aktuální hlavní fotka balíčku a její produkční propojení proto NEJSOU ověřené. Přebírání obrázku je testované na označené testovací hostitelské stránce s reálnými fotografiemi; není to důkaz spuštění na skrytém produktu. Pokud vložení přes editor odstraní script nebo chybí nativní galerie, přebírání nepoběží.
- Samostatný náhled bez nativní galerie používá pouze náhradní kompozici čtyř autentických hlavních packshotů. Není vydávána za uživatelem nahraný hlavní obrázek balíčku.
- „Zblízka“ má tři požadované výhody s piktogramy místo opakovaných ikon lahviček. Výhody „Chutě pod kontrolou“, „Delší pocit sytosti“ a „Podpora metabolismu“ zůstávají pracovními zdravotními tvrzeními k ověření, nikoli nově schválenými tvrzeními pro celé trio. Z dostupného souboru pro celý tento balíček není doloženo schválené náhradní znění; nelze je vymyslet ani tvrzení schválit změnou designu.
- Přehledy mají čtyři skutečné produktové obrázky včetně šejkru; dlouhý přehled má čtyři karty vedle sebe na počítači, dvě na řádek na telefonu. Krátký přehled má čtyři vedle sebe. Odstraněny popisné věty o barvě obalu a potlačeny zděděné pomlčky/odrážky. Žádný nový slib dárku nebo ceny.
- Použit model gpt-6.1-sol pro HTML/CSS/JavaScript a testy; obrázky nejsou AI generované. Náklady na obrazovou generaci: 0 USD. Zdroj šejkru: první nativní obrázek samostatného produktu, ověřené productId 558.
- Jde o předání zdrojů do GitHub main, nikoli změnu živého e-shopu.


## Zadání 17. 12. 2026 — klasický balíček (fotka 6)
- Přesná sestava již byla v repozitáři, proto nevzniká duplicitní produktová složka. Krátký i dlouhý popis nyní výslovně jmenují zahrnutý šejkr. Žádné slevové sdělení, cena nebo slib dárku nebyly přidány.
- Zachována příchuť cappuccino z předchozího zadání a současné sestavy. Nová zpráva příchuť neurčuje; ostatní varianty nejsou tímto potvrzené.
- Dřívější poznámka o neověřeném zahrnutí šejkru je překonána aktuálním výslovným seznamem zadavatele; 3 produkty + příslušenství jsou nyní i v prodejním textu.
- Beze změny původní vzhled, piktogramy a pracovní benefitové věty. Výhrady k nim zůstávají platné: „Chutě pod kontrolou / Méně lákání mezi jídly“, „Delší pocit sytosti / Spokojenost po jídle na déle“ a „Podpora metabolismu“ nejsou tímto schválené pro celou kombinaci. Produktové info.md schválenou náhradní formulaci pro přesnou sestavu neobsahují; bezpečná identifikační alternativa: „3 produkty + šejkr“, „Shake cappuccino“, „Tobolky s berberinem“.
- Aktuální kontrola veřejných zdrojů a mobil/desktop QA jsou v předávacím balíčku. Žádné uložení do Shoptetu, publikace produktu nebo úprava cen.
