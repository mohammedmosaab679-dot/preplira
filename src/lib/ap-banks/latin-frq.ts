import type { ApBank, ApFrq } from "../ap-forms";

/*
 * AP Latin Section II: each question gives a short public-domain Latin passage (Pliny the Younger,
 * Vergil, Caesar, Cicero, Catullus, Ovid) with glosses, and asks for a translation scored in three
 * segments, a grammar or syntax question, and an analysis question about style or meaning. Five
 * points per question. Macrons are omitted. The glosses, questions, guides and samples are original.
 */

type Row = [
  id: string,
  title: string,
  gloss: string,
  latin: string[],
  sample: string,
  chunks: [string, string, string],
  gram: [prompt: string, guide: string, sample: string],
  analysis: [prompt: string, guide: string, sample: string],
];

const ROWS: Row[] = [
  [
    "pliny-fleet",
    "Pliny, Letters 6.16: the commander at Misenum",
    "classis, -is f., fleet; Misenum, -i n., a naval base; praesens, present in person.",
    ["Erat Miseni classemque imperio praesens regebat."],
    "He was at Misenum and was commanding the fleet in person, by his authority.",
    [
      "renders Erat Miseni as he was at Misenum, recognizing the locative",
      "renders classemque regebat as and he was commanding the fleet, with classem as the object",
      "renders imperio praesens as by authority and in person, or equivalent",
    ],
    [
      "Identify the case of Miseni and explain how you know.",
      "Miseni is a locative, shown by the town name in -i answering where he was.",
      "Miseni is a locative, because a town name with this ending says where, so he was at Misenum.",
    ],
    [
      "What does the phrase imperio praesens add to the description of the commander?",
      "States that it shows his personal and direct control of the fleet.",
      "It shows that he commanded the fleet directly and in person, not from a distance.",
    ],
  ],
  [
    "pliny-sandals",
    "Pliny, Letters 6.16: a view of the wonder",
    "solea, -ae f., sandal; ascendo, climb; miraculum, -i n., marvel; conspicio, see.",
    ["Poscit soleas, ascendit locum ex quo maxime miraculum illud conspici poterat."],
    "He called for his sandals and climbed to a place from which that marvel could best be seen.",
    [
      "renders Poscit soleas, ascendit locum as he asks for his sandals and climbs a place",
      "renders ex quo as from which, with quo agreeing with locum",
      "renders maxime miraculum illud conspici poterat as that marvel could best be seen, with the passive infinitive",
    ],
    [
      "Identify the antecedent of quo and the form of conspici.",
      "States locum as the antecedent and conspici as a present passive infinitive.",
      "The antecedent of quo is locum, and conspici is a present passive infinitive completing poterat.",
    ],
    [
      "What does the speed of the two verbs Poscit and ascendit suggest about the elder Pliny?",
      "States that it suggests he acts quickly and eagerly, drawn to observe the phenomenon.",
      "The short, unconnected verbs show a man who acts at once, eager to observe the marvel.",
    ],
  ],
  [
    "pliny-pine",
    "Pliny, Letters 6.16: the pine-shaped cloud",
    "oriebatur, was rising; similitudo, -inis f., likeness; expressit, would portray; pinus, -us f., pine.",
    ["Nubes oriebatur, cuius similitudinem et formam non alia magis arbor quam pinus expresserit."],
    "A cloud was rising, whose likeness and shape no other tree would portray more than a pine.",
    [
      "renders Nubes oriebatur as a cloud was rising, with the imperfect",
      "renders cuius similitudinem et formam as whose likeness and shape, with cuius referring to nubes",
      "renders non alia magis arbor quam pinus expresserit as no other tree would portray it more than a pine",
    ],
    [
      "Explain the mood of expresserit.",
      "Identifies a perfect subjunctive in a potential sense, would portray.",
      "Expresserit is a perfect subjunctive used as a potential, meaning would portray.",
    ],
    [
      "Why does Pliny compare the cloud to a pine rather than describing it directly?",
      "States that a familiar tree lets readers who did not see it picture the shape.",
      "A familiar tree helps readers who never saw the cloud picture a tall trunk with a spreading top.",
    ],
  ],
  [
    "pliny-ashfall",
    "Pliny, Letters 6.16: ash on the ships",
    "cinis, -eris m., ash; incido, fall on; accedo, approach; calidus, hot; densus, thick.",
    ["Iam navibus cinis incidebat, quo propius accederent, calidior et densior."],
    "Ash was now falling on the ships, hotter and thicker the closer they approached.",
    [
      "renders Iam navibus cinis incidebat as ash was now falling on the ships, with navibus as a dative",
      "renders quo propius accederent as the closer they approached, with quo plus a comparative",
      "renders calidior et densior as hotter and thicker, with both comparatives agreeing with cinis",
    ],
    [
      "Explain the use of quo with propius.",
      "States that quo is an ablative of degree of difference with a comparative, setting up a correlation.",
      "Quo is an ablative of degree of difference with the comparative propius, so the closer they came the hotter it was.",
    ],
    [
      "How does the sentence convey increasing danger?",
      "States that the comparatives and the repeated closeness show danger growing as they approach.",
      "The comparatives calidior and densior show the ash worsening with each step nearer, so danger mounts.",
    ],
  ],
  [
    "pliny-fortes",
    "Pliny, Letters 6.16: boldness",
    "cunctor, hesitate; flecto, turn; gubernator, helmsman; moneo, advise; peto, make for.",
    [
      "Cunctatus paulum an retro flecteret, gubernatori monenti “Fortes” inquit “fortuna iuvat: Pomponianum pete.”",
    ],
    "Having hesitated a little whether to turn back, he said to the helmsman who was advising it, “Fortune helps the brave: make for Pomponianus.”",
    [
      "renders Cunctatus paulum an retro flecteret as having hesitated a little whether he should turn back",
      "renders gubernatori monenti as to the helmsman advising, with the dative participle",
      "renders Fortes fortuna iuvat as fortune helps the brave, with fortes as object",
    ],
    [
      "Identify the construction of an retro flecteret.",
      "Identifies an indirect question with the imperfect subjunctive.",
      "It is an indirect question, with the imperfect subjunctive flecteret, whether he should turn back.",
    ],
    [
      "What does the saying Fortes fortuna iuvat show about the elder Pliny?",
      "States that it shows his boldness and willingness to accept risk.",
      "It shows a bold man who rejects the helmsman’s caution and chooses to sail toward danger.",
    ],
  ],
  [
    "pliny-darkness",
    "Pliny, Letters 6.20: pursued by darkness",
    "caligo, -inis f., thick darkness; tergum, -i n., back; torrens, -ntis m., torrent; infundo, pour over.",
    ["Respicio: densa caligo tergis imminebat, quae nos torrentis modo infusa terrae sequebatur."],
    "I look back: a thick darkness was hanging over our backs, which, poured over the land like a torrent, was following us.",
    [
      "renders Respicio: densa caligo as I look back: a thick darkness",
      "renders tergis imminebat as was hanging over our backs, with tergis as a dative",
      "renders quae nos torrentis modo infusa terrae sequebatur as which, poured over the land like a torrent, followed us",
    ],
    [
      "Identify the case and use of torrentis modo.",
      "Identifies modo as ablative of manner with a genitive, in the manner of a torrent.",
      "Modo is an ablative of modus with the genitive torrentis, so it means in the manner of a torrent.",
    ],
    [
      "How does the simile of a torrent shape the reader’s picture of the darkness?",
      "States that it makes the darkness seem to pour and chase like flowing water.",
      "The torrent makes the darkness seem to pour across the land and chase them with force.",
    ],
  ],
  [
    "pliny-night",
    "Pliny, Letters 6.20: night in a closed room",
    "consido, settle; inlunis, moonless; nubilus, cloudy; clausus, closed; exstinguo, put out.",
    [
      "Vix consideramus, et nox, non qualis inlunis aut nubila, sed qualis in locis clausis lumine exstincto.",
    ],
    "We had scarcely stopped, and night came, not like a moonless or cloudy one, but like one in closed places when the light has been put out.",
    [
      "renders Vix consideramus, et nox as we had hardly settled when night came, or equivalent",
      "renders non qualis inlunis aut nubila as not like a moonless or cloudy one",
      "renders sed qualis in locis clausis lumine exstincto as but like one in closed places with the light put out",
    ],
    [
      "Identify the construction of lumine exstincto.",
      "Identifies an ablative absolute, the light having been put out.",
      "Lumine exstincto is an ablative absolute, meaning with the light having been put out.",
    ],
    [
      "What effect does the comparison with a closed room have?",
      "States that it conveys total, enclosing darkness beyond ordinary night.",
      "It makes the dark total and enclosing, much worse than a normal night with no moon.",
    ],
  ],
  [
    "pliny-house",
    "Pliny, Letters 7.27: a house in Athens",
    "spatiosus, spacious; capax, roomy; infamis, notorious; pestilens, unhealthy.",
    ["Erat Athenis spatiosa et capax domus, sed infamis et pestilens."],
    "There was in Athens a spacious and roomy house, but it was notorious and unhealthy.",
    [
      "renders Erat Athenis as there was in Athens, recognizing the ablative of place",
      "renders spatiosa et capax domus as a spacious and roomy house",
      "renders sed infamis et pestilens as but notorious and unhealthy",
    ],
    [
      "Explain the form Athenis.",
      "Identifies an ablative plural of a plural town name used for place where.",
      "Athenis is an ablative plural, a plural town name used to say where, so at Athens.",
    ],
    [
      "How does sed change the direction of the sentence?",
      "States that it turns from attractive features to a sinister reputation.",
      "Sed turns the description from the house’s good features to its bad reputation, preparing the ghost story.",
    ],
  ],
  [
    "pliny-ghost",
    "Pliny, Letters 7.27: the apparition",
    "idolon, -i n., apparition; macies, -ei f., thinness; squalor, -oris m., filth; compes, -edis f., fetter; catena, -ae f., chain.",
    ["Mox adparebat idolon, senex macie et squalore confectus, promissa barba, horrenti capillo."],
    "Soon an apparition appeared, an old man worn out by thinness and filth, with a long beard and bristling hair.",
    [
      "renders Mox adparebat idolon as soon an apparition appeared, with the imperfect",
      "renders senex macie et squalore confectus as an old man worn out by thinness and filth",
      "renders promissa barba, horrenti capillo as with a long beard and bristling hair",
    ],
    [
      "Explain the case and use of macie et squalore.",
      "Identifies ablatives of cause or means with confectus.",
      "Macie and squalore are ablatives of cause or means with the participle confectus, worn out by.",
    ],
    [
      "What impression of the ghost does the detail in this sentence create?",
      "States that it suggests a suffering, long-neglected prisoner.",
      "The thinness, filth and bristling hair suggest someone who suffered long in neglect, making him pitiable and frightening.",
    ],
  ],
  [
    "pliny-trajan-custom",
    "Pliny, Letters 10.96: reporting to the emperor",
    "sollemnis, customary; refero, refer; dubito, be uncertain; domine, sir.",
    ["Sollemne est mihi, domine, omnia, de quibus dubito, ad te referre."],
    "It is my custom, sir, to refer to you everything about which I am in doubt.",
    [
      "renders Sollemne est mihi as it is my custom, with mihi as a dative",
      "renders omnia, de quibus dubito as everything about which I am in doubt",
      "renders ad te referre as to refer to you, with the infinitive as the subject",
    ],
    [
      "Explain how the infinitive referre functions.",
      "States that referre is the subject of est, with sollemne as the predicate.",
      "Referre is an infinitive acting as the subject of est, and sollemne is the predicate adjective.",
    ],
    [
      "What does this sentence reveal about Pliny’s attitude to the emperor?",
      "States that it shows deference and a habit of seeking imperial guidance.",
      "It shows respect and deference, since he regularly asks the emperor to settle his doubts.",
    ],
  ],
  [
    "pliny-trajan-question",
    "Pliny, Letters 10.96: who can guide me?",
    "cunctatio, -onis f., hesitation; instruo, instruct; ignorantia, -ae f., ignorance; rego, guide.",
    ["Quis enim potest melius vel cunctationem meam regere vel ignorantiam instruere?"],
    "For who can better either guide my hesitation or instruct my ignorance?",
    [
      "renders Quis enim potest melius as for who can better",
      "renders vel cunctationem meam regere as either guide my hesitation, with vel correlated",
      "renders vel ignorantiam instruere as or instruct my ignorance",
    ],
    [
      "Identify the type of question and explain the infinitives.",
      "Identifies a rhetorical question and the infinitives as complementary to potest.",
      "It is a rhetorical question, and regere and instruere are complementary infinitives with potest.",
    ],
    [
      "Why might Pliny put this sentence as a question?",
      "States that the question implies that only the emperor can guide him, which flatters Trajan.",
      "The question implies the answer that nobody can guide him better than the emperor, which flatters Trajan.",
    ],
  ],
  [
    "aen-proem-lines",
    "Vergil, Aeneid 1.1-3: the hero and his journey",
    "profugus, exiled; Lavinia litora, the shores of Lavinium; iactatus, tossed.",
    [
      "Arma virumque cano, Troiae qui primus ab oris",
      "Italiam, fato profugus, Laviniaque venit",
      "litora, multum ille et terris iactatus et alto",
    ],
    "I sing of arms and the man who first came from the shores of Troy to Italy and the Lavinian shores, exiled by fate, much tossed on land and sea.",
    [
      "renders Arma virumque cano, Troiae qui primus ab oris as I sing of arms and the man who first from the shores of Troy",
      "renders Italiam, fato profugus, Laviniaque venit litora as came to Italy, exiled by fate, and to the Lavinian shores",
      "renders multum ille et terris iactatus et alto as he, much tossed on land and on the deep",
    ],
    [
      "Explain the agreement of Lavinia and litora.",
      "States that Lavinia agrees with litora across the line break, as an example of hyperbaton.",
      "Lavinia agrees with litora, neuter plural accusative, even though they are separated by a line break.",
    ],
    [
      "What effect does the separation of Lavinia from litora produce?",
      "States that it delays the goal and carries the reader forward to Italy.",
      "The delay pulls the reader across the line toward the destination and imitates the long journey.",
    ],
  ],
  [
    "aen-comrades",
    "Vergil, Aeneid 1.198-199: Aeneas rallies his men",
    "socius, -i m., comrade; ignarus, unaware (with gen.); patior, patior, passus, suffer; finis, -is m., end.",
    [
      "O socii (neque enim ignari sumus ante malorum), o passi graviora, dabit deus his quoque finem.",
    ],
    "O comrades (for we are not unaware of earlier troubles), O you who have suffered worse, a god will give an end to these also.",
    [
      "renders O socii (neque enim ignari sumus ante malorum) as O comrades, for we are not ignorant of earlier troubles",
      "renders o passi graviora as O you who have suffered worse things, with passi as a participle of a deponent verb",
      "renders dabit deus his quoque finem as a god will give an end to these also",
    ],
    [
      "Explain the case of malorum.",
      "States that malorum is a genitive depending on the adjective ignari.",
      "Malorum is a genitive because the adjective ignari takes the genitive of the thing known.",
    ],
    [
      "How does Aeneas encourage his men in this sentence?",
      "States that he reminds them of past endurance and promises an end to trouble.",
      "He reminds them that they have survived worse and promises that a god will end this suffering too.",
    ],
  ],
  [
    "aen-forsan",
    "Vergil, Aeneid 1.202-203: remember this one day",
    "revoco, call back; maestus, sad; timor, -oris m., fear; mitto, send away; olim, one day; iuvo, please.",
    ["Revocate animos maestumque timorem mittite; forsan et haec olim meminisse iuvabit."],
    "Call back your courage and send away sad fear; perhaps one day even this it will be pleasant to remember.",
    [
      "renders Revocate animos maestumque timorem mittite as call back your courage and send away sad fear",
      "renders forsan et haec olim as perhaps even these things one day",
      "renders meminisse iuvabit as it will be pleasant to remember, with the infinitive as subject",
    ],
    [
      "Identify the subject of iuvabit.",
      "States that the infinitive meminisse is the subject of the impersonal verb.",
      "The subject of iuvabit is the infinitive meminisse, so remembering will please.",
    ],
    [
      "Describe the arrangement of words in the first clause and its effect.",
      "States that the verbs frame the objects in an ABBA chiasmus, as in a firm command.",
      "The imperatives stand at either end with the objects between them, a chiasmus that gives a balanced, firm command.",
    ],
  ],
  [
    "aen-laocoon-gifts",
    "Vergil, Aeneid 2.48-49: the warning",
    "equus, -i m., horse; credo, trust (with dat.); Teucri, Trojans; Danai, Greeks; fero, bear.",
    ["Equo ne credite, Teucri. Quidquid id est, timeo Danaos et dona ferentis."],
    "Do not trust the horse, Trojans. Whatever it is, I fear the Greeks even when they bring gifts.",
    [
      "renders Equo ne credite, Teucri as do not trust the horse, Trojans, with the dative equo",
      "renders Quidquid id est as whatever it is",
      "renders timeo Danaos et dona ferentis as I fear the Greeks even bearing gifts",
    ],
    [
      "Explain the case of equo and the form credite.",
      "States that equo is a dative after credo and credite is a plural imperative in a prohibition with ne.",
      "Equo is dative because credo takes the dative, and credite is a plural imperative made negative with ne.",
    ],
    [
      "What does the phrase et dona ferentis add to Laocoon’s warning?",
      "States that it shows that a gift from an enemy is a sign of danger.",
      "It adds the idea that even gifts from enemies are dangerous, so the horse is suspect.",
    ],
  ],
  [
    "aen-fama-start",
    "Vergil, Aeneid 4.173-174: Rumor begins",
    "extemplo, at once; Libya, -ae f., North Africa; Fama, -ae f., Rumor; velox, swift.",
    ["Extemplo Libyae magnas it Fama per urbes, Fama, malum qua non aliud velocius ullum."],
    "At once Rumor goes through the great cities of Libya, Rumor, an evil than which none other is swifter.",
    [
      "renders Extemplo Libyae magnas it Fama per urbes as at once Rumor goes through the great cities of Libya",
      "renders Fama, malum as Rumor, an evil, with malum in apposition",
      "renders qua non aliud velocius ullum as than which no other is swifter, with the ablative of comparison",
    ],
    [
      "Explain the case of qua and the degree of velocius.",
      "States that qua is an ablative of comparison and velocius is comparative.",
      "Qua is an ablative of comparison and velocius is a comparative, so none is swifter than Fama.",
    ],
    [
      "What does the repetition of Fama accomplish?",
      "States that it stresses her importance and her speed, with the second naming expanding on her.",
      "The repetition puts weight on Fama and introduces the description, stressing her force.",
    ],
  ],
  [
    "aen-fama-growth",
    "Vergil, Aeneid 4.175-177: Rumor grows",
    "mobilitas, -atis f., quickness; vireo, thrive; adquiro, gain; attollo, raise; auras, breezes; nubila, clouds.",
    [
      "mobilitate viget virisque adquirit eundo,",
      "parva metu primo, mox sese attollit in auras",
      "ingrediturque solo et caput inter nubila condit.",
    ],
    "She thrives on quickness and gains strength by going, small at first through fear, soon she raises herself to the air and walks on the ground and hides her head among the clouds.",
    [
      "renders mobilitate viget virisque adquirit eundo as she thrives on quickness and gains strength by going",
      "renders parva metu primo, mox sese attollit in auras as small at first through fear, soon she raises herself to the air",
      "renders ingrediturque solo et caput inter nubila condit as she walks on the ground and hides her head among the clouds",
    ],
    [
      "Identify the form and use of eundo.",
      "Identifies an ablative gerund expressing means.",
      "Eundo is an ablative gerund of eo, expressing means: by going.",
    ],
    [
      "How do the final images portray Rumor?",
      "States that they show an enormous figure whose feet touch the ground and head the clouds.",
      "She is shown as enormous, with feet on the ground and head in the clouds, so a report can spread everywhere.",
    ],
  ],
  [
    "aen-dido-wound",
    "Vergil, Aeneid 4.1-2: the wound of love",
    "iamdudum, for a long time; saucius, wounded; cura, -ae f., care; alo, feed; vena, -ae f., vein; caecus, hidden.",
    ["At regina gravi iamdudum saucia cura volnus alit venis et caeco carpitur igni."],
    "But the queen, long wounded by heavy care, feeds the wound in her veins and is consumed by a hidden fire.",
    [
      "renders At regina gravi iamdudum saucia cura as but the queen, wounded for a long time by heavy care",
      "renders volnus alit venis as feeds the wound in her veins",
      "renders et caeco carpitur igni as and is consumed by a hidden fire",
    ],
    [
      "Explain the voice of carpitur and the case of igni.",
      "States that carpitur is passive and igni is an ablative of means.",
      "Carpitur is passive, so she is consumed, and igni is an ablative of means.",
    ],
    [
      "What figure of speech is caeco igni and what does it suggest?",
      "Identifies a metaphor for love as a fire burning unseen.",
      "It is a metaphor for love as a hidden fire, a passion that burns inside her without being seen.",
    ],
  ],
  [
    "aen-sibyl-warning",
    "Vergil, Aeneid 6.126-129: the Sibyl’s warning",
    "facilis, easy; descensus, -us m., descent; Avernus, -i m., the entrance to the underworld; revoco, retrace; gradus, -us m., step; evado, escape.",
    [
      "Facilis descensus Averno; noctes atque dies patet atri ianua Ditis;",
      "sed revocare gradum superasque evadere ad auras, hoc opus, hic labor est.",
    ],
    "The descent to Avernus is easy; night and day the door of dark Dis stands open; but to retrace the step and escape to the upper air, this is the task, this the toil.",
    [
      "renders Facilis descensus Averno as the descent to Avernus is easy",
      "renders noctes atque dies patet atri ianua Ditis as night and day the door of dark Dis stands open",
      "renders sed revocare gradum superasque evadere ad auras, hoc opus, hic labor est as but to retrace the step and escape to the upper air, this is the task, this is the toil",
    ],
    [
      "Explain the case of noctes atque dies.",
      "States that it is an accusative of duration of time.",
      "It is an accusative of duration of time, meaning throughout night and day.",
    ],
    [
      "How does sed change the meaning of the speech?",
      "States that it turns from the easy descent to the difficulty of returning, which is the real challenge.",
      "Sed turns from the ease of going down to the real challenge, which is returning to the upper world.",
    ],
  ],
  [
    "aen-rome-rule",
    "Vergil, Aeneid 6.851-853: Rome’s task",
    "memento, remember; rego, rule; mos, moris m., custom; parco, spare; subiectus, subdued; debello, subdue in war; superbus, proud.",
    [
      "Tu regere imperio populos, Romane, memento (hae tibi erunt artes), pacique imponere morem, parcere subiectis et debellare superbos.",
    ],
    "You, Roman, remember to rule peoples with authority (these will be your arts), to impose custom on peace, to spare the subdued and to subdue the proud in war.",
    [
      "renders Tu regere imperio populos, Romane, memento as you, Roman, remember to rule peoples with authority",
      "renders hae tibi erunt artes, pacique imponere morem as these will be your arts, and to impose custom on peace",
      "renders parcere subiectis et debellare superbos as to spare the subdued and to subdue the proud in war",
    ],
    [
      "Explain the case of subiectis and why it follows parcere.",
      "States that subiectis is a dative plural because parcere takes the dative.",
      "Subiectis is a dative plural participle used as a noun, because parcere takes the dative.",
    ],
    [
      "What does the speech identify as the proper work of Rome?",
      "States that it identifies rule, peace and a balance of mercy and force.",
      "It names ruling with authority, imposing order on peace, sparing the defeated and crushing the proud.",
    ],
  ],
  [
    "aen-infandum-grief",
    "Vergil, Aeneid 2.3-5: an unspeakable grief",
    "infandus, unspeakable; renovo, renew; opes, -um f., power; lamentabilis, mournful; eruo, overthrow.",
    [
      "“Infandum, regina, iubes renovare dolorem,",
      "Troianas ut opes et lamentabile regnum",
      "eruerint Danai, quaeque ipse miserrima vidi",
    ],
    "“You order me, queen, to renew an unspeakable grief: how the Greeks overthrew the Trojan power and the mournful kingdom, and the saddest things that I myself saw.”",
    [
      "renders Infandum, regina, iubes renovare dolorem as you order me, queen, to renew an unspeakable grief",
      "renders Troianas ut opes et lamentabile regnum eruerint Danai as how the Greeks overthrew the Trojan power and the mournful kingdom",
      "renders quaeque ipse miserrima vidi as and the saddest things that I myself saw",
    ],
    [
      "Explain the mood and construction of eruerint.",
      "Identifies a perfect subjunctive in an indirect question introduced by ut.",
      "Eruerint is a perfect subjunctive in an indirect question introduced by ut, meaning how they overthrew.",
    ],
    [
      "What does the first word of the speech, Infandum, tell the reader about Aeneas’ attitude?",
      "States that it stresses his reluctance, since the grief is too painful to tell.",
      "Placing infandum first stresses his reluctance, because the sorrow is too painful to tell.",
    ],
  ],
  [
    "aen-turnus-death",
    "Vergil, Aeneid 12.950-952: the end",
    "hoc dicens, saying this; ferrum, -i n., sword; adversus, facing; fervidus, burning; solvo, loosen; frigus, -oris n., chill; indignatus, resentful.",
    [
      "hoc dicens ferrum adverso sub pectore condit",
      "fervidus; ast illi solvuntur frigore membra",
      "vitaque cum gemitu fugit indignata sub umbras.",
    ],
    "Saying this, he buries his sword in the chest before him, burning with rage; but the limbs of Turnus are loosened with cold, and his life flees with a groan, resentful, to the shades.",
    [
      "renders hoc dicens ferrum adverso sub pectore condit fervidus as saying this, burning with rage, he buries his sword in the chest before him",
      "renders ast illi solvuntur frigore membra as but his limbs are loosened with cold",
      "renders vitaque cum gemitu fugit indignata sub umbras as and his life flees with a groan, resentful, to the shades",
    ],
    [
      "Explain the case of illi and the form indignata.",
      "States that illi is a dative of possession or reference and indignata is a deponent participle agreeing with vita.",
      "Illi is a dative of reference meaning his, and indignata is a feminine nominative participle of a deponent agreeing with vita.",
    ],
    [
      "How does the last line shape the reader’s response to Turnus’ death?",
      "States that the groan and indignata present an unwilling, bitter death.",
      "The groan and the word indignata show a bitter, unwilling death, so the poem ends on sorrow, not triumph.",
    ],
  ],
  [
    "caesar-gaul-parts",
    "Caesar, Gallic War 1.1: three parts of Gaul",
    "Gallia, -ae f., Gaul; partes, -ium f., parts; incolo, inhabit; Belgae, Aquitani, Celtae, Galli, peoples; appello, call.",
    [
      "Gallia est omnis divisa in partes tres, quarum unam incolunt Belgae, aliam Aquitani, tertiam qui ipsorum lingua Celtae, nostra Galli appellantur.",
    ],
    "Gaul as a whole is divided into three parts, of which the Belgae inhabit one, the Aquitani another, and the third those who in their own language are called Celts, in ours Gauls.",
    [
      "renders Gallia est omnis divisa in partes tres as Gaul as a whole is divided into three parts",
      "renders quarum unam incolunt Belgae, aliam Aquitani as of which the Belgae inhabit one, the Aquitani another",
      "renders tertiam qui ipsorum lingua Celtae, nostra Galli appellantur as the third those who in their language are called Celts, in ours Gauls",
    ],
    [
      "Explain the case of lingua and the voice of appellantur.",
      "States that lingua is an ablative of respect and appellantur is passive.",
      "Lingua is an ablative of respect, in their language, and appellantur is a passive verb, are called.",
    ],
    [
      "What does the contrast of ipsorum lingua and nostra show about Caesar’s position as narrator?",
      "States that it shows a Roman observer setting local naming against Latin naming.",
      "It shows a Roman outsider who distinguishes how the peoples name themselves from how Romans name them.",
    ],
  ],
  [
    "cicero-quo-usque",
    "Cicero, First Catilinarian 1.1: how long?",
    "tandem, at last; abutor, abuse (with abl.); patientia, -ae f., patience; furor, -oris m., frenzy; eludo, mock.",
    [
      "Quo usque tandem abutere, Catilina, patientia nostra? Quam diu etiam furor iste tuus nos eludet?",
    ],
    "How long, Catiline, will you abuse our patience? How long will that madness of yours still mock us?",
    [
      "renders Quo usque tandem abutere, Catilina as how long, Catiline, will you abuse",
      "renders patientia nostra as our patience, recognizing the ablative object of abutor",
      "renders Quam diu etiam furor iste tuus nos eludet as how long will that madness of yours still mock us",
    ],
    [
      "Explain the case of patientia nostra.",
      "States that it is an ablative because abutor takes an ablative object.",
      "It is in the ablative because abutor, like utor, takes its object in the ablative.",
    ],
    [
      "How do the two questions create the tone of the opening?",
      "States that the parallel rhetorical questions show impatience and accusation.",
      "The parallel questions pile on, showing impatience and accusing Catiline in public without waiting for an answer.",
    ],
  ],
  [
    "catullus-suns",
    "Catullus 5.4-6: the brief light",
    "sol, solis m., sun; occido, set; redeo, return; semel, once; lux, lucis f., light; perpetuus, unbroken; dormio, sleep.",
    [
      "soles occidere et redire possunt:",
      "nobis cum semel occidit brevis lux,",
      "nox est perpetua una dormienda.",
    ],
    "Suns can set and return; for us, when once the brief light has set, one unbroken night must be slept.",
    [
      "renders soles occidere et redire possunt as suns can set and return",
      "renders nobis cum semel occidit brevis lux as for us, when once our brief light has set",
      "renders nox est perpetua una dormienda as one unbroken night must be slept, with the gerundive of obligation",
    ],
    [
      "Explain the construction of est dormienda.",
      "Identifies the gerundive with est expressing obligation.",
      "Est dormienda is a passive periphrastic, a gerundive with est, expressing something that must be done.",
    ],
    [
      "What contrast supports the speaker’s argument?",
      "States that the contrast between returning suns and a single human life supports the call to love now.",
      "The suns set and rise again but human life sets once, which supports his call to love now.",
    ],
  ],
  [
    "ovid-proem-lines",
    "Ovid, Metamorphoses 1.1-2: the theme",
    "fert animus, my mind prompts; muto, change; forma, -ae f., form; corpus, -oris n., body; coeptum, -i n., undertaking.",
    [
      "In nova fert animus mutatas dicere formas corpora; di, coeptis (nam vos mutastis et illas) adspirate meis.",
    ],
    "My mind prompts me to tell of forms changed into new bodies; gods, favor my undertakings (for you have changed those too).",
    [
      "renders In nova fert animus mutatas dicere formas corpora as my mind prompts me to tell of forms changed into new bodies",
      "renders di, coeptis adspirate meis as gods, favor my undertakings, with the dative coeptis",
      "renders nam vos mutastis et illas as for you have changed those too, with mutastis as a syncopated perfect",
    ],
    [
      "Explain the form mutastis.",
      "Identifies a syncopated perfect for mutavistis.",
      "Mutastis is a syncopated perfect, a shortened form of mutavistis, meaning you have changed.",
    ],
    [
      "What is playful about the parenthesis nam vos mutastis et illas?",
      "States that the poet says the gods changed even his plans, matching the theme of change.",
      "The poet suggests that the gods have changed even his own poem, which fits a theme of change.",
    ],
  ],
  [
    "catullus-odi",
    "Catullus 85: hate and love",
    "odi, I hate; fortasse, perhaps; requiro, ask; fieri, to happen; excrucior, I am tortured.",
    ["Odi et amo. quare id faciam, fortasse requiris. nescio, sed fieri sentio et excrucior."],
    "I hate and I love. Perhaps you ask why I do this. I do not know, but I feel it happening and I am tortured.",
    [
      "renders Odi et amo as I hate and I love",
      "renders quare id faciam, fortasse requiris as perhaps you ask why I do this, with the indirect question",
      "renders nescio, sed fieri sentio et excrucior as I do not know, but I feel it happening and I am tortured",
    ],
    [
      "Explain the mood of faciam.",
      "Identifies a present subjunctive in an indirect question after requiris.",
      "Faciam is a present subjunctive in an indirect question depending on requiris.",
    ],
    [
      "How does the poem’s brevity contribute to its effect?",
      "States that it expresses a contradiction without resolving it, in a very short space.",
      "The brevity states the contradiction in few words without resolving it, so the conflict feels sharper.",
    ],
  ],
];

const frq: ApFrq[] = ROWS.map(([id, title, gloss, latin, sample, chunks, gram, analysis]) => ({
  id: `latin-frq-${id}`,
  skill: "Translation and interpretation",
  title,
  stimulus: {
    id: `latin-frq-${id}`,
    title,
    intro: `Glosses: ${gloss}`,
    paragraphs: [latin.map((l, i) => `${i + 1} ${l}`).join("\n")],
  },
  intro: "Read the Latin passage and answer the three parts that follow.",
  parts: [
    {
      label: "Translation",
      prompt:
        "Translate the passage into clear English. Your translation is scored in three segments, so make each part of the Latin visible in your English.",
      guide: chunks.map((c) => `1 point: ${c}.`),
      sample,
    },
    {
      label: "Grammar",
      prompt: gram[0],
      guide: [`1 point: ${gram[1].replace(/\.$/, "")}.`],
      sample: gram[2],
    },
    {
      label: "Analysis",
      prompt: analysis[0],
      guide: [`1 point: ${analysis[1].replace(/\.$/, "")}.`],
      sample: analysis[2],
    },
  ],
}));

export const LATIN_FRQ: Partial<ApBank> = { frq };
