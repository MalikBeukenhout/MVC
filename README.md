MVC

Dit is een eenvoudig MVC-webapplicatieproject voor het beheren van een robot-vechtcompetitie.
Het project gebruikt Node.js, Express, Sequelize met SQLite en EJS voor de views.

Functies

Robotbeheer

CRUD: toevoegen, bewerken, verwijderen van robots

Eigenschappen: naam, eigenaar, wapen, voortbeweging

Wedstrijdbeheer

CRUD: wedstrijden aanmaken met meerdere robots

Scores invoeren

Knock-out optie (1 punt voor robot die overblijft)

Statistieken

Overzicht van wins en loses per robot

Interface

MVC-structuur

Nette styling en navbar voor navigatie

Projectstructuur
brawlbots/
│
├── models/
│   └── index.js           # Sequelize modellen: Robot, Wedstrijd, WedstrijdRobot
│
├── routes/
│   ├── robots.js          # Robot routes
│   ├── wedstrijden.js     # Wedstrijd routes
│   └── statistiek.js      # Statistiek routes
│
├── views/
│   ├── robots/            # Robot EJS views
│   ├── wedstrijden/       # Wedstrijd EJS views
│   └── statistiek/        # Statistiek view
│
├── public/
│   ├── css/               # CSS bestanden
│   └── js/                # JavaScript bestanden (optioneel)
│
├── app.js                 # Hoofd Express applicatie
├── package.json
└── README.md

Installatie

Node.js installeren (v18+ aanbevolen)

Project clonen of bestanden downloaden

Dependencies installeren:

npm install


Server starten:

npm start


Open de applicatie in de browser:

http://localhost:3000

Database

SQLite database brawlbots.db wordt automatisch aangemaakt in de projectmap.

Modellen:

Robot: naam, eigenaar, wapen, voortbeweging

Wedstrijd: datum/tijd

WedstrijdRobot: koppelt robots aan wedstrijden + score + knock-out

Testen

Unit tests zijn beschikbaar via Jest.

Installeer Jest (als devDependency):

npm install --save-dev jest


Run de tests:

npm test


Voorbeeldtest: aanmaken van een robot en controle van velden.

Gebruik

Navigeer via de navbar: Robots, Wedstrijden, Statistiek

Voeg robots toe voordat je een wedstrijd aanmaakt

Selecteer meerdere robots bij een wedstrijd

Vul scores in na afloop van de wedstrijd

Bekijk de statistieken per robot

Styling

CSS in public/css/style.css voor nette layout en navbar

Container layout voor overzichtelijke weergave

Buttons en links met hover-effecten

Toekomstige uitbreidingen

Mobiele responsiviteit verbeteren

Uitbreiden van statistieken (bijv. gemiddelde score)

Login/authenticatie voor beheerders

Export van wedstrijden/statistieken naar CSV of PDF