
type QuestionProps = {
    curQuestion: string,
    questionNum: number,
}

function Question({ curQuestion, questionNum }: QuestionProps) {
    return <p className="font-semibold text-2xl">Q.{questionNum + 1} {curQuestion}</p>
}

export default Question;