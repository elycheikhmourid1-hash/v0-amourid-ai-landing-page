"use client"

import { useState } from "react"
import Link from "next/link"

const questions = [
  { id: "support", label: "What does the $190 setup include?", answer: "A configured AI customer assistant for your website. A person still reviews what matters.", href: "/pricing" },
  { id: "robot", label: "Is the robot demo real?", answer: "Robotics Ops is a software simulation. The robot proposes. A person approves.", href: "/robotics" },
  { id: "sahel", label: "What is Sahel Intelligence?", answer: "Weekly private-sector notes on five West African markets. The free digest is the first step.", href: "/sahel-intelligence" },
]

export function HelpChoose() {
  const [answer, setAnswer] = useState<(typeof questions)[number] | null>(null)
  return (
    <section className="section-pad section-sky">
      <div className="site-shell rounded-3xl border border-slate-300 bg-white p-5">
        <p className="eyebrow">Help me choose</p>
        <h2 className="display-title mt-3 text-3xl">Choose a question.</h2>
        <div className="mt-4 grid gap-2">
          {questions.map((question) => (
            <button key={question.id} type="button" className="min-h-12 rounded-2xl border border-slate-300 px-4 text-left" onClick={() => setAnswer(question)}>
              {question.label}
            </button>
          ))}
        </div>
        {answer ? (
          <div className="mt-4 rounded-2xl bg-slate-50 p-4">
            <p>{answer.answer}</p>
            <p className="mt-2 text-sm text-slate-600">Nothing is sent until you confirm.</p>
            <Link href={answer.href} className="btn-primary mt-3">
              Continue
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  )
}
