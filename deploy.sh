#!/bin/bash

# Script de déploiement pour Linux/Mac
# Ce script automatise le déploiement du site Nell'Faa Groupe

echo "🚀 Déploiement du site Nell'Faa Groupe"
echo "======================================="

# Vérifier si Git est installé
if ! command -v git &> /dev/null; then
    echo "❌ Git n'est pas installé. Veuillez l'installer."
    exit 1
fi
echo "✅ Git est installé"

# Vérifier si nous sommes dans un dépôt Git
if [ ! -d ".git" ]; then
    echo "📁 Initialisation du dépôt Git..."
    git init
    git add .
    git commit -m "Initial commit - Nell'Faa Groupe website"
fi

# Afficher les options de déploiement
echo ""
echo "Choisissez votre plateforme de déploiement :"
echo "1. Netlify (Recommandé - Le plus simple)"
echo "2. Vercel (Très rapide et performant)"
echo "3. GitHub Pages (Gratuit avec GitHub)"
echo "4. Surge.sh (Simple et rapide)"
echo ""

read -p "Entrez votre choix (1-4): " choice

case $choice in
    1)
        echo "🌐 Déploiement avec Netlify"
        echo ""
        echo "Instructions pour Netlify :"
        echo "1. Allez sur https://netlify.com et créez un compte"
        echo "2. Cliquez sur 'New site from Git'"
        echo "3. Connectez votre dépôt GitHub/GitLab"
        echo "4. Netlify détectera automatiquement la configuration grâce au fichier netlify.toml"
        echo "5. Cliquez sur 'Deploy site'"
        echo ""
        echo "✅ Fichier netlify.toml déjà configuré !"
        ;;
    2)
        echo "⚡ Déploiement avec Vercel"
        echo ""
        echo "Instructions pour Vercel :"
        echo "1. Allez sur https://vercel.com et créez un compte"
        echo "2. Cliquez sur 'New Project'"
        echo "3. Importez votre dépôt GitHub/GitLab"
        echo "4. Vercel détectera automatiquement la configuration grâce au fichier vercel.json"
        echo "5. Cliquez sur 'Deploy'"
        echo ""
        echo "✅ Fichier vercel.json déjà configuré !"
        ;;
    3)
        echo "📚 Déploiement avec GitHub Pages"
        echo ""
        echo "Instructions pour GitHub Pages :"
        echo "1. Poussez votre code sur GitHub"
        echo "2. Allez dans Settings > Pages de votre dépôt"
        echo "3. Sélectionnez 'GitHub Actions' comme source"
        echo "4. Le workflow se déclenchera automatiquement"
        echo ""
        echo "✅ Workflow GitHub Actions déjà configuré !"
        ;;
    4)
        echo "🌊 Déploiement avec Surge.sh"
        echo ""
        if command -v npm &> /dev/null; then
            echo "Installation de Surge.sh..."
            npm install -g surge
            echo "📁 Déploiement en cours..."
            surge . --domain "nellfaa-groupe-$RANDOM.surge.sh"
        else
            echo "❌ Node.js n'est pas installé. Veuillez l'installer depuis https://nodejs.org/"
        fi
        ;;
    *)
        echo "❌ Choix invalide"
        exit 1
        ;;
esac

echo ""
echo "🎉 Configuration terminée !"
echo "Votre site est prêt à être déployé !"
