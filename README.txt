# Horizon College Student Management Website

## What is included
- `index.html` — responsive website. The first screen asks for Student Name and Roll No. It then displays the matching record.
- `Code.gs` — Google Apps Script backend to look up a record in your Google Sheet.
- `student_results.xlsx` is the sample workbook supplied for this build (kept separately from the deployable website).

## Fields read from your workbook
The sheet tab is `Student Records`. The header row contains:
`Sr. No`, `Roll No`, `Student Name`, `Course / Department`, `Class / Year`,
`Attendance (%)`, `10th (%)`, `12th (%)`, `Sem 1`, `Sem 2`.

The workbook itself notes that course, class/year and attendance are sample values. Confirm these values before using them as official records.

## Preview
Open `index.html` in a browser. It starts in demo mode with the 10 sample records from the uploaded workbook. Try:
- Name: `Aarav Sharma`
- Roll number: `101`

## Connect it to Google Sheets
1. Upload/import `student_results.xlsx` into Google Sheets (or use your existing Google Sheet).
2. Keep the sheet tab named exactly `Student Records`.
3. In that Google Sheet, open **Extensions → Apps Script**.
4. Copy the complete contents of `Code.gs` into the Apps Script editor and save.
5. Select **Deploy → New deployment → Web app**.
6. Set **Execute as** to your account. Set **Who has access** to the narrowest permitted audience for your institution. Deploy and authorize.
7. Copy the deployed URL ending in `/exec`.
8. Open `index.html` in a text editor. Change:
   - `const DEMO_MODE = true;` to `const DEMO_MODE = false;`
   - `const API_URL = "";` to `const API_URL = "YOUR_DEPLOYED_WEB_APP_URL";`
9. Save and upload/host the website.

## Student-data privacy — important
Name and roll number matching is a convenience check, not authentication. Do not deploy a public endpoint containing real student records on the assumption that these two fields protect the data. Student records may be sensitive. For real deployment, restrict the web app to your college Google Workspace users, or add a proper sign-in and server-side authorization flow. Follow your college's data-protection rules and obtain approval before publishing.

## Customization
The website uses the column names above. If you rename a column in the Google Sheet, update the matching field name in `Code.gs` / `index.html`. You can add more displayed fields in the `render()` function in `index.html`.
