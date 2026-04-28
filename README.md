# Box 3 Belastingcalculator 2025

Een eenvoudige, volledig client-side webapplicatie voor het berekenen van box 3 belasting op basis van de **werkelijk rendement methode**, zoals van toepassing voor belastingjaar 2025.

🔗 **Live:** [cypres11.github.io/box3-calculator](https://cypres11.github.io/box3-calculator/)

-----

## Functionaliteit

- Invoer van vermogen en rendement voor drie categorieën:
  - Aandelen & ETF’s (koerswinst, dividend, transactiekosten)
  - Spaargeld (waardeverandering, rente, bankkosten)
  - Overig vermogen (crypto, obligaties, vorderingen)
- Ondersteuning voor fiscaal partner (heffingsvrij bedrag verdubbelt naar € 114.000)
- Realtime berekening van werkelijk rendement, rendement %, belastbaar vermogen en verschuldigde belasting
- Export naar PDF (A4, inclusief alle ingevoerde waarden en berekening)

## Berekeningslogica

De calculator gebruikt de **werkelijk rendement methode**:

1. Rendement per categorie = (eindwaarde − beginwaarde) + inkomsten − kosten
1. Belastbaar vermogen = max(0, totaal vermogen op 1 januari − heffingsvrij bedrag)
1. Belasting = werkelijk rendement × (belastbaar vermogen / totaal vermogen) × 36%

Bij een negatief rendement is geen belasting verschuldigd.

## Technische details

|Kenmerk         |Waarde                                                                           |
|----------------|---------------------------------------------------------------------------------|
|Type            |Zelfstandige HTML-file (geen framework, geen build-stap)                         |
|Afhankelijkheden|[jsPDF 2.5.1](https://github.com/parallax/jsPDF) via CDN (alleen voor PDF-export)|
|Opslag          |Geen — alle berekeningen vinden lokaal in de browser plaats                      |
|Compatibiliteit |Safari (iPad/iPhone/Mac), Chrome, Firefox                                        |
|Hosting         |GitHub Pages                                                                     |

## Gebruik

Open de [live URL](https://cypres11.github.io/box3-calculator/) in een browser. De calculator werkt direct — geen installatie nodig. Vul de velden in en de berekening wordt automatisch bijgewerkt. Gebruik de knop **Exporteer als PDF** voor een overzicht om te bewaren of te delen.

## Disclaimer

Deze calculator is bedoeld als rekenhulpmiddel en vervangt geen professioneel fiscaal advies. Controleer de uitkomst altijd met de Belastingdienst of uw eigen fiscalist. Aan de berekeningen kunnen geen rechten worden ontleend.

-----

*Belastingjaar 2025 · Werkelijk rendement methode · Tarief 36%*
