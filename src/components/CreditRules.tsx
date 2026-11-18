export function CreditRules() {
  return (
    <section className="teacher-panel my-7" aria-labelledby="credit-rules">
      <span className="lab-eyebrow text-moss">Know what you earn</span>
      <h2 id="credit-rules" className="mt-3 font-display text-2xl">
        Your exam credit guide.
      </h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line">
              <th className="py-3 pr-4">Activity</th>
              <th className="py-3 pr-4">Per correct answer</th>
              <th className="py-3">Maximum</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Full-length practice exam", "1", "75"],
              ["English or Math section exam", "1", "40"],
              ["Competitive full-length exam", "1", "75 + 5 friend-win bonus"],
              ["Question Rain · 5–20 minutes", "1", "20 + 2 friend-win bonus"],
            ].map((row) => (
              <tr key={row[0]} className="border-b border-line">
                <th className="py-3 pr-4 font-medium">{row[0]}</th>
                <td className="py-3 pr-4">{row[1]}</td>
                <td className="py-3">{row[2]} credits</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs leading-6 text-muted-foreground">
        Student accounts only. Free and Pro exams earn the same credits. All practice and
        competition awards share a 100-credit limit per rolling 24 hours. A saved exam result pays
        once. Solo games have no win bonus; friend ties split the bonus. Zero-correct games have no
        win bonus. Rank uses lifetime earned credits, so spending rewards does not lower it.
      </p>
    </section>
  );
}
