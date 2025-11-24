# Script de déploiement pour Windows PowerShell
# Ce script automatise le déploiement du site Nell'Faa Groupe

Write-Host "🚀 Déploiement du site Nell'Faa Groupe" -ForegroundColor Green
Write-Host "=======================================" -ForegroundColor Green

# Vérifier si Git est installé
try {
    git --version | Out-Null
    Write-Host "✅ Git est installé" -ForegroundColor Green
} catch {
    Write-Host "❌ Git n'est pas installé. Veuillez l'installer depuis https://git-scm.com/" -ForegroundColor Red
    exit 1
}

# Vérifier si nous sommes dans un dépôt Git
if (-not (Test-Path ".git")) {
    Write-Host "📁 Initialisation du dépôt Git..." -ForegroundColor Yellow
    git init
    git add .
    git commit -m "Initial commit - Nell'Faa Groupe website"
}

# Afficher les options de déploiement
Write-Host ""
Write-Host "Choisissez votre plateforme de déploiement :" -ForegroundColor Cyan
Write-Host "1. Netlify (Recommandé - Le plus simple)" -ForegroundColor White
Write-Host "2. Vercel (Très rapide et performant)" -ForegroundColor White
Write-Host "3. GitHub Pages (Gratuit avec GitHub)" -ForegroundColor White
Write-Host "4. Surge.sh (Simple et rapide)" -ForegroundColor White
Write-Host ""

$choice = Read-Host "Entrez votre choix (1-4)"

switch ($choice) {
    "1" {
        Write-Host "🌐 Déploiement avec Netlify" -ForegroundColor Green
        Write-Host ""
        Write-Host "Instructions pour Netlify :" -ForegroundColor Yellow
        Write-Host "1. Allez sur https://netlify.com et créez un compte"
        Write-Host "2. Cliquez sur 'New site from Git'"
        Write-Host "3. Connectez votre dépôt GitHub/GitLab"
        Write-Host "4. Netlify détectera automatiquement la configuration grâce au fichier netlify.toml"
        Write-Host "5. Cliquez sur 'Deploy site'"
        Write-Host ""
        Write-Host "✅ Fichier netlify.toml déjà configuré !" -ForegroundColor Green
    }
    "2" {
        Write-Host "⚡ Déploiement avec Vercel" -ForegroundColor Green
        Write-Host ""
        Write-Host "Instructions pour Vercel :" -ForegroundColor Yellow
        Write-Host "1. Allez sur https://vercel.com et créez un compte"
        Write-Host "2. Cliquez sur 'New Project'"
        Write-Host "3. Importez votre dépôt GitHub/GitLab"
        Write-Host "4. Vercel détectera automatiquement la configuration grâce au fichier vercel.json"
        Write-Host "5. Cliquez sur 'Deploy'"
        Write-Host ""
        Write-Host "✅ Fichier vercel.json déjà configuré !" -ForegroundColor Green
    }
    "3" {
        Write-Host "📚 Déploiement avec GitHub Pages" -ForegroundColor Green
        Write-Host ""
        Write-Host "Instructions pour GitHub Pages :" -ForegroundColor Yellow
        Write-Host "1. Poussez votre code sur GitHub"
        Write-Host "2. Allez dans Settings > Pages de votre dépôt"
        Write-Host "3. Sélectionnez 'GitHub Actions' comme source"
        Write-Host "4. Le workflow se déclenchera automatiquement"
        Write-Host ""
        Write-Host "✅ Workflow GitHub Actions déjà configuré !" -ForegroundColor Green
    }
    "4" {
        Write-Host "🌊 Déploiement avec Surge.sh" -ForegroundColor Green
        Write-Host ""
        Write-Host "Installation de Surge.sh..." -ForegroundColor Yellow
        if (Get-Command npm -ErrorAction SilentlyContinue) {
            npm install -g surge
            Write-Host "📁 Déploiement en cours..." -ForegroundColor Yellow
            surge . --domain "nellfaa-groupe-$(Get-Random).surge.sh"
        } else {
            Write-Host "❌ Node.js n'est pas installé. Veuillez l'installer depuis https://nodejs.org/" -ForegroundColor Red
        }
    }
    default {
        Write-Host "❌ Choix invalide" -ForegroundColor Red
        exit 1
    }
}

Write-Host ""
Write-Host "🎉 Configuration terminée !" -ForegroundColor Green
Write-Host "Votre site est prêt à être déployé !" -ForegroundColor Green
