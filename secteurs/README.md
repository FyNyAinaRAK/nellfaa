# Pages des Secteurs d'Activité

Ce dossier contient les pages dédiées aux différents secteurs d'activité de Nell'Faa Groupe. Chaque secteur a sa propre page avec des informations spécifiques et les services associés.

## Structure des Fichiers

- `btp.html` - Page pour le secteur Bâtiment et Travaux Publics
- `transport.html` - Page pour le secteur Transport
- `immobilier.html` - Page pour le secteur Immobilier
- `communication.html` - Page pour le secteur Communication
- `security.html` - Page pour le secteur Sécurité
- `import-export.html` - Page pour le secteur Import/Export

## Structure d'une Page de Secteur

Chaque page de secteur suit la même structure :

1. **En-tête** avec le nom du secteur
2. **Introduction** avec une image et une description du secteur
3. **Services** proposés dans ce secteur
4. **Pourquoi nous choisir** - Avantages et spécificités
5. **Appel à l'action** pour contacter l'entreprise

## Images

Les images spécifiques à chaque secteur doivent être placées dans le dossier `../images/secteurs/` avec les noms suivants :

- `btp.jpg` - Image pour le secteur BTP
- `transport.jpg` - Image pour le secteur Transport
- `immobilier.jpg` - Image pour le secteur Immobilier
- `communication.jpg` - Image pour le secteur Communication
- `security.jpg` - Image pour le secteur Sécurité
- `import-export.jpg` - Image pour le secteur Import/Export
- `header-bg.jpg` - Image de fond pour l'en-tête des pages de secteur

## Personnalisation

Pour ajouter un nouveau secteur :

1. Créez une nouvelle page HTML en suivant le modèle de `btp.html`
2. Mettez à jour le menu de navigation dans tous les fichiers HTML
3. Ajoutez une image représentative dans le dossier `../images/secteurs/`
4. Mettez à jour le fichier `main.js` si nécessaire pour gérer les interactions spécifiques

## Notes

- Toutes les pages utilisent le même système de grille et de styles pour une cohérence visuelle
- Les couleurs principales sont définies dans `../css/style.css`
- Les styles spécifiques aux pages de secteur sont dans `../css/secteur.css`
