# Images des projets

Chaque carte de la section **Projets** affiche une image. Tant que l'image n'existe pas, la carte affiche un fond dégradé bleu avec la première lettre du titre.

## Règles communes

- **Dossier** : `public/projects/`
- **Nom du fichier** : exactement celui indiqué pour chaque projet (minuscules, tirets).
- **Format** : PNG ou JPG, en **1600 × 1000 px** (ratio 16:10). L'image est recadrée en 16:10 dans la carte.
- **Poids** : moins de 300 Ko. Compresse avec [squoosh.app](https://squoosh.app) si besoin.
- **Si tu changes l'extension** (`.jpg` au lieu de `.png`), modifie aussi le champ `image` du projet dans `src/data/projects.js`.

## Deux façons de faire une image

1. **Capture réelle (recommandé)** : lance le projet, fais une capture de l'écran le plus parlant, puis place-la sur un fond de la palette (Canva ou Figma, cadre 1600 × 1000).
2. **Image générée par IA** : copie le prompt du projet dans un générateur d'images (Midjourney, DALL·E, Ideogram, etc.). Les prompts sont en anglais, car ces outils comprennent mieux l'anglais.

Style commun à tous les prompts, déjà inclus : fond bleu marine `#002369`, accents bleu `#007EFF` et vert `#96D228`, style plat et moderne, sans texte.

---

## 1. Consignation électrique LOTO

- **Fichier** : `public/projects/consignation-loto.png`
- **Capture conseillée** : l'écran du scan NFC sur téléphone, à côté d'un PDF de consignation généré.
- **Prompt IA** :

```
Modern smartphone mockup showing an industrial safety app scanning an NFC tag on an electrical cabinet, padlock and lockout tag icons, factory background softly blurred, flat illustration, navy blue #002369 background, bright blue #007EFF and lime green #96D228 accents, clean tech style, no text, 16:10
```

## 2. Smart Glove – Langue des signes

- **Fichier** : `public/projects/smart-glove.png`
- **Capture conseillée** : photo du gant avec l'ESP32, plus l'écran web qui affiche le geste reconnu.
- **Prompt IA** :

```
Smart glove with flex sensors and an ESP32 microcontroller on the back of a hand making a sign language gesture, glowing data lines flowing to a laptop dashboard, flat tech illustration, navy blue #002369 background, bright blue #007EFF and lime green #96D228 accents, no text, 16:10
```

## 3. Agent de tri documentaire (OCR)

- **Fichier** : `public/projects/ocr-tri-documents.png`
- **Capture conseillée** : l'interface Streamlit de validation, avec un document et ses champs extraits.
- **Prompt IA** :

```
Stack of scattered paper documents (invoices, receipts, PDFs) being scanned by a magnifying lens and sorted automatically into neat labeled folders, AI document processing concept, flat isometric illustration, navy blue #002369 background, bright blue #007EFF and lime green #96D228 accents, no text, 16:10
```

## 4. Agent de trading Ethereum (RL)

- **Fichier** : `public/projects/trading-rl.png`
- **Capture conseillée** : un graphique de backtesting avec les points d'achat et de vente.
- **Prompt IA** :

```
Ethereum price candlestick chart with buy and sell markers, a small abstract neural network brain making trading decisions, reinforcement learning concept, flat fintech illustration, navy blue #002369 background, bright blue #007EFF and lime green #96D228 accents, no text, 16:10
```

## 5. CV Analyzer IA

- **Fichier** : `public/projects/cv-analyzer.png`
- **Capture conseillée** : l'écran de résultat de l'analyse d'un CV, avec la fenêtre du chatbot ouverte.
- **Prompt IA** :

```
Resume document being analyzed by AI with highlighted skills and a score gauge, chatbot speech bubble beside it, recruitment technology concept, flat illustration, navy blue #002369 background, bright blue #007EFF and lime green #96D228 accents, no text, 16:10
```

## 6. Gestion hospitalière

- **Fichier** : `public/projects/hospital-management.png`
- **Capture conseillée** : le tableau de bord, avec la liste des patients ou le calendrier des rendez-vous.
- **Prompt IA** :

```
Hospital management web dashboard on a laptop screen showing patient list, appointment calendar and billing cards, medical cross and stethoscope icons, flat UI illustration, navy blue #002369 background, bright blue #007EFF and lime green #96D228 accents, no text, 16:10
```

## 7. Revente de tickets CAN 2025

- **Fichier** : `public/projects/tickets-can2025.png`
- **Capture conseillée** : la page qui liste les matchs et les billets en vente.
- **Prompt IA** :

```
Football match tickets floating above a stadium at night, smartphone showing a ticket marketplace, African football tournament atmosphere, flat illustration, navy blue #002369 background, bright blue #007EFF and lime green #96D228 accents, no text, no logos, 16:10
```

> Pas de logo officiel CAN ou CAF dans l'image : ce sont des marques déposées.

## 8. CHU El Jadida – Java EE

- **Fichier** : `public/projects/chu-jee.png`
- **Capture conseillée** : un diagramme UML des design patterns ou un écran de l'application.
- **Prompt IA** :

```
University hospital building with connected blocks representing software architecture, UML class diagram boxes and arrows overlaid, Java enterprise application concept, flat isometric illustration, navy blue #002369 background, bright blue #007EFF and lime green #96D228 accents, no text, 16:10
```

## 9. Convertisseur PDF

- **Fichier** : `public/projects/pdf-convertisseur.png`
- **Capture conseillée** : l'écran de dépôt du fichier, avec le choix du format (Word, PowerPoint, TXT).
- **Prompt IA** :

```
PDF file icon transforming into Word, PowerPoint and text file icons with arrows, browser window frame, file conversion concept, flat illustration, navy blue #002369 background, bright blue #007EFF and lime green #96D228 accents, no text, 16:10
```

---

## Ajouter un nouveau projet

1. Ajoute un bloc dans `src/data/projects.js` (copie un projet existant).
2. Choisis `category` parmi `ia`, `web` ou `iot`.
3. Dépose l'image dans `public/projects/` avec le nom donné dans le champ `image`.
