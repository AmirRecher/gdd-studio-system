# GDD Studio System - Weird Dog Games

מערכת לבניית GDD (Game Design Document) בעזרת AI, לפי ארכיטקטורת ARC_001.

## מה זה?

אפליקציית Web שמאפשרת לך:
1. לשוחח עם AI Builder על הרעיון למשחק
2. לבנות GDD מובנה מהשיחה
3. לפרק את ה-GDD לרכיבים טכניים (Product Tree)
4. ליצור Task Tree לפיתוח
5. לייצא הכל ל-Excel / Database

## התקנה

```bash
cd gdd-studio-system
npm install
```

## הרצה (Development)

```bash
npm run dev
```

הממשק יהיה זמין ב: `http://localhost:3000`

## Build (Production)

```bash
npm run build
npm run preview
```

## המבנה

```
gdd-studio-system/
├── src/
│   ├── App.jsx                 # קומפוננטה ראשית
│   ├── components/
│   │   ├── ProjectHeader.jsx   # כותרת הפרויקט + סטטוס
│   │   ├── ChatInterface.jsx   # ממשק השיחה עם AI
│   │   └── GDDViewer.jsx       # תצוגת ה-GDD
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## התכונות הנוכחיות

### ✅ מוכן:
- [x] ממשק chat עם AI
- [x] תצוגת GDD עם טאבים
- [x] עיצוב מקצועי (dark theme)
- [x] RTL support (עברית)
- [x] Responsive design

### 🚧 בפיתוח:
- [ ] חיבור ל-API Backend
- [ ] שמירה ל-Database (PostgreSQL)
- [ ] פירוק אוטומטי ל-Product Tree
- [ ] יצירת Task Tree
- [ ] ייצוא ל-Excel
- [ ] אינטגרציה עם Unity MCP

## השלב הבא

1. **Backend API**: Node.js + Express + PostgreSQL
2. **AI Integration**: חיבור למודל Claude דרך Anthropic API
3. **Database Schema**: יצירת הטבלאות לפי ARC_001
4. **Producer Agent**: סוכן שמפרק GDD → Tasks
5. **Unity Agent**: סוכן שמקבל tasks ומבצע ב-Unity

## טכנולוגיות

- **Frontend**: React 18 + Vite
- **Styling**: Pure CSS (CSS Variables)
- **Backend** (עתידי): Node.js + Express
- **Database** (עתידי): PostgreSQL
- **AI** (עתידי): Claude API + MCP

## License

Weird Dog Games - Proprietary
