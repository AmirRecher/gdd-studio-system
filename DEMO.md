# GDD Studio System - Demo

## מה בנינו?

### 1. ממשק Chat מלא
- שיחה דו-כיוונית עם AI Builder
- תמיכה מלאה בעברית (RTL)
- הודעות עם timestamps
- אנימציות חלקות
- Typing indicator
- Auto-scroll למטה

### 2. Project Header
- הצגת שם הפרויקט
- סטטוס צבעוני (רעיון, GDD, פירוק טכני, יישום, דמו, פרודקשן)
- כפתורי פעולה

### 3. GDD Viewer
- 5 טאבים: סקירה כללית, פיצ׳רים, ישויות, פירוק טכני, משימות
- Empty states מעוצבים
- מבנה cards לכל פריט
- כפתורי אישור
- אפשרות ייצוא

### 4. Split Screen Layout
- Chat בצד שמאל
- GDD Viewer בצד ימין
- Responsive (במובייל רק Chat)

## איך זה עובד?

### תרחיש שימוש:

```
1. המשתמש: "אני רוצה לעשות משחק פאזל עם חתולים"
   ↓
2. AI Builder: שואל שאלות הבהרה
   ↓
3. המערכת: ממלאת את ה-GDD Viewer בצד
   ↓
4. המשתמש: רואה את ה-GDD בזמן אמת, מאשר/עורך
   ↓
5. AI Builder: מפרק את ה-GDD לרכיבים טכניים
   ↓
6. המערכת: יוצרת Task Tree
   ↓
7. Producer Agent: קורא את ה-Tasks מה-DB
   ↓
8. Unity Agent: מבצע את ה-Tasks ב-Unity
```

## המשך הפיתוח

### שלב 2: Backend + Database

יצירת:
- Express API Server
- PostgreSQL Database
- Anthropic API Integration
- WebSocket לעדכונים בזמן אמת

### שלב 3: AI Logic

בניית:
- Conversation Parser (מנתח את השיחה)
- GDD Builder Engine (ממלא את הטבלאות)
- Decomposition Engine (פירוק ל-Product Tree)
- Task Generator (יצירת עץ משימות)

### שלב 4: Agents

יצירת:
- Producer Agent (MCP Client → PostgreSQL)
- Unity Agent (Unity MCP)
- Communication Protocol

### שלב 5: Deployment

העלאה ל:
- studio.wierddog.games או subdomain
- Docker Compose
- Traefik routing
- SSL certificates

## תמונות מסך

[כאן יהיו screenshots כשנריץ את האפליקציה]

## הרצה מקומית

```bash
cd gdd-studio-system
npm install
npm run dev
```

פתח בדפדפן: `http://localhost:3000`

## הבעיות הנוכחיות

- אין חיבור אינטרנט בסביבה הנוכחית (לא יכול להתקין packages)
- צריך להריץ את זה במחשב שלך עם:
  ```bash
  npm install
  npm run dev
  ```

## הצעד הבא

**מה תרצה לעשות?**

1. **להעביר את הקבצים למחשב שלך** ולהריץ שם
2. **לבנות את ה-Backend API** (Node.js + PostgreSQL)
3. **להוסיף פיצ'רים ל-Frontend** (לדוגמה: עריכת GDD)
4. **לעצב מחדש משהו** (צבעים, layout, etc.)

תגיד לי מה אתה רוצה!
