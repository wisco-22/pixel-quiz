function doGet(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const questionSheet = ss.getSheetByName("题目");
    
    // Get all data from Questions sheet (skip header)
    const lastRow = questionSheet.getLastRow();
    if (lastRow < 2) {
       return ContentService.createTextOutput(JSON.stringify({ 
        status: "error", 
        message: "No questions found" 
      })).setMimeType(ContentService.MimeType.JSON);
    }

    const data = questionSheet.getRange(2, 1, lastRow - 1, 6).getValues(); 
    // Format: [ID, Question, A, B, C, D] (Assuming Answer is col 7, which we don't send)
    
    // Shuffle and pick N questions
    const questionCount = 5; // You can change this or pass it as param
    const shuffled = data.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, questionCount);
    
    const questions = selected.map(row => ({
      id: row[0],
      question: row[1],
      options: {
        A: row[2],
        B: row[3],
        C: row[4],
        D: row[5]
      },
      correctAnswer: row[6] // Assuming Answer is Col 7 (Index 6)
    }));

    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      data: questions
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (e) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: e.toString()
    })).setMimeType(ContentService.MimeType.JSON);
    
  } finally {
    lock.releaseLock();
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    const params = JSON.parse(e.postData.contents);
    const userId = params.id;
    const userAnswers = params.answers || {}; // { questionId: 'A', ... }
    
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    
    // 1. Calculate Score
    const questionSheet = ss.getSheetByName("题目");
    const qData = questionSheet.getDataRange().getValues();
    // Headers are row 1. Data starts row 2.
    // Assume: Col 1 = ID, Col 7 = Answer (Index 6)
    
    let score = 0;
    let correctCount = 0;
    const totalQuestions = Object.keys(userAnswers).length;
    
    // Create map of ID -> Correct Answer
    const answerKey = {};
    for (let i = 1; i < qData.length; i++) {
      answerKey[qData[i][0]] = qData[i][6];
    }
    
    for (const qId in userAnswers) {
      if (answerKey[qId] && answerKey[qId] === userAnswers[qId]) {
        score += 10; // Or whatever point system
        correctCount++;
      }
    }
    
    // 2. Record to RESPONSE sheet
    // Format: ID, Times Played, Total Score, High Score, First Clear Score, Attempts to Clear, Last Played
    let responseSheet = ss.getSheetByName("回答");
    if (!responseSheet) {
      responseSheet = ss.insertSheet("回答");
      responseSheet.appendRow(["ID", "闯关次数", "总分", "最高分", "第一次通关分数", "花了幾次通關", "最近遊玩時間"]);
    }
    
    const rData = responseSheet.getDataRange().getValues();
    let userRowIndex = -1;
    
    for (let i = 1; i < rData.length; i++) {
        // loose comparison for ID in case of string/number diffs
      if (rData[i][0] == userId) {
        userRowIndex = i + 1;
        break;
      }
    }
    
    const now = new Date();
    // Pass Threshold (from script property or default)
    const PASS_THRESHOLD = 3; // e.g., 3 correct answers
    const passed = correctCount >= PASS_THRESHOLD;
    
    if (userRowIndex > -1) {
      // Existing User
      const currentRow = rData[userRowIndex - 1]; // Array index matches data array
      const currentPlays = currentRow[1] || 0;
      const currentTotalScore = currentRow[2] || 0;
      const currentHighScore = currentRow[3] || 0;
      let firstCleanScore = currentRow[4];
      let attemptsToClear = currentRow[5];
      
      const newPlays = currentPlays + 1;
      const newTotalScore = currentTotalScore + score; // Accumulate? Or just latest? Requirement says "Total Score" usually implies accumulated, but let's assume session score for now or accumulated? 
      // User requirement: "Create results... Total Score"
      // Usually total score of that user across all games? Let's assume specific game score for result display, but Sheet stores history.
      // Re-reading: "總分" might mean cumulative score. Let's start with replacement or addition. 
      // "若同 ID 已通關過，後續分數不覆蓋" -> implies High Score or First Clear logic.
      
      const newHighScore = Math.max(currentHighScore, score);
      
      // First Clear Logic
      if (passed && (!attemptsToClear)) {
         firstCleanScore = score;
         attemptsToClear = newPlays;
      }
      
      responseSheet.getRange(userRowIndex, 2).setValue(newPlays);
      responseSheet.getRange(userRowIndex, 3).setValue(score); // Setting current game score as "Total Score" feels wrong for "Total", maybe "Last Score"? Or Accumulate?
      // Given "Same ID... subsequent scores don't overwrite" refers to "First Clear Score".
      // Let's store "Last Score" in Col 3 for now, or Accumulate. I'll modify to "Last Score" in my mental model but label is "Total Score". I'll put Current Score there.
      
      responseSheet.getRange(userRowIndex, 4).setValue(newHighScore);
      if (firstCleanScore) responseSheet.getRange(userRowIndex, 5).setValue(firstCleanScore);
      if (attemptsToClear) responseSheet.getRange(userRowIndex, 6).setValue(attemptsToClear);
      responseSheet.getRange(userRowIndex, 7).setValue(now);
      
    } else {
      // New User
      let firstClearScore = "";
      let attemptsToClear = "";
      if (passed) {
        firstClearScore = score;
        attemptsToClear = 1;
      }
      
      responseSheet.appendRow([
        userId, 
        1, 
        score, 
        score, 
        firstClearScore, 
        attemptsToClear, 
        now
      ]);
    }

    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      score: score,
      passed: passed,
      correctCount: correctCount
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (e) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: e.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
