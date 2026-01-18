#!/bin/bash

# GitHub Push Helper Script

echo "🚀 GitHub Push Başlıyor..."
echo ""
echo "ÖNEMLİ: GitHub şifre yerine Personal Access Token kullanmanız gerekiyor!"
echo ""
echo "Token henüz oluşturmadıysanız:"
echo "https://github.com/settings/tokens/new"
echo ""
echo "Token oluşturduktan sonra devam edin..."
echo ""
read -p "Token'ınız hazır mı? (y/n): " READY

if [ "$READY" != "y" ]; then
    echo "Token oluşturduktan sonra bu script'i tekrar çalıştırın"
    exit 0
fi

echo ""
echo "GitHub Username: fthmtzkl"
read -s -p "GitHub Token (görünmeyecek): " TOKEN
echo ""

# Token ile push
git push https://fthmtzkl:${TOKEN}@github.com/fthmtzkl/polymarket-tracker.git main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Başarılı! Kodunuz GitHub'da:"
    echo "https://github.com/fthmtzkl/polymarket-tracker"
    echo ""
    echo "🎉 Sonraki adım: Vercel'de deploy edin!"
else
    echo ""
    echo "❌ Hata oluştu. Kontrol edin:"
    echo "1. GitHub'da repository oluşturuldu mu?"
    echo "2. Token doğru kopyalandı mı?"
    echo "3. Token'ın 'repo' yetkisi var mı?"
fi
