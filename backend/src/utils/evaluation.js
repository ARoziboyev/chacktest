export const calculateGrade = (percentage, gradingScale = null) => {
  const scale = gradingScale || {
    'A+': { min: 95, max: 100 },
    'A': { min: 90, max: 94 },
    'B+': { min: 85, max: 89 },
    'B': { min: 80, max: 84 },
    'C+': { min: 75, max: 79 },
    'C': { min: 70, max: 74 },
    'D': { min: 60, max: 69 },
    'F': { min: 0, max: 59 }
  };

  for (const [grade, range] of Object.entries(scale)) {
    if (percentage >= range.min && percentage <= range.max) {
      return grade;
    }
  }
  return 'F';
};

export const evaluateAnswers = (studentAnswers, correctAnswers, questionTypes = null) => {
  const results = {
    correct: 0,
    incorrect: 0,
    missing: 0,
    details: []
  };

  const totalQuestions = correctAnswers.length;

  correctAnswers.forEach((correctAnswer, index) => {
    const studentAnswer = studentAnswers[index];
    const detail = {
      questionIndex: index + 1,
      correct: correctAnswer,
      student: studentAnswer,
      isCorrect: false,
      status: 'missing'
    };

    if (studentAnswer === undefined || studentAnswer === null || studentAnswer === '') {
      results.missing++;
      detail.status = 'missing';
    } else if (studentAnswer.toString().toLowerCase() === correctAnswer.toString().toLowerCase()) {
      results.correct++;
      detail.isCorrect = true;
      detail.status = 'correct';
    } else {
      results.incorrect++;
      detail.status = 'incorrect';
    }

    results.details.push(detail);
  });

  const percentage = totalQuestions > 0 ? (results.correct / totalQuestions) * 100 : 0;
  const grade = calculateGrade(percentage);

  return {
    ...results,
    percentage: Math.round(percentage * 100) / 100,
    grade,
    totalQuestions,
    score: `${results.correct}/${totalQuestions}`
  };
};
