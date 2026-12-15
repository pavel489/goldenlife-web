# Detox GLP-1 trio — Golden Life · revize 4

Malá responzivní produktová stránka, připravená jako statický projekt pro Git. Čisté HTML/CSS, lokální písma a obrázky. Bez sestavování, měření, cookies, sběru dat a nákupního formuláře.

## Designový vzor

Přímo zadaná stránka: https://www.golden-life.cz/slim-glp-1-activator-s-berberinem/

Převzatý je **design jejího vlastního produktového popisu**, nikoli celý nativní obchod. Reference byla skutečně otevřena a zkontrolována na desktopu i mobilu. Z HTML a prohlížeče byly ověřeny styly:

- šířka obsahu 1100 px, bílý úvodní panel s paddingem 40 px a rádiusem 20 px;
- Metropolis, velký dvoubarevný nadpis Violet Deep `#62388E` + Charcoal `#2D3A46`;
- tři řádky s obrysovými ikonami a zelené tlačítko `#368224`;
- pravý produktový panel s přechodem `#F6F0FA → #E7D9F0` a rádiusem 16 px;
- navazující světlé panely, bílé kartičky a fialové titulky.

Fotografie tria zůstává obdélníková bez oblouku a dodatečného ořezu. Produktový panel má stejně jako reference mírně zaoblené rohy; samotná fotografie je bez masky. Barvy autentických obalů se nemění. Na výslovnou korekci byl změněn pouze horní seznam na tři piktogramy s efekty: Chutě pod kontrolou, Delší pocit sytosti a Podpora metabolismu. Jde o interní návrh tvrzení k ověření, označený přímo pod seznamem. Podrobnosti jsou v `SOURCES.json`.

Revize 4 přebírá jako návrh i tři účinkové texty z referenčního hero Activatoru. Nejde o ověřené nebo schválené účinky celého tria; podrobnosti a chybějící schválené alternativy jsou v `CLAIMS-REVIEW.md`. Cena, recenze a dávkování samostatného Activatoru se na trio nepřenášejí. Zelené tlačítko má vzhled reference, ale pravdivý text a vede jen na přehled tria, ne do košíku. Je to návrh, nikoli nasazený e-shop nebo změna kategorie.

## Spuštění

Otevři `index.html`, nebo v tomto adresáři spusť:

```sh
python3 -m http.server 8080
```

Pak otevři http://localhost:8080.

## Git a GitHub Pages

Archiv obsahuje zdrojovou složku `detox-trio/` a vedle ní `detox-trio.bundle` s lokální Git historií. Pro obnovení historie klonuj bundle do nového prázdného adresáře:

```sh
git clone detox-trio.bundle detox-trio-git
```

Cíl nahrání tohoto návrhu: `pavel489/goldenlife-web`, samostatná větev `draft/detox-glp1-trio-v4`, adresář `previews/detox-glp1-trio/`. Repozitář byl ověřen z dřívějšího přímého zadání téhož zadavatele v jeho vlastní konverzaci. Nahrání zdrojů není nasazením veřejné stránky ani úpravou živého e-shopu. Pro pozdější GitHub Pages lze využít větev `main` a kořen `/(root)`; `.nojekyll` a relativní cesty jsou připravené. Aktivace hostingu je samostatný krok. `noindex` NENÍ ochrana přístupu; pro neveřejnou přípravu zachovej privátní repo bez veřejného hostingu.

## Před spuštěním pro zákazníky

- Potvrdit finální obsah balíčku, přesné SKU a příchuť shake.
- Potvrdit, zda šejkr patří do nabídky. Momentálně to stránka neslibuje.
- Doplnit schválenou cenu, dostupnost a přesný nákupní odkaz.
- Doplnit ověřené složení, jednotlivé dávkování a specifická upozornění podle aktuálních etiket.
- Schválit finální názvy a všechny tři navržené účinkové texty i jejich podtexty podle přesného složení. Dokud to není hotové, jde výhradně o označený interní návrh.
- Pro produkční kampaň zvážit čistou schválenou fotografii celého tria místo momentky. Nové placené fotografie ani generace nebyly objednány.
- Teprve poté upravit označení náhledu a nastavení indexace.

## Zdroje, model a náklady

Tvoje fotografie `img_5353ff3dfb08.jpeg`, přímo zadaná veřejná produktová stránka a její autentické logo, manuál Golden Life v2.1, pracovní výtah vizuální identity a lidsky psaná pravidla. Metropolis pochází z upstream repozitáře Typehaus; licence je v `assets/Metropolis-LICENSE.md`. Interní manuál není součástí tohoto projektu. Ostatní obsah Golden Life není poskytnut pod open-source licencí.

Model: gpt-6.1-sol. Placené generování obrazu a hosting: 0 Kč; nic nebylo objednáno. Cena samotného modelového provozu není prostředím vyčíslena.

## Ověření

Skutečné Chromium testy na šířkách **1440, 1000, 768, 767, 390 a 320 px**: bez horizontálního přetečení, obrázky a fonty načtené, SVG symboly existují, vnitřní odkazy i FAQ fungují. Hlavní referenční styly a úplný poměr fotografie se kontrolují z vypočtených stylů v prohlížeči. `qa-report-v4.json` obsahuje skutečný výsledek; samostatně jsou přiložené screenshoty a `qa_v4.py`.

Pro opakování testu z kořene rozbaleného archivu použij Python 3 ve virtuálním prostředí, balíčky `playwright pillow`, nainstaluj Chromium přes `python -m playwright install chromium` a spusť `python qa_v4.py`.

Test není právní schválení, certifikace celé přístupnosti, test Safari ani reálné objednávky. Ukázky jsou skutečné lokální rendery, nikoli tvrzení o zveřejněném webu.
