# Google Apps Script Deployment Instructions

1.  **Create a Google Sheet**:
    *   Create a new Google Sheet.
    *   Rename the first sheet to `题目` (Questions).
    *   Add headers: `题号`, `题目`, `A`, `B`, `C`, `D`, `解答` (in row 1).
    *   Add some sample data.
    *   Create a second sheet named `回答` (Responses).
    *   Add headers: `ID`, `闯关次数`, `总分`, `最高分`, `第一次通关分数`, `花了幾次通關`, `最近遊玩時間`.

2.  **Open Apps Script**:
    *   Go to `Extensions` > `Apps Script`.

3.  **Paste Code**:
    *   Copy the content of `Code.gs` from this folder.
    *   Paste it into the script editor.

4.  **Deploy**:
    *   Click `Deploy` > `New deployment`.
    *   Select type: `Web app`.
    *   Description: `Pixel Quiz API`.
    *   **Execute as**: `Me` (your email).
    *   **Who has access**: `Anyone` (IMPORTANT).
    *   Click `Deploy`.

5.  **Get URL**:
    *   Copy the `Web App URL`.
    *   Paste this URL into your `.env` file as `VITE_GOOGLE_APP_SCRIPT_URL`.

**Note**: If you update the code, remember to deploy as a **New Version**.
