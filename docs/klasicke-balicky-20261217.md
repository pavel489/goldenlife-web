# Klasické balíčky — 17. 12. 2026

## Rozsah předání
Čtyři české CMS fragmenty, dva balíčky, krátký a dlouhý popis. Samostatná draft větev `draft/klasicke-balicky-20261217` v `pavel489/goldenlife-web`. Původní Hormonal Duo se nemění. Main, Shoptet, viditelnost produktů, ceny ani nákupní proces nejsou předmětem změny.

### Fotka 4 — pracovní název Hormonal GLP-1 Duo
- Hormonal Balance noční GLP-1 drink Dark Cherry, native ID 635.
- Slim GLP-1 Activator s Berberinem, native ID 476.
- Nový pár v `web/Golden Life Hormonal GLP-1 Duo/`, krátký v `maly/`.
- Dárek není určen, proto není slíben v HTML. Žádné slevové texty nebo ceny.
- Skutečné dva samostatné packshoty, nikoli fotografie původního Hormonal Duo nebo Hormonal GLP-1 Tria. Rodné ID nového dua zůstává prázdné, CTA jen posouvá k obsahu.
- Funkční on-demand canonical detail pro oba komponenty; žádné nové společné dávkování.

### Fotka 6 — Detox GLP-1 Trio
- Slim GLP-1 Shake cappuccino (547), Slim GLP-1 Activator (476), Slim & Detox Power+ (174) a Slim GLP-1 Shaker (558).
- Sestava již existovala v aktuálním main: použita existující složka `web/Golden Life Detox GLP-1 Trio/`, nikoli duplicitní produkt. Krátký i dlouhý text nyní jasně uvádí šejkr jako součást. Všechny čtyři galerie a native ID znovu ověřeny.
- Cappuccino převzato z existujícího konkrétního návrhu; aktuální zpráva jinou příchuť neurčuje.
- Přesná veřejná URL balíčku vrací HTTP404. Náhradní hlavní obrázek je označená produktová kompozice, nikoli ověřená nově nahraná hlavní fotografie balíčku. Přebírání nativního obrázku zůstává zachované, jeho běh na skrytém produktu zde není potvrzen.

## Zdroje, model a náklady
- Lidská pravidla `/root/workspace/brand/RULES.md`, manuál Golden Life v2.1 a pracovní visual-identity.md. Manuál se do veřejného repa nepřenáší.
- Přesné existující moderní šablony Hormonal GLP-1 Trio a Detox GLP-1 Trio z výchozího commitu `3df5f76b7791aa06fb9cb3c97c7ab50f213639b1`, aktuální veřejné stránky komponentů a jejich vlastní galerie.
- Model gpt-6.1-sol; Python, Playwright/Chromium, Pillow; GitHub přes existující Composio účet, ověřená identita Goldie.
- Žádné AI generování fotografií, žádné placené obrazové/video generace ani hosting: 0 USD těchto nákladů. Modelový/connector provoz prostředí nevyčísluje.

## Kontroly
- Duo: 6 desktopových/mobilních konfigurací, skutečné obrázky/fonty, čtení obou canonical detailů, tabulky, otevření aktivních látek, klávesnice/Escape/návrat fokusu, cache a negativní test identity s retry. Parent test znovu spuštěn.
- Trio: 5 šířek (320,390,768,1024,1440), 4 produktové karty v obou přehledech, načtení všech reálných obrázků, bez přetékání nebo duplicitních ID, kotvy a FAQ včetně Enter.
- Offline vizuální náhled: 4 varianty, opakované přepínání při 390 a 1440 px, 10 kontrol bez přetékání, chyb JS a vnějších požadavků. Importované plné detaily jsou jen v tomto vizuálním náhledu vypnuté; v CMS fragmentech zůstávají.
- Vizuálně zkontrolovány skutečné desktopové a telefonní exporty obou balíčků. Nejde o uložení do Shoptetu, test editorových transformací, fyzického iPhonu nebo Safari.

## Obsahové výhrady, oddělené od hotové grafiky
- Nové duo má neutrální identifikační copy. Živé importované komponentové popisy a původní etikety si ponechávají vlastní tvrzení; zachování readeru není jejich právní schválení.
- Původní požadované benefitové texty u Detox Tria zůstaly zachované a nejsou tímto nově schválené: „Chutě pod kontrolou / Méně lákání mezi jídly“, „Delší pocit sytosti / Spokojenost po jídle na déle“, „Podpora metabolismu“. Produktové info.md schválené náhradní znění pro celou kombinaci neuvádějí. Neutrální navržené alternativy vedle nich: „3 produkty + šejkr“, „Shake cappuccino“, „Tobolky s berberinem“ — nejsou zdravotními tvrzeními.
- Žádná sleva, procentní nabídka, příslib dárku nebo cena v obou párech. Čísla dávky/balení nejsou cenou ani slevou.
