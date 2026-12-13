/* Batch 01 — researched, long-form launch entries. Loaded after topics.js. */
(() => {
  const replacements = {
    "banality-of-evil": {
      category:"Psychology", title:"The Banality of Evil",
      hook:"What if catastrophic wrongdoing can be carried out by people who look disturbingly ordinary?",
      body:"Hannah Arendt developed the phrase “the banality of evil” while reporting on the 1961 Jerusalem trial of Adolf Eichmann, a senior Nazi official involved in organising the deportation of European Jews. She was struck by the gap between the enormity of the crimes and the bureaucratic, cliché-ridden manner in which Eichmann presented himself. Her argument was not that the Holocaust was ordinary, that Eichmann was innocent, or that ideology did not matter. It was a warning about the danger of thoughtlessness: the failure to examine what one is doing and to judge actions from the standpoint of other people.\n\nThe phrase remains controversial. Historians have challenged Arendt’s assessment of Eichmann’s motives and the reliability of his courtroom self-presentation. The concept is best treated as a philosophical provocation about personal responsibility inside institutions—not as a complete explanation of genocide.\n\nThat distinction matters when applying the phrase today: it should prompt scrutiny of decisions and institutions, not become a casual label for every act of conformity. Arendt's work asks readers to examine judgement under pressure.",
      conversation:"Arendt’s unsettling question is whether refusing to think critically can become a form of moral failure.",
      tags:["Political philosophy","Moral responsibility","DEBATED"],
      evidence:"Debated", source:"Stanford Encyclopedia of Philosophy — Hannah Arendt", url:"https://plato.stanford.edu/entries/arendt/",
      related:["milgram-experiment", "lucifer-effect", "fundamental-attribution-error"]
    },
    "bystander-effect": {
      category:"Psychology", title:"The Bystander Effect",
      hook:"Why can the presence of a crowd sometimes make each individual less likely to help?",
      body:"The bystander effect describes a tendency for an individual to be less likely to intervene when other people are present. Social psychologists Bibb Latané and John Darley helped establish the idea through experiments examining how people respond to apparent emergencies. One explanation is diffusion of responsibility: when several witnesses are present, each may feel that someone else will take charge. Another is pluralistic ignorance, in which people look to one another for cues and mistake everyone else’s uncertainty for evidence that nothing is wrong.\n\nThe effect is real, but the popular slogan “nobody helps in a crowd” is misleading. A 2011 meta-analysis covering more than 7,700 participants found an overall bystander effect, while also showing that it was weaker in dangerous emergencies. Other people can sometimes provide useful support. The lesson is not that crowds are heartless; it is that ambiguity and shared responsibility can shape action.\n\nThe research also suggests a practical intervention: make the emergency specific, identify the person who can help, and reduce uncertainty about what action is needed. Context can change the crowd's response.",
      conversation:"In an emergency, give one specific person a clear task instead of appealing vaguely to the whole crowd.",
      tags:["Social psychology","Helping behaviour","ESTABLISHED"],
      evidence:"Established", source:"Fischer et al. (2011) — Psychological Bulletin", url:"https://doi.org/10.1037/a0023304",
      related:["milgram-experiment", "spotlight-effect", "fundamental-attribution-error"]
    },
    "cognitive-dissonance": {
      category:"Psychology", title:"Cognitive Dissonance",
      hook:"Why do we sometimes change our explanation of a decision instead of admitting it was wrong?",
      body:"Cognitive dissonance is the psychological discomfort that can arise when important beliefs, attitudes or actions conflict. Leon Festinger proposed that people are motivated to reduce this inconsistency. They might change their behaviour, revise a belief, add a justification or minimise the importance of the conflict. In a famous 1959 experiment with James Carlsmith, participants performed a dull task and were paid either one or twenty dollars to tell another person it was enjoyable. Under the conditions of that study, those paid the smaller amount later reported a more favourable attitude toward the task—a result interpreted through dissonance theory.\n\nThe broader point is not that people always lie to themselves. Dissonance depends on factors such as choice, commitment and the importance of the belief. It offers one explanation for why defending a past decision can feel easier than reconsidering it, especially when our self-image is involved.\n\nLater research has refined the theory and explored when dissonance is strongest. The original experiment is historically important, but it should be read as one influential test rather than the final word on how attitudes change.",
      conversation:"Sometimes the mind does not ask, “Was my decision right?” It asks, “How can I make my decision feel right?”",
      tags:["Social psychology","Belief and behaviour","ESTABLISHED"],
      evidence:"Established", source:"Festinger & Carlsmith (1959) — Cognitive Consequences of Forced Compliance", url:"https://doi.org/10.1037/h0041593",
      related:["confirmation-bias", "concorde-fallacy", "banality-of-evil"]
    },
    "confirmation-bias": {
      category:"Psychology", title:"Confirmation Bias",
      hook:"The most persuasive evidence may be the evidence that asks the least of us.",
      body:"Confirmation bias is the tendency to seek, interpret or remember information in ways that favour an existing belief or hypothesis. It can appear before we evaluate evidence: we may choose sources that agree with us. It can appear while we evaluate it: friendly evidence receives generous scrutiny while opposing evidence faces a harsher test. And it can shape memory, making supporting examples easier to recall. Psychologist Raymond Nickerson’s influential 1998 review brought together research showing how this family of tendencies appears across many forms of reasoning.\n\nThe bias does not mean that people are incapable of changing their minds, or that every belief is equally unsupported. It means that sincere reasoning is not automatically neutral. A useful discipline is to search deliberately for the strongest counterargument, ask what observation would prove the claim wrong, and apply the same evidential standard to both sides. Intellectual humility begins when disagreement becomes something to investigate rather than defeat.\n\nConfirmation bias is also not identical to simply having a strong opinion. It concerns the uneven treatment of evidence, and it can affect intelligent, well-informed people who are sincerely trying to reason carefully.",
      conversation:"Before asking, “Where is the evidence for my view?”, ask, “What would convince me that my view is mistaken?”",
      tags:["Reasoning","Belief","ESTABLISHED"],
      evidence:"Established", source:"Nickerson (1998) — Confirmation Bias: A Ubiquitous Phenomenon in Many Guises", url:"https://doi.org/10.1037/1089-2680.2.2.175",
      related:["cognitive-dissonance", "availability-heuristic", "dunning-kruger"]
    },
    "dunning-kruger": {
      category:"Psychology", title:"The Dunning–Kruger Effect",
      hook:"Why can a person lack the very knowledge needed to recognise what they are getting wrong?",
      body:"The Dunning–Kruger effect comes from a 1999 study by psychologists David Dunning and Justin Kruger. Across tasks involving humour, grammar and logical reasoning, participants who performed poorly tended, on average, to overestimate their performance. The authors proposed a metacognitive problem: some skills needed to perform well are also needed to recognise good performance. Without those skills, people may struggle to detect their own errors.\n\nThe internet often turns this into a cartoon: incompetent people are supposedly the most confident, while experts are always insecure. That is not what the research establishes. The size and interpretation of the effect have been debated, and statistical features of self-assessment can complicate the pattern. It is more accurate to treat the study as a warning that self-evaluation can be poorly calibrated, especially when feedback is weak—not as a shortcut for diagnosing someone else’s intelligence.\n\nLater analyses have questioned how much of the famous pattern reflects metacognitive limits versus statistical effects and task design. The responsible takeaway is to seek external feedback and measure performance, rather than infer ability from confidence alone.",
      conversation:"The useful question is not whether someone is “on the Dunning–Kruger curve”; it is how accurately they can assess their own performance.",
      tags:["Metacognition","Expertise","DEBATED"],
      evidence:"Debated", source:"Kruger & Dunning (1999) — Journal of Personality and Social Psychology", url:"https://doi.org/10.1037/0022-3514.77.6.1121",
      related:["confirmation-bias", "spotlight-effect", "fundamental-attribution-error"]
    },
    "stanford-prison": {
      id:"lucifer-effect", category:"Psychology", title:"The Lucifer Effect",
      hook:"Can ordinary people become cruel when a situation gives them power—and what evidence supports that claim?",
      body:"Psychologist Philip Zimbardo popularised the phrase “the Lucifer Effect” to describe how situations and systems can influence people toward harmful behaviour. His account drew heavily on the 1971 Stanford Prison Experiment, in which student volunteers were assigned roles as guards or prisoners in a simulated prison. The study became famous as evidence that social roles can rapidly produce cruelty.\n\nBut the experiment is now heavily contested. Archival research and participant interviews have raised questions about instructions given to guards, researcher influence, the conduct of participants and whether the results support the sweeping conclusions often attached to them. The study should not be treated as clean proof that anyone will become abusive when handed authority. The broader question—how institutions, incentives and power shape behaviour—remains important, but it must be investigated with stronger evidence than this famous simulation can provide.\n\nZimbardo's wider argument about situational power remains influential in public discussion, but the prison study cannot carry the weight often placed on it. Separate the broad question from the weaknesses of this particular piece of evidence.",
      conversation:"A dramatic experiment can reveal a question worth studying without providing a reliable answer to it.",
      tags:["Social psychology","Research criticism","DEBATED"],
      evidence:"Debated", source:"Le Texier (2019) — Debunking the Stanford Prison Experiment", url:"https://doi.org/10.1037/amp0000401",
      related:["milgram-experiment", "banality-of-evil", "bystander-effect"]
    }
  };

  window.NERD_TOPICS = window.NERD_TOPICS.map(topic =>
    replacements[topic.id] ? {...topic, ...replacements[topic.id]} : topic
  );

  const additions = [
    {
      id:"milgram-experiment",category:"Psychology",title:"The Milgram Experiment",
      hook:"How far might someone go when an authority figure calmly tells them to continue?",
      body:"In the early 1960s, Yale psychologist Stanley Milgram designed experiments to investigate obedience to authority. Participants believed they were administering increasingly severe electric shocks to another person whenever that person answered a memory question incorrectly. The shocks were not real, but the participant did not know that; the learner’s protests were part of the setup. In Milgram’s best-known condition, 26 of 40 participants continued to the maximum labelled level. The finding challenged the comforting idea that only unusually cruel people comply with harmful instructions.\n\nThe studies also raised lasting ethical concerns: participants experienced considerable stress, and the deception was substantial. Later research, including Jerry Burger’s carefully limited 2009 partial replication, found that obedience remained a serious research question, but modern ethical limits prevent a simple repetition of the original procedure. Milgram’s work is influential, not a universal law that people blindly obey.\n\nFollow-up work has examined related forms of egocentric bias, including the illusion of transparency: the belief that other people can detect our inner feelings more readily than they actually can. Both remind us that perspective-taking requires effort.",
      conversation:"The experiment asks where personal responsibility sits when an authority figure takes responsibility for the instruction.",
      tags:["Obedience","Research ethics","ESTABLISHED"],
      evidence:"Established",source:"Milgram (1963) — Behavioral Study of Obedience",url:"https://doi.org/10.1037/h0040525",
      related:["banality-of-evil", "lucifer-effect", "bystander-effect"]
    },
    {
      id:"spotlight-effect",category:"Psychology",title:"The Spotlight Effect",
      hook:"You may remember your embarrassing moment far longer than anyone who witnessed it.",
      body:"The spotlight effect is our tendency to overestimate how much other people notice our appearance, mistakes and actions. In a set of experiments published in 2000, Thomas Gilovich, Victoria Medvec and Kenneth Savitsky asked participants to wear a conspicuous T-shirt and then estimate how many people would remember it. Participants thought the shirt had attracted more attention than it actually had. The researchers argued that we anchor on our own vivid experience and find it difficult to adjust fully to the fact that other people are focused on themselves.\n\nThe idea does not mean nobody notices anything. People do observe one another, and attention depends on context. But our internal experience is not a reliable measure of how prominent we are in someone else’s mind. That awkward sentence in a meeting may feel enormous to you while barely registering for the room. The effect can help explain why social embarrassment often feels larger from the inside.\n\nResearchers now distinguish the original animal findings from later explanations of human depression and motivation. It is a useful framework for discussing control, but not a simple account of every person's response to hardship.",
      conversation:"You are the main character in your own experience, but not necessarily in everyone else's.",
      tags:["Social perception","Self-consciousness","ESTABLISHED"],
      evidence:"Established",source:"Gilovich, Medvec & Savitsky (2000) — The Spotlight Effect in Social Judgment",url:"https://doi.org/10.1037/0022-3514.78.2.211",
      related:["fundamental-attribution-error", "bystander-effect", "confirmation-bias"]
    },
    {
      id:"learned-helplessness",category:"Psychology",title:"Learned Helplessness",
      hook:"What happens when repeated experiences teach you that your actions make no difference?",
      body:"Learned helplessness emerged from research on how animals respond to events they cannot control. In early experiments, Martin Seligman and Steven Maier found that animals exposed to uncontrollable aversive events later showed difficulty learning to escape situations they could control. The idea was later used to investigate how perceived lack of control can affect motivation and behaviour. It became influential in discussions of depression, stress and human agency.\n\nThe science has evolved considerably. In a major 2016 review, Maier and Seligman revisited the original account in light of neuroscience, arguing that passivity after prolonged aversive stimulation may be a default response, while learning control can help overcome it. The popular phrase should not be used to diagnose a person or imply that adversity inevitably produces helplessness. The central insight is more careful: experiences of control, or its absence, can shape how organisms respond to later challenges.\n\nRoss's account became influential because it connected everyday judgement with systematic attribution errors. The concept is sometimes called correspondence bias, although researchers distinguish related effects and debate the conditions in which each appears.",
      conversation:"A history of failure can teach someone that trying is pointless—even when the next situation is different.",
      tags:["Stress","Motivation","ESTABLISHED"],
      evidence:"Established",source:"Maier & Seligman (2016) — Learned Helplessness at Fifty",url:"https://doi.org/10.1037/rev0000033",
      related:["bystander-effect", "cognitive-dissonance", "lucifer-effect"]
    },
    {
      id:"fundamental-attribution-error",category:"Psychology",title:"The Fundamental Attribution Error",
      hook:"Why do we explain someone else's behaviour by their character, but our own by the situation?",
      body:"The fundamental attribution error is a tendency to give too much weight to a person's character and too little to the circumstances when explaining their behaviour. If a stranger is abrupt, we may decide they are rude; if we are abrupt, we remember the stressful day, the missed bus or the difficult conversation that came first. Social psychologist Lee Ross helped popularise the concept in a 1977 review of distortions in everyday attribution.\n\nThe idea is not that people always ignore situations. Culture, context and the kind of behaviour being judged can affect how people make explanations. Nor is every personality judgement wrong. The point is that observers have less access to another person's circumstances than to their visible action, so they can mistake a partial view for a complete explanation. Before turning one moment into a verdict about someone's character, consider what pressures or constraints might be invisible.\n\nMilgram's many experimental variations also showed that obedience was not fixed: features of the setting and the relationship to the experimenter affected behaviour. That variability is central to interpreting the research responsibly.",
      conversation:"We often give ourselves a backstory and give strangers a label.",
      tags:["Attribution","Social judgement","ESTABLISHED"],
      evidence:"Established",source:"Ross (1977) — The Intuitive Psychologist and His Shortcomings",url:"https://doi.org/10.1016/S0065-2601(08)60357-3",
      related:["spotlight-effect", "confirmation-bias", "bystander-effect"]
    }
  ];

  const existingIds = new Set(window.NERD_TOPICS.map(t => t.id));
  for (const topic of additions) {
    if (!existingIds.has(topic.id)) window.NERD_TOPICS.push(topic);
  }
})();
