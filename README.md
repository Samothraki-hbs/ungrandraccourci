# Un Grand Raccourci — Site officiel du film

Bienvenue sur le site officiel du film **Un Grand Raccourci**, réalisé par **Armand Foëx et Clément Devilliers** et produit par **Andromaque Films**.

Ce document explique le fonctionnement général du site afin que toute personne de l'équipe de production, distribution ou communication puisse comprendre son organisation, même sans connaissances en développement.

---

# 1. Présentation du site

Le site présente :

* l'univers du film
* son histoire et sa création
* les coulisses du tournage
* les informations artistiques et techniques
* les avant-premières
* les liens vers les réseaux sociaux
* les informations destinées au public et à la presse
* la revue de presse et les retombées médias

Le site est conçu pour être :

* rapide
* optimisé pour le référencement Google (SEO)
* adapté aux mobiles
* facilement maintenable pendant la campagne de sortie du film

---

# 2. Organisation générale

Le site est construit avec **Next.js**, une technologie web moderne permettant d'avoir un site rapide et optimisé pour les moteurs de recherche.

L'organisation principale est :

```
app/
│
├── page.tsx
│   → Page d'accueil du site
│
├── histoire/
│   → Page "Notre histoire"
│
├── film/
│   → Présentation complète du film
│
├── coulisses/
│   → Coulisses et aventure de production
│
├── presse/
│   → Revue de presse, interviews et articles médias
│
├── billets/
│   → Liste des avant-premières
│
├── contact/
│   → Page communauté et réseaux sociaux
│
├── components/
│   → Éléments réutilisés du site
│
├── fonts/
│   → Polices utilisées par le site
│
└── public/
    → Toutes les images, logos et fichiers médias
```

---

# 3. Modifier les images du site

Toutes les images utilisées sont stockées dans :

```
public/
```

Exemples :

```
public/
│
├── affiche.jpg
├── banniere.jpg
├── coulisse5.JPG
├── fondpresse.jpg
├── opengraph-image.jpg
│
└── icons/
    ├── icon4.png
    ├── andromaque.png
    └── logos partenaires
```

Pour remplacer une image :

1. garder le même nom de fichier
2. remplacer l'ancien fichier dans `public`
3. republier le site

Exemple :

Pour changer l'affiche du film :

```
public/affiche.jpg
```

Il suffit de remplacer cette image par la nouvelle version.

---

# 4. Modifier les textes des pages

Les textes principaux sont directement écrits dans les pages correspondantes.

Exemples :

## Page d'accueil

```
app/page.tsx
```

Contient :

* présentation du film
* bande-annonce
* actualités principales

---

## Notre histoire

```
app/histoire/page.tsx
```

Contient :

* histoire du projet
* création du film
* parcours des réalisateurs

---

## Le film

```
app/film/page.tsx
```

Contient :

* synopsis
* affiche
* casting
* générique complet
* informations techniques

---

## Les coulisses

```
app/coulisses/
```

Contient :

* images de tournage
* récit de production
* aventure humaine autour du film

---

# 5. Dossier de presse

La page presse permet de centraliser toutes les retombées médiatiques autour du film.

Elle se trouve ici :

```
app/presse/
```

Cette page peut contenir :

* articles de presse écrite
* interviews radio
* émissions de télévision
* podcasts
* vidéos YouTube
* critiques cinéma
* publications internet

---

## Ajouter un nouvel article presse

Les articles sont regroupés dans :

```
app/presse/data.ts
```

Chaque article contient :

* le nom du média
* le type de contenu
* le titre
* la date
* une citation ou un extrait
* le lien vers l'article original

Exemple :

```ts
{
 media: "France Bleu",
 type: "Interview radio",
 title: "À 22 ans, Armand Foëx présente son premier long métrage",
 date: "2026",
 quote: "Une aventure cinématographique réalisée entre amis.",
 url: "https://..."
}
```

Pour ajouter une nouvelle retombée presse :

1. ouvrir `app/presse/data.ts`
2. copier un article existant
3. remplacer les informations
4. enregistrer

La page se met automatiquement à jour.

---

# 6. Gestion du référencement Google (SEO)

Chaque grande page possède ses informations SEO :

* titre Google
* description
* image de partage
* données structurées pour Google

Ces informations se trouvent dans :

```
app/[nom-de-la-page]/page.tsx
```

Exemple :

```
app/presse/page.tsx
```

contient le référencement de la revue de presse.

Le SEO permet notamment d'améliorer l'apparition du site sur :

* Google
* Google Actualités
* les partages réseaux sociaux

---

# 7. Images utilisées pour les réseaux sociaux

Les images de partage sont :

```
public/opengraph-image.jpg
```

Cette image apparaît lorsqu'un lien du site est partagé sur :

* Facebook
* Instagram
* WhatsApp
* LinkedIn
* Twitter/X

Format recommandé :

```
1200 x 630 pixels
```

---

# 8. Gestion des avant-premières

La page :

```
app/billets/
```

permet d'afficher les séances.

Les informations viennent d'une base de données.

Pour ajouter une séance :

* ajouter la ville
* ajouter le cinéma
* ajouter la date
* ajouter l'heure
* ajouter le lien de réservation

La page se met ensuite automatiquement à jour.

---

# 9. Réseaux sociaux et communauté

Page :

```
app/contact/
```

Elle contient :

* Instagram des réalisateurs
* Instagram de la production
* communauté WhatsApp
* liens permettant au public de rejoindre l'aventure

---

# 10. Déploiement du site

Le site est prévu pour être publié avec :

* Vercel
* ou un hébergement compatible Next.js

Après modification :

1. enregistrer les fichiers
2. envoyer les changements
3. le site est mis à jour automatiquement

## Clés à renseigner sur l'hébergeur

Trois variables d'environnement doivent exister côté hébergeur (Vercel) :

| Variable | Rôle |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Adresse de la base de données |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clé de LECTURE, publique (elle part dans le navigateur) |
| `SUPABASE_SERVICE_ROLE_KEY` | Clé d'ÉCRITURE, **strictement secrète** |

La dernière sert à enregistrer les paris de la page `/pari`. Sans elle, la page
s'affiche mais aucun pari ne peut être déposé. Elle ne doit JAMAIS être
préfixée par `NEXT_PUBLIC_` : ce préfixe la publierait dans le navigateur, et
n'importe qui pourrait alors écrire dans la base.

---

# 11. Recommandations pendant la campagne de sortie

Les éléments à mettre à jour régulièrement :

## Avant-premières

Dossier :

```
app/billets
```

Ajouter :

* nouvelles dates
* nouveaux cinémas
* nouveaux liens de réservation

---

## Presse

Dossier :

```
app/presse
```

Ajouter :

* nouveaux articles
* interviews radio
* passages médias
* critiques
* vidéos

---

## Coulisses

Dossier :

```
app/coulisses
```

Ajouter :

* nouvelles photos
* anecdotes de tournage
* contenus exclusifs

---

# 12. Pour les personnes non techniques

| Besoin                       | Fichier                      |
| ---------------------------- | ---------------------------- |
| Changer une image            | `public/`                    |
| Modifier un texte            | page concernée dans `app/`   |
| Ajouter un article presse    | `app/presse/data.ts`         |
| Ajouter une séance           | base de données des séances  |
| Modifier les réseaux sociaux | `app/contact`                |
| Modifier l'image de partage  | `public/opengraph-image.jpg` |

---

# Contact technique

Pour les modifications importantes :

* nouveau design
* nouvelles fonctionnalités
* changement d'organisation du site
* ajout d'une nouvelle rubrique

il est recommandé de passer par la personne ayant développé le site.


