# Google Sheets Setup Guide for Revl Waitlist

## Overview
This guide will help you set up Google Sheets to receive waitlist submissions from your Revl landing page. No coding experience required for this part - just follow these steps.

---

## Part 1: Create Your Google Sheet

### Step 1: Create New Spreadsheet
1. Go to [https://sheets.google.com](https://sheets.google.com)
2. Click **+ Blank** to create a new spreadsheet
3. Click "Untitled spreadsheet" at the top
4. Rename it to: **Revl Waitlist**

### Step 2: Add Column Headers
In **Row 1**, add these exact column headers (copy-paste to avoid typos):

| Column | Header Name |
|--------|-------------|
| **A1** | Timestamp |
| **B1** | Email |
| **C1** | Completed Quiz |
| **D1** | Goal |
| **E1** | Frustration |
| **F1** | Eat Style |
| **G1** | Involvement |
| **H1** | Meal Priority |
| **I1** | Grocery |
| **J1** | Diet |
| **K1** | Open Text |

**Pro Tip:** Make Row 1 bold and add a background color to distinguish it from data rows.

### Step 3: Format Columns (Optional but Recommended)
- **Column A (Timestamp)**: Select column → Format → Number → Date time
- **Column C (Completed Quiz)**: Select column → Format → Number → Checkbox
- Freeze header row: View → Freeze → 1 row

---

## Part 2: Create Apps Script Web App

### Step 4: Open Apps Script Editor
1. In your Google Sheet, click **Extensions** (in the top menu)
2. Click **Apps Script**
3. A new tab will open with the Apps Script editor

### Step 5: Delete Default Code
You'll see some default code that says:
```javascript
function myFunction() {
  
}
```

**Delete all of it** so you have a completely blank editor.

### Step 6: Paste the Script Code
Copy and paste this ENTIRE code block:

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

### Step 7: Save the Script
1. Click the **disk icon** (💾) or press `Ctrl+S` (Windows) / `Cmd+S` (Mac)
2. You'll be asked to name the project
3. Name it: **Revl Waitlist API**
4. Click **OK**

---

## Part 3: Deploy as Web App

### Step 8: Deploy
1. Click **Deploy** button (top right, blue button)
2. Select **New deployment**

### Step 9: Configure Deployment
A dialog will appear:

1. Click the **gear icon** ⚙️ next to "Select type"
2. Choose **Web app**

3. Fill in these settings:
   - **Description**: `Revl Waitlist API`
   - **Execute as**: Select **Me (your email address)**
   - **Who has access**: Select **Anyone**

4. Click **Deploy**

### Step 10: Authorize the Script
You'll see an authorization screen:

1. Click **Authorize access**
2. Choose your Google account
3. You may see a warning "Google hasn't verified this app"
   - Click **Advanced**
   - Click **Go to Revl Waitlist API (unsafe)** (it's your own script, so it's safe)
4. Click **Allow**

### Step 11: Copy Your Web App URL
After authorization, you'll see a success screen with:
- **Web app** URL

**IMPORTANT:** Copy this entire URL. It will look like:
```
https://script.google.com/macros/s/AKfycbzXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX/exec
```

**Save this URL somewhere safe** - you'll need to give it to Claude in the next step.

### Step 12: Click Done
Click **Done** to close the deployment dialog.

---

## Part 4: Test Your Setup (Optional)

### Step 13: Test with a Sample Submission
You can test if your setup works using this tool:

1. Go to [https://reqbin.com/](https://reqbin.com/)
2. Change the dropdown from `GET` to `POST`
3. Paste your Web App URL in the URL field
4. Click the **Content** tab below
5. Paste this test data:
```json
{
  "email": "test@example.com",
  "completed_quiz": false,
  "timestamp": "2026-04-20T12:00:00Z"
}
```
6. Click **Send**
7. Go back to your Google Sheet and check if a new row appeared with the test data

If you see the data in your sheet, **it's working!** 🎉

---

## Part 5: What Your Data Will Look Like

### Email-Only Submission (User Skips Quiz):
When someone enters their email and clicks "Skip for now", you'll see:

| Timestamp | Email | Completed Quiz | Goal | Frustration | ... |
|-----------|-------|----------------|------|-------------|-----|
| 2026-04-20T19:25:00Z | user@example.com | FALSE | | | |

### Full Submission (User Completes Quiz):
When someone completes the full quiz, you'll see:

| Timestamp | Email | Completed Quiz | Goal | Frustration | Eat Style | ... |
|-----------|-------|----------------|------|-------------|-----------|-----|
| 2026-04-20T19:30:00Z | user@example.com | TRUE | Build Muscle | Meal planning takes too long, I struggle to hit nutrition goals | High-protein focused | ... |

**Note:** Multi-select answers (Frustration, Meal Priority, Grocery, Diet) will be comma-separated in a single cell.

---

## Part 6: Give URL to Claude

Now you're ready to hand this off to Claude for integration!

### What to Share with Claude:

```
I've set up Google Sheets to receive the waitlist data. 
My Web App URL is: [PASTE YOUR URL HERE]

Please integrate this with my Revl waitlist form following the 
instructions in CLAUDE_BACKEND_INTEGRATION.md (Option 4: Google Sheets).

CRITICAL: DO NOT modify any design, UI, styling, or components.
ONLY add the backend integration code.

[attach or paste CLAUDE_BACKEND_INTEGRATION.md]
```

---

## Troubleshooting

### "Script function not found: doPost"
- Make sure you saved the script (Step 7)
- The function name must be exactly `doPost` (case-sensitive)

### No data appearing in sheet
- Check that you copied the full Web App URL (ends with `/exec`)
- Verify the column headers match exactly (case-sensitive)
- Make sure deployment settings have "Who has access: Anyone"

### Authorization errors
- Try re-deploying: Deploy → Manage deployments → Click pencil icon → New version → Deploy

### Need to update the script?
1. Make changes in Apps Script editor
2. Click **Deploy → Manage deployments**
3. Click the **pencil icon** (edit)
4. Click **Version → New version**
5. Click **Deploy**
6. The URL stays the same, but the script updates

---

## Data Privacy & Security

### Important Notes:
- Anyone with the Web App URL can submit data to your sheet
- Don't share the URL publicly (Claude will embed it in your app code)
- The script runs as you, so it has access to your Google Drive
- All data is stored in your Google account
- You can revoke access anytime: Apps Script → Deploy → Manage deployments → Archive

### To Prevent Spam (Optional):
After you've collected enough responses, you can:
1. **Archive the deployment**: Deploy → Manage deployments → Archive
2. **Make the sheet read-only**: Share → General access → Viewer

---

## Next Steps

✅ You've completed the Google Sheets setup!  
✅ You have your Web App URL  
✅ You've (optionally) tested it  

**Now:** Share the Web App URL and `CLAUDE_BACKEND_INTEGRATION.md` with Claude to complete the integration.

---

## Quick Reference

| What | Where to Find It |
|------|------------------|
| **Your Google Sheet** | [sheets.google.com](https://sheets.google.com) → "Revl Waitlist" |
| **Apps Script Editor** | In your sheet: Extensions → Apps Script |
| **Web App URL** | Apps Script → Deploy → Manage deployments |
| **View Submissions** | Your Google Sheet (new rows appear automatically) |
| **Stop Receiving Data** | Apps Script → Deploy → Manage deployments → Archive |

---

**Setup complete!** Your Google Sheet is ready to receive waitlist submissions. 🎉
