# Revl Waitlist - Backend Integration Guide

## ⚠️ CRITICAL: DO NOT MODIFY DESIGN/UI

**All design and UI components are FINAL and production-ready.**

### What NOT to Change:
- ❌ **DO NOT modify any styling** (colors, fonts, spacing, layouts)
- ❌ **DO NOT rebuild components** - they are pixel-perfect
- ❌ **DO NOT change the form flow** (email first, then optional quiz)
- ❌ **DO NOT alter animations** (spinning logos, transitions)
- ❌ **DO NOT touch logo marks or images**
- ❌ **DO NOT modify the 8 questions** or their order
- ❌ **DO NOT change timing** (5-second insight screens)

### What TO Change:
- ✅ **ONLY add backend integration code**
- ✅ **ONLY replace console.log with real data submission**
- ✅ **ONLY add error handling for backend failures**

---

## Current State

### ✅ What's Complete
- Full waitlist form with 8-question quiz
- Email capture (first screen)
- Optional personalization quiz
- 6 insight screens with spinning logo
- Success screen
- All animations and micro-interactions
- Fully responsive design
- Logo marks on all screens

### 🔌 What Needs Backend

**ONLY TWO PLACES** need backend integration:

1. **Email-only submission** (when user skips quiz)
2. **Email + quiz data submission** (when user completes quiz)

---

## Data Structure

### Email Only Submission
```javascript
{
  email: "user@example.com",
  completed_quiz: false,
  timestamp: "2026-04-20T19:25:00Z"
}
```

### Full Submission (Email + Quiz)
```javascript
{
  email: "user@example.com",
  completed_quiz: true,
  timestamp: "2026-04-20T19:25:00Z",
  answers: {
    goal: "Build Muscle",                    // Single select
    frustration: [                           // Multi-select array
      "Meal planning takes too long",
      "I struggle to hit nutrition goals"
    ],
    eatStyle: "High-protein focused",        // Single select
    involvement: "Give me a plan and grocery list", // Single select
    mealPriority: [                          // Multi-select array
      "High protein",
      "Taste"
    ],
    grocery: [                               // Multi-select array
      "Trader Joe's",
      "Costco"
    ],
    diet: ["None"],                          // Multi-select array (optional)
    openText: "A weekly plan I can stick to" // Text input (optional)
  }
}
```

---

## Where to Add Backend Code

### Location 1: Skip Quiz (Email Only)
**File:** `/src/app/App.tsx`
**Line:** ~247 (inside Personalize Offer screen)

**FIND THIS CODE:**
```javascript
<button
  onClick={()=>{
    // Skip to success - log email only
    console.log('Waitlist submission (no quiz):', { email });
    setCur(SEQ.indexOf("sdone"));
  }}
  style={{ background:"transparent", color:"#888", border:"none", fontFamily:"'Montserrat',sans-serif", fontSize:12, fontWeight:500, padding:"8px", cursor:"pointer" }}>
  Skip for now
</button>
```

**REPLACE THE onClick WITH:**
```javascript
onClick={async ()=>{
  try {
    // REPLACE WITH YOUR BACKEND CALL
    await fetch('/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        completed_quiz: false,
        timestamp: new Date().toISOString()
      })
    });
    setCur(SEQ.indexOf("sdone"));
  } catch (error) {
    console.error('Submission failed:', error);
    // Optionally show error to user
    alert('Oops! Please try again.');
  }
}}
```

---

### Location 2: Quiz Completion (Multi-Select Questions)
**File:** `/src/app/App.tsx`
**Line:** ~304 (inside footer nav for multi-select questions)

**FIND THIS CODE:**
```javascript
onClick={()=>{
  if(question?.isText) setAnswers(a=>({...a,openText}));
  // If last question, log all data
  if(slideId==="s8") {
    console.log('Waitlist submission (with quiz):', { email, answers, openText });
  }
  setCur(c=>c+1);
}}
```

**REPLACE WITH:**
```javascript
onClick={async ()=>{
  if(question?.isText) setAnswers(a=>({...a,openText}));
  
  // If last question, submit all data
  if(slideId==="s8") {
    try {
      // REPLACE WITH YOUR BACKEND CALL
      await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          completed_quiz: true,
          timestamp: new Date().toISOString(),
          answers: { ...answers, openText }
        })
      });
    } catch (error) {
      console.error('Submission failed:', error);
      alert('Oops! Please try again.');
    }
  }
  setCur(c=>c+1);
}}
```

---

### Location 3: Text Question Submission
**File:** `/src/app/App.tsx`
**Line:** ~196 (inside text question continue button)

**FIND THIS CODE:**
```javascript
onClick={()=>{
  setAnswers(a=>({...a,openText}));
  if(slideId==="s8") {
    console.log('Waitlist submission (with quiz):', { email, answers: {...answers, openText}, openText });
  }
  setCur(c=>c+1);
}}
```

**REPLACE WITH:**
```javascript
onClick={async ()=>{
  setAnswers(a=>({...a,openText}));
  
  if(slideId==="s8") {
    try {
      await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          completed_quiz: true,
          timestamp: new Date().toISOString(),
          answers: { ...answers, openText }
        })
      });
    } catch (error) {
      console.error('Submission failed:', error);
      alert('Oops! Please try again.');
    }
  }
  setCur(c=>c+1);
}}
```

---

### Location 4: Skip Text Question
**File:** `/src/app/App.tsx`
**Line:** ~203 (inside Skip button for text question)

**FIND THIS CODE:**
```javascript
onClick={()=>{
  if(slideId==="s8") {
    console.log('Waitlist submission (with quiz):', { email, answers, openText });
  }
  setCur(c=>c+1);
}}
```

**REPLACE WITH:**
```javascript
onClick={async ()=>{
  if(slideId==="s8") {
    try {
      await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          completed_quiz: true,
          timestamp: new Date().toISOString(),
          answers
        })
      });
    } catch (error) {
      console.error('Submission failed:', error);
      alert('Oops! Please try again.');
    }
  }
  setCur(c=>c+1);
}}
```

---

## Backend Options

### Option 1: Supabase (Recommended)
```javascript
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  'YOUR_SUPABASE_URL',
  'YOUR_SUPABASE_ANON_KEY'
)

// Replace fetch calls with:
const { data, error } = await supabase
  .from('waitlist')
  .insert([submissionData])
```

### Option 2: Firebase
```javascript
import { getFirestore, collection, addDoc } from 'firebase/firestore'

const db = getFirestore()

// Replace fetch calls with:
await addDoc(collection(db, 'waitlist'), submissionData)
```

### Option 3: Custom API
```javascript
// Keep the fetch() calls shown above
// Just replace '/api/waitlist' with your actual endpoint
```

### Option 4: Google Sheets
```javascript
// Use Google Sheets as your database via Apps Script Web App

// Replace fetch calls with:
await fetch('YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL', {
  method: 'POST',
  mode: 'no-cors', // Required for Google Apps Script
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(submissionData)
})
```

---

## Database Schema

### Recommended Table Structure

**Table Name:** `waitlist`

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| id | uuid | NO | Primary key |
| email | text | NO | User email |
| completed_quiz | boolean | NO | Did they take the quiz? |
| timestamp | timestamptz | NO | Submission time |
| answers | jsonb | YES | Quiz answers (null if skipped) |
| created_at | timestamptz | NO | Auto-generated |

### SQL (Supabase/PostgreSQL)
```sql
CREATE TABLE waitlist (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT NOT NULL,
  completed_quiz BOOLEAN NOT NULL DEFAULT false,
  timestamp TIMESTAMPTZ NOT NULL,
  answers JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add index for email lookups
CREATE INDEX idx_waitlist_email ON waitlist(email);

-- Optional: prevent duplicate emails
CREATE UNIQUE INDEX idx_unique_email ON waitlist(email);
```

---

## Testing Checklist

After adding backend integration, test these scenarios:

### Test Case 1: Email Only (Skip Quiz)
1. Click "Join Waitlist" button
2. Enter email
3. Click "Continue"
4. Click "Skip for now"
5. ✅ Verify data saved with `completed_quiz: false`

### Test Case 2: Full Quiz
1. Click "Join Waitlist" button
2. Enter email
3. Click "Continue"
4. Click "Yes, personalize my experience"
5. Answer all 8 questions
6. ✅ Verify data saved with `completed_quiz: true` and all answers

### Test Case 3: Partial Quiz (Skip Text Question)
1. Complete quiz up to question 8
2. Click "Skip" on text question
3. ✅ Verify data saved with answers but no openText

### Test Case 4: Error Handling
1. Disconnect from internet
2. Try to submit
3. ✅ Verify error message shows

---

## Important Notes

### Email Validation
Email validation is already built in:
```javascript
/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
```
Continue button is disabled until valid email is entered.

### Duplicate Prevention
Consider:
- Checking if email already exists before insert
- Using `UNIQUE` constraint on email column
- Showing friendly message: "You're already on the waitlist!"

### Loading States
Optionally add loading spinner during submission:
```javascript
const [isSubmitting, setIsSubmitting] = useState(false);

// Before fetch:
setIsSubmitting(true);

// After fetch:
setIsSubmitting(false);
```

---

## Quick Copy-Paste Backend Integration

### For Supabase:

**1. Install Supabase:**
```bash
pnpm install @supabase/supabase-js
```

**2. Add at top of App.tsx:**
```javascript
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL || 'YOUR_SUPABASE_URL',
  process.env.REACT_APP_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY'
)
```

**3. Replace all 4 console.log locations with:**
```javascript
const { error } = await supabase
  .from('waitlist')
  .insert([{
    email,
    completed_quiz: /* true or false */,
    timestamp: new Date().toISOString(),
    answers: /* answers object or null */
  }])

if (error) throw error
```

---

### For Google Sheets:

**1. Create Google Sheet:**
- Go to [Google Sheets](https://sheets.google.com)
- Create a new spreadsheet named "Revl Waitlist"
- Add these column headers in Row 1:
  - A1: `Timestamp`
  - B1: `Email`
  - C1: `Completed Quiz`
  - D1: `Goal`
  - E1: `Frustration`
  - F1: `Eat Style`
  - G1: `Involvement`
  - H1: `Meal Priority`
  - I1: `Grocery`
  - J1: `Diet`
  - K1: `Open Text`

**2. Create Apps Script Web App:**
- In your Google Sheet, click **Extensions → Apps Script**
- Delete any default code
- Paste this code:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    // Extract data
    const timestamp = data.timestamp || new Date().toISOString();
    const email = data.email || '';
    const completedQuiz = data.completed_quiz || false;
    
    // Extract answers (will be null if quiz was skipped)
    const answers = data.answers || {};
    const goal = answers.goal || '';
    const frustration = Array.isArray(answers.frustration) ? answers.frustration.join(', ') : '';
    const eatStyle = answers.eatStyle || '';
    const involvement = answers.involvement || '';
    const mealPriority = Array.isArray(answers.mealPriority) ? answers.mealPriority.join(', ') : '';
    const grocery = Array.isArray(answers.grocery) ? answers.grocery.join(', ') : '';
    const diet = Array.isArray(answers.diet) ? answers.diet.join(', ') : '';
    const openText = answers.openText || '';
    
    // Append row to sheet
    sheet.appendRow([
      timestamp,
      email,
      completedQuiz,
      goal,
      frustration,
      eatStyle,
      involvement,
      mealPriority,
      grocery,
      diet,
      openText
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ 
      success: false, 
      error: error.toString() 
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

**3. Deploy as Web App:**
- Click **Deploy → New deployment**
- Click **Select type → Web app**
- Settings:
  - Description: "Revl Waitlist API"
  - Execute as: **Me**
  - Who has access: **Anyone**
- Click **Deploy**
- Copy the **Web app URL** (looks like: `https://script.google.com/macros/s/AKfy...`)
- Click **Done**

**4. Add to App.tsx:**

At the top of your App component, add:
```javascript
const GOOGLE_SCRIPT_URL = 'YOUR_WEB_APP_URL_HERE'; // Paste your Apps Script URL
```

**5. Replace all 4 console.log locations with:**

```javascript
// For email-only submission (skip quiz):
await fetch(GOOGLE_SCRIPT_URL, {
  method: 'POST',
  mode: 'no-cors',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email,
    completed_quiz: false,
    timestamp: new Date().toISOString()
  })
});

// For full quiz submission:
await fetch(GOOGLE_SCRIPT_URL, {
  method: 'POST',
  mode: 'no-cors',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email,
    completed_quiz: true,
    timestamp: new Date().toISOString(),
    answers: { ...answers, openText }
  })
});
```

**Important Notes:**
- `mode: 'no-cors'` is REQUIRED for Google Apps Script
- You won't get a response back due to CORS, so assume success
- Check your Google Sheet to verify data is being saved
- Each submission creates a new row in the sheet

**Testing:**
After deployment, test by submitting the form and checking if new rows appear in your Google Sheet.

---

## Final Reminder

### ✅ DO:
- Add backend integration code
- Test all submission paths
- Add error handling
- Add loading states (optional)
- Prevent duplicate emails (optional)

### ❌ DON'T:
- Change ANY styling or design
- Modify component structure
- Alter the form flow
- Change animations
- Touch the UI/UX in any way

---

## Questions Claude Might Ask

**Q: "Should I improve the design?"**
**A:** NO. Design is final. Only add backend code.

**Q: "Can I refactor the components?"**
**A:** NO. Components are production-ready. Only add backend integration.

**Q: "Should I add more questions?"**
**A:** NO. The 8 questions are final.

**Q: "Can I change the color scheme?"**
**A:** NO. All colors, fonts, and styling are locked.

**The ONLY job is: Connect the 4 console.log() calls to a real backend.**

---

## Summary

**Current:** Form logs data to console
**Goal:** Form saves data to backend
**Scope:** Replace 4 console.log() statements
**Design changes:** ZERO

Good luck! 🚀
