function Results(props) {

  function getScore() {
    let finalScore = 0;

props.userAnswers.forEach((answer, index) => {
    if(answer === props.questionBank[index].answer){
        finalScore ++;
    }
});

    return finalScore;
  }

  const score = getScore();

  return (
    <div>
      <h2>Quiz Completed</h2>
      <p style={{ textAlign: "center" }}>
        Your Score: {score}/{props.questionBank.length}
      </p>
      <button className="restart-button" onClick={props.restartQuiz}>Restart Quiz</button>
    </div>
  );
}

export default Results;
