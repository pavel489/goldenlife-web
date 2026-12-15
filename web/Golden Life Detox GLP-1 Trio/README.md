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
