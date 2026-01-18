#!/bin/bash

# 🚀 Polymarket Tracker - GitHub'a Hızlı Yükleme
# Bu script'i çalıştırmadan önce GITHUB_USERNAME değişkenini değiştirin!

# ⚠️ ÖNEMLİ: Aşağıdaki satırda GITHUB_USERNAME yerine kendi GitHub kullanıcı adınızı yazın
GITHUB_USERNAME="KULLANICI_ADINIZI_BURAYA_YAZIN"

echo "🔧 GitHub Repository Kurulumu Başlıyor..."
echo ""

# Git kullanıcı bilgilerini ayarla (ilk kez ise)
echo "📝 Git kullanıcı bilgileri kontrol ediliyor..."
if [ -z "$(git config --global user.name)" ]; then
    echo "Git kullanıcı adınız nedir?"
    read GIT_NAME
    git config --global user.name "$GIT_NAME"
fi

if [ -z "$(git config --global user.email)" ]; then
    echo "Git email adresiniz nedir?"
    read GIT_EMAIL
    git config --global user.email "$GIT_EMAIL"
fi

echo "✅ Git kullanıcı bilgileri ayarlandı"
echo ""

# Mevcut remote'u kontrol et
if git remote get-url origin &> /dev/null; then
    echo "⚠️  Origin remote zaten var. Kaldırılıyor..."
    git remote remove origin
fi

# GitHub repository URL'sini oluştur
REPO_URL="https://github.com/$GITHUB_USERNAME/polymarket-tracker.git"

echo "🔗 Remote repository ekleniyor: $REPO_URL"
git remote add origin "$REPO_URL"

# Branch'i main olarak ayarla
echo "🌿 Branch main olarak ayarlanıyor..."
git branch -M main

# Tüm dosyaları commit et (eğer değişiklik varsa)
if [ -n "$(git status --porcelain)" ]; then
    echo "📦 Değişiklikler commit ediliyor..."
    git add .
    git commit -m "Initial commit - Polymarket Tracker Web App"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🚀 GitHub'a yüklemeye hazır!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "ŞİMDİ ŞU ADIMLARI TAKİP EDİN:"
echo ""
echo "1️⃣  GitHub'da repository oluşturun:"
echo "   https://github.com/new"
echo ""
echo "   Repository name: polymarket-tracker"
echo "   Public olarak işaretleyin"
echo "   Hiçbir checkbox'ı işaretlemeyin!"
echo ""
echo "2️⃣  Repository oluşturduktan sonra, terminalden şu komutu çalıştırın:"
echo ""
echo "   git push -u origin main"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "💡 İpucu: İlk push'ta GitHub kullanıcı adı ve şifre soracak."
echo "   Şifre yerine Personal Access Token kullanmanız önerilir."
echo ""
echo "📖 Detaylı kılavuz: GITHUB-SETUP.md dosyasını okuyun"
echo ""
