# Anime Style Business Card - Telegram Mini App

Stylowa wizytówka w stylu anime jako Telegram Mini App z postacią Saitamy z One Punch Man.

## 🎨 Funkcje

- ✅ Design w stylu anime (czarna karta z neonowymi akcentami)
- ✅ Responsywny layout
- ✅ Integracja z Telegram Web App SDK
- ✅ Animacje hover i interaktywne elementy
- ✅ Funkcja udostępniania karty
- ✅ Eksport kontaktu jako vCard
- ✅ Haptic Feedback dla lepszego UX
- ✅ Wsparcie dla motywu Telegram

## 🚀 Szybki start

### Lokalne testowanie

```bash
# Python
python -m http.server 8000

# Node.js
npx http-server -p 8000
```

Otwórz: `http://localhost:8000`

## 📱 Konfiguracja w Telegram

### 1. Konfiguracja Mini App w @BotFather

```
/newapp
@wizytowka_bot
Anime Card
Stylish anime business card
[upload 640x360 image or skip]
/empty
[your hosting URL]
animecard
```

### 2. Hosting opcje

#### GitHub Pages (darmowe)
1. Stwórz repo na GitHub
2. Wgraj pliki
3. Settings → Pages → Deploy from main
4. URL: `https://[username].github.io/[repo-name]/`

#### Netlify (darmowe)
- Przeciągnij folder na netlify.com
- Automatyczny URL

#### Vercel (darmowe)
```bash
npx vercel
```

## 🎯 Personalizacja

### Zmiana postaci/danych

Edytuj w `index.html`:
- Nazwa (linia ~20)
- Zawód (linia ~21)
- Statystyki (linie ~24-35)
- Umiejętności (linia ~39)

### Zmiana kolorów

Edytuj w `styles.css`:
```css
:root {
    --primary: #ff1ead;    /* Różowy neon */
    --secondary: #1effc3;  /* Cyjan neon */
    --card-bg: black;      /* Tło karty */
}
```

### Zmiana avatara

Możesz zastąpić SVG własnym obrazem:
```html
<img src="avatar.png" alt="Avatar" style="width: 85%; border-radius: 50%;">
```

## 📂 Struktura

```
buisness_card/
├── index.html    # Struktura karty
├── styles.css    # Style anime
├── script.js     # Logika i animacje
└── README.md     # Dokumentacja
```

## 🔗 Po wdrożeniu

Twoja karta będzie dostępna pod:
`https://t.me/wizytowka_bot/animecard`

## 🎮 Interakcje

- **Hover na karcie** - powiększenie z efektem cienia
- **Klik na avatar** - animacja pulse
- **Share button** - udostępnianie lub kopiowanie do schowka
- **Save button** - pobieranie jako vCard

## 🌟 Cechy specjalne

- Gradient tła inspirowany anime
- Czarna karta z neonowymi akcentami
- Monospace font dla technicznego wyglądu
- Płynne animacje cubic-bezier
- Responsywny design dla mobile

## 📝 Licencja

MIT - dowolne użycie i modyfikacje