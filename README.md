# VITALIS — 3D Anatomi, Vücut Haritası & PWA Projesi

**Öğrenci:** Emir Muhammet BAYSAL (`062490013`)  
**Tasarım Sistemi:** Dark Medical Laboratory (`#0B111B` / `#142131` / `#22C7D8`)

## Kurulum ve Çalıştırma

```bash
npm install
npx expo start --web
```

## GitHub Pages'te Yayınlama

1. GitHub'da **`vitalis`** adında boş bir depo oluşturun (README eklemeyin).
2. `app.json` içindeki `"baseUrl": "/vitalis"` değerinin depo adınızla birebir aynı olduğunu doğrulayın.
3. Terminalde çalıştırın:

```bash
git init
git add .
git commit -m "VITALIS ilk sürüm"
git branch -M main
git remote add origin https://github.com/KULLANICIADI/vitalis.git
git push -u origin main
npm run deploy
```

4. GitHub → **Settings → Pages → Branch: `gh-pages` / `(root)` → Save**.
