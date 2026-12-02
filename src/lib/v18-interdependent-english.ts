import { v8Items, type V8Row } from "./v8-items";

/**
 * Round 12 of realism v18, reviewed as standard. The subgroup reversal and the repaired
 * dating interval require comparison, but the closest traps still lose on unsupported claims
 * or direct contradictions. The songbird comparison and cross-text alternative remain routine.
 * The hide-each-finding check does not establish advanced demand for these four items.
 */
const INFER = "Which choice most logically completes the text?";

const rows: V8Row[] = [
  [
    "inference",
    "s",
    "In the year after a community college began offering free tutoring to every student in its introductory statistics course, the share of students who passed the course fell from 71 percent to 66 percent. Some faculty members concluded that the tutoring had been a waste of money. A review by the dean’s office then sorted the students by whether they were attending college for the first time or returning after earlier coursework. Among first-time students, the pass rate rose from 52 to 57 percent; among returning students, it rose from 80 to 84 percent. That same year, a new state grant sharply increased the number of first-time students at the college, and for the first time they made up most of the course’s enrollment. These findings suggest that the decline in the overall pass rate ___",
    INFER,
    "more likely reflects a change in which students took the course than a failure of the tutoring to help the students in it.",
    "was caused by the state grant, which brought in students who were less prepared and less willing to seek out the tutoring.",
    "indicates that the tutoring lowered the chances of passing for many students who would otherwise have passed the course.",
    "occurred mainly because returning students, who had passed at high rates before, made less use of tutoring than others did.",
    "Pass rates rose within both groups while enrollment shifted toward the lower-passing group, explaining the overall decline. These observational rates do not establish tutoring’s causal effect on any individual. Reduced willingness to seek tutoring is unshown.",
  ],
  [
    "inference",
    "s",
    "A portrait long credited to the painter Anna Verbeek, who died in 1841, has puzzled the curators of the museum that owns it. Verbeek trained several students, one of whom, Jan Hollis, went on painting portraits in her manner until about 1870. Beginning in the 1890s, commercial studios also produced copies of her most admired works for sale. A recent analysis found that the canvas on which the portrait is painted was woven on a type of power loom that came into use in the region only in the late 1840s. A securely dated photograph taken in 1871 shows the portrait with all the painted details it has today. Taken together, these findings suggest that the portrait ___",
    INFER,
    "was probably painted within about three decades after Verbeek’s death, possibly by one of the students she trained.",
    "was painted by Verbeek late in her life and then retouched by one of her students some years after her death.",
    "is one of the copies of Verbeek’s most admired works that commercial studios made in the decades after her death.",
    "was painted by Hollis while he was still a student working alongside Verbeek in her studio, before she died.",
    "The canvas rules out painting during Verbeek’s lifetime. The 1871 photograph establishes that the finished portrait already existed before the commercial studios began making copies in the 1890s. The late 1840s–1871 interval fits a student’s later work, but does not identify the painter.",
  ],
  [
    "evidence-text",
    "s",
    "In a songbird species found on two neighboring islands, males on the northern island end their song with a rapid trill, while males on the southern island do not. Biologist Keiko Tan argues that the difference is learned from other birds rather than inherited. Others have proposed that the two populations differ genetically in a way that shapes their songs. Each year some young birds cross from one island to the other, some before and some after their first spring. Earlier studies of the species established that a young male’s song becomes fixed during his first spring and does not change afterward; these studies did not establish whether the song’s trill is inherited or learned from nearby adults.",
    "Which finding, if true, would most directly support Tan’s argument?",
    "Males that hatched on the northern island and crossed to the southern island before their first spring sang without a trill.",
    "Males that hatched on the northern island and crossed to the southern island after their first spring sang with a trill.",
    "Young males from northern-island eggs, raised in a laboratory with recordings of northern songs, sang songs with a trill.",
    "Young males on both islands produced the same simple calls as hatchlings, before they had memorized any song at all.",
    "A northern-hatched male adopting the southern song after moving before its song becomes fixed favors local learning over an inherited island difference. Retaining the northern song after a later move, or hearing northern songs in a laboratory, fits either account; shared hatchling calls do not explain adult song.",
  ],
  [
    "cross-text",
    "s",
    "Text 1\nAfter wolves returned to a mountain park, willows along its streams began to recover from decades of heavy browsing by elk. Ecologist Daniel Price argues that elk, wary of wolves, began to avoid streamside areas where they could easily be ambushed. As evidence, he notes that willows recovered most in narrow valleys, where steep slopes make escape difficult, and least in broad, open valleys.\n\nText 2\nEcologist Marta Ruiz tracked elk fitted with GPS collars for ten years. Collared elk that survived used streamside areas in narrow valleys as often after the wolves returned as they had before. Wolves, she found, killed elk far more often in narrow valleys than in broad ones.",
    "Based on the texts, how would Ruiz (Text 2) most likely respond to the evidence about valleys presented in Text 1?",
    "She would say that it more likely reflects wolves killing more of the elk in narrow valleys than elk avoiding those valleys.",
    "She would agree that wolves made elk wary of narrow valleys but add that many elk were also killed by wolves in those valleys.",
    "She would say that it more likely reflects differences among the valleys themselves than anything that the wolves did there.",
    "She would say that it shows that wolves hunted mostly in narrow valleys because the willows there gave them better cover.",
    "Unchanged valley use among surviving collared elk weakens the proposed avoidance explanation, while more kills in narrow valleys support a mortality-based alternative for the willow pattern. Survivor data do not prove that every elk’s behavior was unchanged; neither a non-wolf cause nor better willow cover is established.",
  ],
];

export const V18_INTERDEPENDENT_ENGLISH = v8Items("interdependent", rows, "v18");
