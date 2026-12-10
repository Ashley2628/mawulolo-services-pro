# Mawulolo Services Pro — site web

Site vitrine (HTML / CSS / JavaScript, sans framework) de Mawulolo Services Pro :
gestion d'événements, location de matériel, décoration, hôtesses et traiteur,
cartes et souvenirs personnalisés.

## Fichiers

- `index.html` : contenu du site
- `style.css` : mise en forme (couleurs du logo en haut du fichier)
- `script.js` : menu mobile, animations, formulaire de devis vers WhatsApp
- `images/` : logo officiel (fond transparent), photos des réalisations et des souvenirs, aperçus des vidéos
- `videos/` : 3 courtes vidéos (salle décorée, chapelets, panier de souvenirs)

## Encore à faire

1. **WhatsApp** : confirmer quel numéro utilise WhatsApp (`WHATSAPP_NUMBER` dans `script.js`, actuellement 01 97 69 14 78).
2. **Nouvelles photos** : les mettre dans `images/` et copier un bloc `<button class="g-item">` dans la galerie (ajouter la classe `g-more` pour qu'elle n'apparaisse qu'après « Voir plus »).
3. **Facultatif** : email, adresse, page Facebook/Instagram si Mawulolo en a.

## Mise en ligne sur GitHub Pages

1. Créer un dépôt public (ex. `mawulolo-services-pro`) et y envoyer ces fichiers.
2. Settings → Pages → Source : branche `main`, dossier `/ (root)`.
3. Le site sera accessible à `https://<pseudo>.github.io/mawulolo-services-pro/`.
