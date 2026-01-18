# 🚀 GitHub'a Yükleme - Basit Rehber

## Adım 1: GitHub'da Repository Oluşturun

### Web Arayüzünden (KOLAY):

1. **GitHub'a gidin**: https://github.com
2. **Giriş yapın** (veya ücretsiz hesap oluşturun)
3. Sağ üstte **"+"** işaretine tıklayın
4. **"New repository"** seçin

### Repository Ayarları:

```
Repository name: polymarket-tracker
Description: Polymarket başarılı trader takip ve analiz aracı
Visibility: ✅ Public (ücretsiz deployment için)
```

**ÖNEMLİ:**
- ❌ "Add a README file" seçmeyin
- ❌ "Add .gitignore" seçmeyin
- ❌ "Choose a license" seçmeyin

(Bunlar zaten kodunuzda var)

5. **"Create repository"** butonuna tıklayın

---

## Adım 2: Repository URL'sini Alın

Repository oluşturduktan sonra, GitHub size bir sayfa gösterecek.

**"…or push an existing repository from the command line"** bölümündeki komutları kopyalayın.

Örnek:
```bash
git remote add origin https://github.com/KULLANICI_ADINIZ/polymarket-tracker.git
git branch -M main
git push -u origin main
```

---

## Adım 3: Terminal'de Komutları Çalıştırın

### Kullanıcı Adınızı Bulun

GitHub'da sağ üstteki profil resminize tıklayın. Orada kullanıcı adınızı göreceksiniz.

Örneğin kullanıcı adınız `fozkul` ise:

```bash
cd /Users/fozkul/solstice-calculator

# Remote repository ekle (KULLANICI_ADINIZ yerine kendi adınızı yazın)
git remote add origin https://github.com/KULLANICI_ADINIZ/polymarket-tracker.git

# Ana branch'i main olarak ayarla
git branch -M main

# GitHub'a yükle
git push -u origin main
```

### İlk Kez Push Yapıyorsanız

GitHub kullanıcı adı ve şifre/token soracak:

- **Username**: GitHub kullanıcı adınız
- **Password**: GitHub şifreniz VEYA Personal Access Token

#### Personal Access Token Oluşturma (Önerilir):

1. GitHub'da: Settings → Developer settings → Personal access tokens → Tokens (classic)
2. "Generate new token" (classic)
3. Note: `polymarket-tracker`
4. Expiration: `90 days` veya istediğiniz süre
5. Select scopes: ✅ `repo` (tüm repo checkboxları)
6. "Generate token" butonuna tıklayın
7. **Token'ı kopyalayın** (bir daha göremezsiniz!)
8. Terminal'de password yerine bu token'ı kullanın

---

## Adım 4: Doğrulama

```bash
# Remote kontrol et
git remote -v

# Çıktı şöyle olmalı:
# origin  https://github.com/KULLANICI_ADINIZ/polymarket-tracker.git (fetch)
# origin  https://github.com/KULLANICI_ADINIZ/polymarket-tracker.git (push)
```

GitHub'daki repository sayfanızı yenileyin - dosyalarınızı göreceksiniz! 🎉

---

## Alternatif: GitHub CLI ile Otomatik (Gelişmiş)

### GitHub CLI Kurulumu:

```bash
# macOS (Homebrew ile)
brew install gh

# Login olun
gh auth login

# Repo oluştur ve push et (tek komut!)
gh repo create polymarket-tracker --public --source=. --remote=origin --push
```

---

## Sonraki Adım: Vercel'de Deploy

Repository GitHub'a yüklendikten sonra:

### Yöntem 1: Vercel Web Dashboard

1. https://vercel.com adresine gidin
2. "Sign Up" → "Continue with GitHub"
3. "Import Project" tıklayın
4. `polymarket-tracker` repository'sini seçin
5. Environment Variables ekleyin:
   ```
   CLOB_API_URL=https://clob.polymarket.com
   GAMMA_API_URL=https://gamma-api.polymarket.com
   TRACKED_WALLETS=0x742d35Cc6634C0532925a3b844Bc454e4438f44e
   ```
6. "Deploy" butonuna tıklayın!

### Yöntem 2: Vercel CLI

```bash
# Vercel CLI kur
npm install -g vercel

# Login ol
vercel login

# Deploy et
vercel

# Production'a gönder
vercel --prod
```

---

## ❓ Sorun Giderme

### "remote origin already exists" hatası

```bash
# Mevcut remote'u kaldır
git remote remove origin

# Yeniden ekle
git remote add origin https://github.com/KULLANICI_ADINIZ/polymarket-tracker.git
```

### "failed to push" hatası

```bash
# Force push (dikkatli kullanın!)
git push -u origin main --force
```

### "Permission denied" hatası

- Personal Access Token kullanmayı deneyin (yukarıda anlatıldı)
- SSH key kullanmayı düşünün

### Git kullanıcı bilgisi ayarlama

```bash
git config --global user.name "İsminiz"
git config --global user.email "email@example.com"
```

---

## 🎉 Başarılı!

GitHub'a yükleme tamamlandı! Artık:

✅ Kodunuz GitHub'da
✅ Vercel/Render'da deploy edebilirsiniz
✅ Her `git push` ile otomatik deploy olacak

---

## 💡 İpuçları

### Yeni Değişiklikleri Push Etme

```bash
# Değişiklikleri ekle
git add .

# Commit et
git commit -m "Yeni özellik eklendi"

# GitHub'a gönder
git push
```

### Branch ile Çalışma

```bash
# Yeni branch oluştur
git checkout -b feature/yeni-ozellik

# Değişiklikleri commit et
git add .
git commit -m "Yeni özellik"

# Branch'i push et
git push origin feature/yeni-ozellik

# GitHub'da Pull Request oluştur
```

---

**Yardıma mı ihtiyacınız var?** Stuck olduysan bana söyle, birlikte hallederiz! 💪
