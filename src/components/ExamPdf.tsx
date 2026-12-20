import { renderToStaticMarkup } from "react-dom/server";
import { GeometryDiagram } from "./GeometryDiagram";
import { ExamFigureView } from "./ExamFigureView";
import { formatMathNotation } from "./MathNotation";
import {
  advanceExam,
  createFreeExam,
  createFreshExam,
  prepareRealisticExam,
  type ExamMode,
} from "@/lib/exam-engine";

export function printExam(
  popup: Window,
  title: string,
  mode: ExamMode,
  paper: number,
  fresh: boolean,
) {
  let exam = prepareRealisticExam(
    fresh ? createFreshExam(paper, 0) : createFreeExam(mode, paper, 0),
  );
  while (exam.stage < 5) exam = advanceExam(exam, 0);
  const content = renderToStaticMarkup(
    <main>
      <h1>{title}</h1>
      <p>Preplira practice paper Â· Choose Save as PDF in the print dialog.</p>
      {Object.entries(exam.modules).map(([stage, questions]) => (
        <section key={stage}>
          <h2>
            {Number(stage) < 2 ? "Reading & Writing" : "Math"} Â· Module{" "}
            {Number(stage) === 0 || Number(stage) === 3 ? 1 : 2}
          </h2>
          {questions.map((q, i) => (
            <article key={q.id}>
              <h3>Question {i + 1}</h3>
              {q.artwork ? (
                <img src={q.artwork} alt={q.prompt} />
              ) : (
                <>
                  {q.passage && (
                    <p className="passage">
                      {q.underlinedText && q.passage.includes(q.underlinedText)
                        ? q.passage.split(q.underlinedText).map((part, index) => (
                            <span key={index}>
                              {index > 0 && <u>{formatMathNotation(q.underlinedText!)}</u>}
                              {formatMathNotation(part)}
                            </span>
                          ))
                        : formatMathNotation(q.passage)}
                    </p>
                  )}
                  <GeometryDiagram question={q} />
                  <p>{formatMathNotation(q.prompt)}</p>
                </>
              )}
              {q.input === "choice" ? (
                <ol type="A">
                  {q.choices.map((choice, index) => (
                    <li key={index}>
                      {formatMathNotation(choice)}
                      {q.choiceFigures?.[index] && (
                        <ExamFigureView figure={q.choiceFigures[index]!} />
                      )}
                    </li>
                  ))}
                </ol>
              ) : (
                <p>Answer ____________________</p>
              )}
            </article>
          ))}
        </section>
      ))}
    </main>,
  );
  const doc = popup.document;
  doc.title = title;
  doc.body.innerHTML = content;
  const styles = doc.createElement("style");
  styles.textContent = `@page{size:A4;margin:18mm}body{font:12pt Georgia,serif;color:#111;background:white;margin:24px auto;max-width:760px}h1,h2,h3{font-family:Arial,sans-serif}h2{break-before:page}article{margin-bottom:30px;break-inside:avoid}p{white-space:pre-wrap;line-height:1.55}li{padding:5px 0;white-space:pre-wrap}svg,img{max-width:100%;max-height:320px}svg{display:block;margin:12px auto}button{padding:12px;cursor:pointer}.math-fraction{display:inline-flex;vertical-align:middle;flex-direction:column;text-align:center}.math-fraction-top{border-bottom:1px solid}.math-fraction-separator{font-size:0;position:absolute}.math-radical{display:inline-flex;align-items:baseline}.math-radical::before{content:"√"}.math-radicand{border-top:1px solid}.text-\\[0px\\]{font-size:0}@media print{button{display:none}body{margin:0;max-width:none}}`;
  doc.head.append(styles);
  const button = doc.createElement("button");
  button.textContent = "Print / Save as PDF";
  button.onclick = () => popup.print();
  doc.body.prepend(button);
  Promise.all([...doc.images].map((img) => img.decode().catch(() => undefined)))
    .then(() => doc.fonts.ready)
    .then(() => {
      if (!popup.closed) popup.print();
    });
}
