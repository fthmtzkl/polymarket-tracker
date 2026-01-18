# 🚀 GitHub'a Yükleme - fthmtzkl İçin Özel Kılavuz

## ✅ Hazırlık Tamamlandı!

Git konfigürasyonu zaten ayarlanmış:
- Remote URL: `https://github.com/fthmtzkl/polymarket-tracker.git`
- Branch: `main`

## 📝 Yapmanız Gerekenler

### Adım 1: GitHub'da Repository Oluşturun

1. Bu linke tıklayın: https://github.com/new

2. Formu doldurun:
   ```
   Repository name: polymarket-tracker
   Description: Polymarket başarılı trader takip ve analiz aracı
   Visibility: ✅ Public

   ❌ Add a README file (İŞARETLEMEYİN)
   ❌ Add .gitignore (İŞARETLEMEYİN)
   ❌ Choose a license (İŞARETLEMEYİN)
   ```

3. **"Create repository"** butonuna tıklayın

### Adım 2: Personal Access Token Oluşturun

GitHub artık şifre ile push'a izin vermiyor. Token oluşturmanız gerekiyor:

#### Token Oluşturma (2 dakika):

1. Bu linke gidin: https://github.com/settings/tokens/new

2. Formu doldurun:
   ```
   Note: polymarket-tracker
   Expiration: 90 days (veya istediğiniz)
   Select scopes: ✅ repo (sadece bunu işaretleyin)
   ```

3. En altta **"Generate token"** butonuna tıklayın

4. **ÇOK ÖNEMLİ**: Gösterilen token'ı KOPYALAYIN
   - Örnek: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`
   - Bir yere kaydedin (bir daha göremezsiniz!)

### Adım 3: Terminal'den Push Edin

Şimdi terminalinizde şu komutu çalıştırın:

```bash
git push -u origin main
```

Terminal sizden şunları soracak:

```
Username for 'https://github.com': fthmtzkl
Password for 'https://fthmtzkl@github.com':
```

**Burada:**
- Username: `fthmtzkl` yazın
- Password: **Kopyaladığınız token'ı yapıştırın** (şifrenizi değil!)

Token'ı yapıştırdığınızda ekranda görünmeyecek ama yazılıyor - Enter'a basın!

### Adım 4: Başarı!

Push başarılı olduğunda şöyle bir mesaj göreceksiniz:

```
Enumerating objects: XX, done.
Counting objects: 100% (XX/XX), done.
...
To https://github.com/fthmtzkl/polymarket-tracker.git
 * [new branch]      main -> main
```

Artık kodunuz GitHub'da! 🎉

Bu linke gidin ve kontrol edin:
https://github.com/fthmtzkl/polymarket-tracker

---

## 🔐 Alternatif: SSH ile (Token'dan Kurtulun)

Token her seferinde girmek istemiyorsanız, SSH key kullanın:

### SSH Key Oluşturma:

```bash
# SSH key oluştur (email adresinizi yazın)
ssh-keygen -t ed25519 -C "your_email@example.com"

# Enter'a basın (varsayılan konum)
# Passphrase isterse boş bırakabilirsiniz

# Public key'i kopyalayın
cat ~/.ssh/id_ed25519.pub
```

### GitHub'a SSH Key Ekleme:

1. https://github.com/settings/keys adresine gidin
2. "New SSH key" tıklayın
3. Title: `Mac - Polymarket Tracker`
4. Key: Kopyaladığınız public key'i yapıştırın
5. "Add SSH key" tıklayın

### Remote URL'yi SSH'e Çevirin:

```bash
git remote set-url origin git@github.com:fthmtzkl/polymarket-tracker.git

# Artık token olmadan push edebilirsiniz
git push -u origin main
```

---

## ❓ Sorun Giderme

### "authentication failed" hatası
➡️ Token doğru kopyalandığından emin olun
➡️ Token'ın `repo` yetkisi olduğunu kontrol edin

### "repository not found" hatası
➡️ GitHub'da repository oluşturduğunuzdan emin olun
➡️ İsmin doğru olduğunu kontrol edin: `polymarket-tracker`

### "Permission denied" hatası
➡️ Token'ın süresi dolmuş olabilir, yeni token oluşturun

---

## 🎯 Sonraki Adım: Vercel'de Deploy

GitHub'a yükleme tamamlandıktan sonra:

1. https://vercel.com adresine gidin
2. "Continue with GitHub" ile giriş yapın
3. "New Project" tıklayın
4. `polymarket-tracker` repository'sini seçin
5. Environment Variables ekleyin:
   ```
   CLOB_API_URL=https://clob.polymarket.com
   GAMMA_API_URL=https://gamma-api.polymarket.com
   TRACKED_WALLETS=0x742d35Cc6634C0532925a3b844Bc454e4438f44e
   ```
6. "Deploy" tıklayın!

2-3 dakika sonra siteniz hazır! 🚀

---

**Stuck olduysan bana söyle, birlikte hallederiz!** 💪
