import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Brain, Target } from "lucide-react";
export function HomeTrainingStrip() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="lab-eyebrow text-tomato">A better way to come back</span>
          <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
            Your answers should lead somewhere.
          </h2>
        </div>
        <Link
          to="/training"
          className="inline-flex items-center gap-2 text-xs font-semibold text-tomato"
        >
          Find today’s useful work
          <ArrowRight size={14} />
        </Link>
      </div>
      <div className="lab-connected-tools">
        <Link to="/training" className="group">
          <Target size={23} />
          <span className="lab-eyebrow mt-5 block">01 / Train</span>
          <h3 className="mt-3 font-display text-2xl">A session that fits you.</h3>
          <p className="mt-3 text-sm leading-7">
            Fresh questions, a useful focus, and a confidence check that catches correct guesses.
          </p>
          <span className="mt-6 flex items-center justify-between text-xs font-semibold">
            Enter the Training Room
            <ArrowRight size={15} />
          </span>
        </Link>
        <Link to="/question-bank" className="group">
          <BookOpen size={23} />
          <span className="lab-eyebrow mt-5 block">02 / Explore</span>
          <h3 className="mt-3 font-display text-2xl">Make your own collection.</h3>
          <p className="mt-3 text-sm leading-7">
            Search a skill, save a tricky example, and put your own Reading & Writing or Math drill
            together.
          </p>
          <span className="mt-6 flex items-center justify-between text-xs font-semibold">
            Open the Question Bank
            <ArrowRight size={15} />
          </span>
        </Link>
        <Link to="/revision" className="group">
          <Brain size={23} />
          <span className="lab-eyebrow mt-5 block">03 / Remember</span>
          <h3 className="mt-3 font-display text-2xl">Make a mistake useful.</h3>
          <p className="mt-3 text-sm leading-7">
            Recall your answer before the explanation. Write your rule, then return at growing
            intervals.
          </p>
          <span className="mt-6 flex items-center justify-between text-xs font-semibold">
            Build lasting recall
            <ArrowRight size={15} />
          </span>
        </Link>
      </div>
    </section>
  );
}
