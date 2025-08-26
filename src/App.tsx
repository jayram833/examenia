import { useCallback, useState } from "react"
import { questions } from "./assets/questions"
import Button from "./components/Button";
import Options from "./components/Options";
import Question from "./components/Question";
import Chart from "./components/Chart";

type UserAnswer = {
  questionNumber: number,
  selectedAnswer: string,
  correctAnswer: string,
  isCorrect: boolean
}

function App() {
  const [data, setData] = useState(questions);
  const [questionNum, setQuestionNum] = useState(0);
  const [selected, setSelected] = useState("");
  const [ended, setEnded] = useState(false);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [chartData, setChartData] = useState<number[]>([]);

  const handlePrev = useCallback(function () {
    if (questionNum > 0) {
      setQuestionNum(questionNum - 1);
    }
  }, [])


  const handleNext = useCallback(function () {
    if (questionNum < data.length - 1) {
      setQuestionNum(questionNum + 1);
    }
  }, [])


  const handleSave = useCallback(function () {
    if (!selected) return;
    const newAnswer: UserAnswer = {
      questionNumber: questionNum,
      selectedAnswer: selected,
      correctAnswer: data[questionNum].answer,
      isCorrect: data[questionNum].answer === selected,
    };

    setUserAnswers((prev) => {
      const filtered = prev.filter((ans) => ans.questionNumber !== questionNum);
      return [...filtered, newAnswer];
    });
  }, [])

  function handleEnd() {
    setEnded(true);

    const correct = userAnswers.filter((ans) => ans.isCorrect).length;
    const incorrect = userAnswers.filter((ans) => !ans.isCorrect).length;
    const unattempted = data.length - (correct + incorrect);

    setChartData([correct, incorrect, unattempted]);
  }

  function handleChange(choice: string) {
    setSelected(choice);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center dark:bg-neutral-950 bg-white text-gray-900 dark:text-gray-100 px-4">
      {!ended ? (
        <div className="w-full max-w-2xl dark:bg-neutral-900 bg-gray-100 rounded-lg shadow-lg p-8 space-y-6">
          <h1 className="text-4xl text-center font-semibold">Examenia</h1>

          <div className="space-y-4">
            <Question
              curQuestion={data[questionNum].question}
              questionNum={questionNum}
            />
            <Options
              options={data[questionNum].options}
              selected={selected}
              onChange={handleChange}
            />
          </div>

          <div className="flex gap-10">
            <Button label="Prev" onClick={handlePrev} />
            <Button label="Save" onClick={handleSave} />
            {questionNum === data.length - 1 ? (
              <Button label="Submit" onClick={handleEnd} />
            ) : (
              <Button label="Next" onClick={handleNext} />
            )}
          </div>
        </div>
      ) : (
        <Chart chartData={chartData} />
      )}
    </div>
  );
}

export default App;
