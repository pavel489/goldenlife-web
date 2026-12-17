# Golden Life Hormonal GLP-1 Duo — CZ CMS fragmenty

**Hotový návrh pro samostatnou Git větev; nejde o nasazení do e-shopu ani schválení zdravotních tvrzení.**

## Soubory
- `hormonal-glp-1-duo-cz.html` — dlouhý popis včetně canonical detail readeru.
- `maly/hormonal-glp-1-duo-maly-cz.html` — krátký popis.

Vzor: současné `web/Golden Life Hormonal GLP-1 Trio/…` z výchozího commitu `3df5f76b7791aa06fb9cb3c97c7ab50f213639b1`, nikoli starší Hormonal Duo. Původní tři připnuté CSS importy jsou zachované. Třídy `gl-trio`, `gl-trio-short` a `data-gl-trio` jsou technické háčky původního moderního designu, nikoli označení obsahu jako tria. Nové lokální styly se omezují na `data-gl-bundle="hormonal-glp1-duo"`; sdílené CSS ani jiné balíčky se nemění. Metropolis má ověřené skutečné OTF soubory a české znaky, Wine zůstává `#761232`, piktogramy jsou bez rámů.

## Obsah a fotografie
Pouze dvě samostatná plná balení:
- Hormonal Balance noční GLP-1 drink, **Dark Cherry**, 270 g / 30 sáčků po 9 g. Veřejný native product ID **635**: https://www.golden-life.cz/hormonal-balance-nocni-glp-1-drink/
- Slim GLP-1 Activator s Berberinem, 47,4 g / 60 tobolek. Veřejný native product ID **476**: https://www.golden-life.cz/slim-glp-1-activator-s-berberinem/

ID byla ověřena v `#product-detail-form input[name="productId"]`, nikoli odvozena jen z názvů souborů. Oba skutečné packshoty byly staženy a otevřeny před použitím z vlastní galerie každého produktu. Fotografie jsou beze změny původních pixelů a mají samostatné popisky. Hlavní společné foto tohoto dua není ověřeno, proto se nepoužívá fotografie tria ani smyšlený společný obal. Velikosti jednotlivých fotografií nejsou ve vzájemném měřítku.

Woman Hormonal balance (samostatný produkt ID 644) a jeho vazby byly odstraněny. Název `Peptides GLP-1 Woman Balance` v canonical detailu patří drinku ID 635, ne odstraněné lahvičce; nesmí se z drinku automaticky mazat.

## Bezpečné CTA a chybějící rodné ID
`data-gl-native-product-id=""` je úmyslně prázdné v obou fragmentech. Neexistuje převzaté ID ani GUID tria. Obě velká CTA pouze odkazují na `#gl-duo-obsah`. Není zde přidání do košíku ani vazba na nákupní formulář. Čtení detailů používá jen ID obou samostatných produktů, nikoli bundle ID.

## Reader a použití
Dlouhý fragment zachovává původní on-demand reader: kontrolu native ID, DOMPurify, allowlist zdrojů a CSS, izolovaný Shadow DOM, tabulky, otevření/zavření, návrat fokusu, Escape, cache a opakování při chybě. Odstraněna jsou již nepotřebná standalone Woman CSS povolení a jeho banner. Dále je opravena skutečně nalezená přístupnost původních CSS `:target` oken: uvnitř Shadow DOM nefungují původní hash cíle. Jejich kompletní canonical text se proto převede do nativních `<details>` a původní odkazy je otevřou a posunou do záběru; nevkládá se nový produktový text. Bezpečnostní, identifikační, fetch a cache logika se nemění. Neoprávněné skripty, formuláře a nákupní UI zdrojů se nepřenášejí. Odkaz na samostatnou veřejnou stránku zůstává jako dostupná alternativa.

Fragmenty patří do krátkého/dlouhého popisu samostatného budoucího produktu, nejsou kompletní HTML stránky. Dlouhý fragment se vkládá jednou na stránku. Pro živé načítání potřebuje origin `https://www.golden-life.cz` nebo `https://golden-life.cz`, povolené připnuté CDN styly/fonty/obrázky a zachování skriptu editorem. Otevření souboru přes `file://` není validní test same-origin načítání. Lokální QA používá pouze v prohlížeči routovaný preview dokument pod veřejným originem; na server se nic nezapisuje.

## Copy a claims omezení
Nové prodejní copy je věcné: višňová chuť Dark Cherry, sáčky k rozmíchání ve vodě, tobolky s berberinem a obsah balení. Ponechává smysl původního drinkového textu; původní efektové věty a univerzální dávkovací FAQ byly nahrazeny z konkrétního důvodu: nejde o právně ověřené zdravotní claimy ani o ověřený společný režim dua. Nevytváří se nová společná dávka nebo příslib vhodnosti kombinace pro každého.

**Důležité:** živý canonical popis a původní etikety samostatných produktů stále obsahují původní efektové formulace a grafiky (např. chuť k jídlu, glykemie, hubnutí, hormonální rovnováha, spánek a PCOS kontext u drinku). Funkční zachování tohoto detailu není schválením těchto tvrzení. Do nového bundle copy se nepřebírají; před případnou publikací musí odpovědná osoba posoudit i canonical zdroje, etikety, konkrétní tvrzení a aktuální pokyny. Zdroj drinku má vlastní věková omezení; balíček zde nezískává nové doporučení pro děti. Kombinovanou vhodnost při medikaci nebo s dalšími doplňky musí individuálně posoudit lékař/lékárník.

Dárek nebyl určen, proto je vynechaný. Není uvedena cena, sleva ani akční nabídka. Žádné placené generování nebo nákup služby.

## Ověřené QA
Automatizovaný Chromium test na reálných veřejných GET odpovědích:
- dlouhý fragment 1440 / 390 / 320 px a krátký 600 / 390 / 320 px bez vodorovného přetékání;
- načtené packshoty, skutečné fonty a kanonická Wine;
- oba canonical detaily otevřené kliknutím, ID 476: 1 tabulka, ID 635: 2 tabulky, všechny v posuvných obalech;
- žádné přenesené skripty ani formuláře, zachovaný obsah, zavření a Escape s návratem fokusu, cache bez nového fetch;
- negativní lokální test chybného native ID zablokoval obsah; opakování po návratu ke skutečnému veřejnému zdroji uspělo;
- CTA zůstává obsahovým scrollem i při přítomnosti cizího testovacího nákupního formuláře.

Kontrolovány skutečné desktopové a mobilní screenshoty. Toto není test nasazení do editoru, fyzického iPhonu/Safari ani kompletní audit přístupnosti. Před publikací samostatně ověřit schválení obsahu, skutečné složení dua, product ID, zpracování skriptu v CMS, CSS v cílové Shoptet šabloně, klávesnici, mobil a aktuálnost zdrojů. Nákupní CTA se bez samostatného zadání a ověřeného rodného ID nezapíná.

## Lokální důkazy a reprodukce
Mimo repo: `/root/workspace/jobs/balicky-20261217/duo/`
- `manifest.json` — cesty, přesné source URL/ID, kontrolní součty, rozhodnutí a caveats.
- `READ-ME.md` — lokální provozní instrukce.
- `sources/` — skutečné veřejné snímky stránek, vlastní galerie a packshoty; původní shop ceny v celém HTML nejsou použity v návrhu.
- `qa/results.json`, `qa/*.png`, `qa/preview-*.html` — výsledky a vizuální důkazy.
- `build_duo.py`, `qa_duo.py` — reprodukovatelná lokální tvorba a QA.
