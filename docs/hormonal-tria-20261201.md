# Hormonal GLP-1 Trio a Hormonal Sleep Trio — nové návrhy

## Rozsah
Připravené nové CZ dlouhé a krátké popisy ve vlastní pracovní větvi. Původní Hormonal Trio, Hormonal Duo, ostatní produkty, společné CSS a sdílený reader se nemění. Do Shoptetu se neukládalo. Nejde o nový tiskový obal ani nově fotografovaný kompletní set: hero přehled obsahuje pravé fotografie jednotlivých produktů, což je uvedeno i v popisu.

## Přesný obsah
- **Hormonal GLP-1 Trio:** Slim GLP-1 Activator s Berberinem (476), Hormonal Balance noční GLP-1 drink (635), Woman Hormonal balance (644).
- **Hormonal Sleep Trio:** Good Sleep & Night Burn (57), Hormonal Balance noční GLP-1 drink (635), Woman Hormonal balance (644).
- Žádná láhev, míchátko ani NAD+ nejsou součástí těchto nových návrhů.

## Soubory
- `web/Golden Life Hormonal GLP-1 Trio/hormonal-glp-1-trio-cz.html`
- `web/Golden Life Hormonal GLP-1 Trio/maly/hormonal-glp-1-trio-maly-cz.html`
- `web/Golden Life Hormonal Sleep Trio/hormonal-sleep-trio-cz.html`
- `web/Golden Life Hormonal Sleep Trio/maly/hormonal-sleep-trio-maly-cz.html`
- Vlastní assety jsou v `assets/hormonal-tria-20261201/`. HTML pinují jejich neměnnou revizi. Sdílené základní CSS a boxová komponentová extension jsou rovněž pinované na přesnou výchozí revizi, nikoli neověřenou verzi v CMS.

## Grafika a zdroje
`brand/RULES.md`, pracovní guide `brand/golden-life/visual-identity.md`, textová extrakce relevantní části původního `Golden-Life-original-manual.pdf`, současné Git šablony produktů a dárkového boxu Hormonal, veřejné produktové stránky a jejich nativní hlavní galerie. Manuál nebyl v této práci celý vizuálně auditován. GLP-1 používá manuálovou fialovou #62388E; Sleep teplý světlý/gold směr převzatý ze současného produktového tématu, nikoli nově deklarovaný oficiální swatch. Nové piktogramy nejsou kreslené: skutečné bezrámové tvary stávající rodiny se barví pomocí CSS masky.

Autentické packshoty byly ověřeny podle nativních ID 476,57,635,644. Odstraněné jsou pouze prázdné vnější okraje: skutečné RGB ve výřezech zůstává stejné, bez deformace, generativní změny etikety či přebarvení. Fotky mají původní světlé studiové pozadí. Krabice nočního drinku je skutečně box+sáček, nikoli dóza. Není tvrzena přesná vzájemná fyzická velikost jednotlivých produktů v přehledové sestavě.

Produkční typografie navazuje na existující framework/host Metropolis s Arial fallbackem. Offline náhled je výslovně označený Arial fallback; nejde o potvrzení plné typografické shody s původním manuálem.

## Podrobnosti produktů
Tlačítka v dlouhém popisu načítají aktuální kanonický obsah příslušného samostatného produktu, ověřují nativní ID, sanitizují HTML a izolují styly do Shadow DOM. Nákupní prvky ani zdrojové skripty se nepřebírají. Obsažené složení, dávkování a omezení nejsou udržovány jako další nezávislé kopie. Reader má cache jen po dobu jedné návštěvy. Vlastní reader je izolovaný fork; starý sdílený reader se nemění. Přidány byly jen konkrétně ověřené současné CSS závislosti a podpora fontů vložených v těchto zdrojích; chybový stav a retry zůstávají viditelné. Přímý odkaz na každý produkt je dostupný i bez JavaScriptu.

## Co je třeba doplnit před nasazením
- **Nativní ID obou nových balíčků nejsou známa.** Nebyla zaměněna za ID některé složky ani původního Hormonal Trio. `data-gl-native-product-id` je prázdné. Nákupní kotva je z tohoto důvodu skrytá; není přidaný vlastní zápis do košíku ani cenový/skladový placeholder. Po zjištění správného ID lze doplnit a otestovat pouze kotvu k jeho nativnímu formuláři.
- Ceny, sklad, EAN, objednávkové parametry a veřejné URL nových balíčků se nevymýšlely. Založení produktů v CMS není součástí úkolu.
- **Společné užívání není ověřeno**, zejména Good Sleep + večerní drink. Kombinace dvou večerních složek vyžaduje odborné posouzení; návrh nestanovuje společný dávkovací režim. Good Sleep zmiňuje konzultaci při lécích na tlak či sedativech. Drink obsahuje sóju. U Woman je rozpor mezi FAQ (nevhodnost v těhotenství/kojení) a oddílem Omezení (konzultace s lékařem); trio používá konzervativní omezení, původní detail se tím neopravuje.
- Neutrální nová autorská copy popisuje obsah, formu a balení; neslibuje úbytek hmotnosti, hormonální účinek ani zlepšení spánku. Produktové názvy zůstávají přesné.
- **Historický potisk a importované kanonické texty nejsou právně schválené tímto návrhem.** Např. PCOS na krabici drinku, rychlé hubnutí nebo noční spalování vyžadují samostatnou kontrolu. U použitých produktových info.md není pro tyto výroky doložena schválená alternativní formulace; nepředstírá se její existence. Neutrální alternativy v nových kartách: „Tobolky s berberinem a dalšími složkami“, „Tobolky s rostlinnými extrakty včetně meduňky, mučenky a kozlíku“, „Noční drink s višňovou příchutí, inositoly a kolagenovými peptidy“, „Kapsle s rostlinnými extrakty včetně shatavari, drmku a červeného jetele“.

## Skutečné ověření
- Chromium/Playwright: 16 kombinací dvou produktů × dlouhý/krátký × 320/390/768/1280 px. Názvy, 3 správné složky, hlavní fotografie, overflow, duplicity ID a absence nákupních akcí ověřeny. Celkem 12 otevření plných kanonických detailů na telefonu a desktopu, zavírání a návrat fokusu, FAQ a kotvy.
- Zdrojové detaily v testu jsou aktuálně stažené veřejné snapshoty, nikoli uložené nové produkty v Shoptetu. Host stránka je izolovaná fixture na shop originu, ne kompletní produkční storefront ani fyzický telefon/Safari.
- Přesné veřejné URL všech šesti nových assetů vracejí HTTP200, správný MIME pro CSS/JS/PNG a shodné bajty. Finální HTML se testovala s konkrétním připnutím.
- Samostatný offline náhled: 10 opakovaných přepnutí variant na telefonu/desktopu, otevírání uložených podrobností, bez JS chyby a bez externích požadavků. Náhled obsahuje zmenšené WebP deriváty fotografií; produkční Git používá skutečné PNG výřezy. Externí navigace/nákup jsou v náhledu vypnuté. Náhled není totéž co produkční reader.
- První offline pokus odhalil smyčku výšky iframe; opraveno měřením skutečné výšky body. Další kontrola odhalila nerozbalenou URL v entity-encoded inline stylu; opravena. Uváděné výsledky patří následně úspěšně opakovanému testu, ne těmto neúspěšným pokusům.

## Provedení a náklady
GPT-6.1-Sol, Python, Pillow, BeautifulSoup, Chromium/Playwright a existující Composio GitHub spojení pod ověřenou bot identitou Goldie. Žádné obrazové/video generování ani placený generovací request nebyly použity; generovací útrata 0. Cena modelového/connectorového provozu není k dispozici. Podrobné strojové výsledky jsou v `docs/hormonal-tria-20261201-qa.json`.
