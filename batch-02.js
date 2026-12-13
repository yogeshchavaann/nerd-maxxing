/* Batch 02 — researched, long-form psychology entries. Loaded after batch-01.js. */
(() => {
  const additions = [
    {
      id:"halo-effect",category:"Psychology",title:"The Halo Effect",
      hook:"Can one good impression quietly improve every judgement you make about a person?",
      body:"The halo effect occurs when an overall impression of someone influences how we judge their separate qualities. If a person seems charming or attractive, we may also assume they are more intelligent, capable or trustworthy—even when we have little evidence about those traits. In a classic 1977 experiment, Richard Nisbett and Timothy Wilson showed participants two interviews with the same instructor. One version made him seem warm; the other made him seem cold. Participants then rated unrelated qualities, such as his appearance and accent, more favourably after seeing the warm version. Many did not recognise that their overall impression had shaped those ratings.\n\nThe effect matters in hiring, education, politics and everyday relationships, where a single salient trait can colour an entire evaluation. It does not mean first impressions are always wrong, or that positive traits never cluster. It means we should separate what we actually observed from the extra qualities we have unconsciously inferred.",
      conversation:"When you admire one quality in someone, ask whether you have evidence for the other qualities you are assigning to them.",
      tags:["Social judgement","Cognitive bias","ESTABLISHED"],evidence:"Established",
      source:"Nisbett & Wilson (1977) — The Halo Effect: Evidence for Unconscious Alteration of Judgments",url:"https://doi.org/10.1037/0022-3514.35.4.250",
      related:["fundamental-attribution-error", "confirmation-bias", "spotlight-effect"]
    },
    {
      id:"mere-exposure",category:"Psychology",title:"The Mere Exposure Effect",
      hook:"Why can something become more appealing simply because you have encountered it before?",
      body:"The mere exposure effect is the tendency for repeated, relatively neutral exposure to a stimulus to increase liking for it. In 1968, psychologist Robert Zajonc reviewed experiments in which people encountered unfamiliar symbols, words or images more than once. Repetition could make those items feel more pleasant, even when participants could not clearly remember seeing them before. Familiarity may make a stimulus easier to process or less uncertain, which can contribute to a warmer response.\n\nThe effect is not unlimited. Repetition does not guarantee affection: an unpleasant experience can make a familiar thing less appealing, and excessive exposure can produce boredom. Nor does familiarity prove that a claim is true. This is one reason repeated slogans, brand names and online narratives can feel comfortable without becoming more accurate. The useful distinction is between the feeling of familiarity and evidence that something deserves trust.\n\nResearchers have proposed several explanations, including processing fluency and reduced uncertainty; no single mechanism accounts for every finding.",
      conversation:"A thought can feel true because it is familiar; familiarity is not a fact-check.",
      tags:["Familiarity","Attitudes","ESTABLISHED"],evidence:"Established",
      source:"Zajonc (1968) — Attitudinal Effects of Mere Exposure",url:"https://doi.org/10.1037/h0025848",
      related:["confirmation-bias", "availability-heuristic", "halo-effect"]
    },
    {
      id:"false-consensus-effect",category:"Psychology",title:"The False Consensus Effect",
      hook:"Why do we assume that our private opinions are more widely shared than they really are?",
      body:"The false consensus effect is the tendency to overestimate how many other people agree with our own beliefs, preferences or choices. In a 1977 study, Lee Ross, David Greene and Pamela House examined how people estimated the popularity of different responses to social situations. Participants often believed that more people would make the same choice they had made, and they sometimes described people who chose differently in distinctive ways.\n\nOne explanation is that our own opinions are especially accessible: we know them directly, encounter like-minded people in our social circles and may mistake a familiar sample for the wider population. The effect does not mean that people always imagine unanimous agreement, nor that polls and social networks are useless. It is a reminder that personal experience is a narrow sample. Before calling a view “what everyone thinks,” ask whose experiences are represented—and whose are missing.\n\nResearchers have also examined when people project their own preferences onto others and when they recognise that their own views are unusual.",
      conversation:"Your social circle is not a random sample of the population.",
      tags:["Social perception","Group behaviour","ESTABLISHED"],evidence:"Established",
      source:"Ross, Greene & House (1977) — The False Consensus Effect",url:"https://doi.org/10.1016/0022-1031(77)90049-X",
      related:["pluralistic-ignorance", "confirmation-bias", "fundamental-attribution-error"]
    },
    {
      id:"pluralistic-ignorance",category:"Psychology",title:"Pluralistic Ignorance",
      hook:"What if almost everyone privately disagrees, but each person thinks they are alone?",
      body:"Pluralistic ignorance occurs when members of a group misread one another's private beliefs or feelings. Imagine a classroom in which several students are confused but nobody asks a question. Each student sees the others sitting quietly and assumes everyone else understands. Silence becomes mistaken evidence of confidence, even though many people share the same uncertainty. The concept has been used to examine social norms, group behaviour and the persistence of attitudes that individuals privately reject.\n\nA 2023 review by social psychologist Dale Miller traced a century of research on the phenomenon and distinguished different forms of pluralistic ignorance across small groups and wider societies. It is related to, but not identical with, the false consensus effect: the latter involves overestimating agreement with oneself, while pluralistic ignorance involves misjudging what others privately think. The remedy often begins with making private views visible through honest discussion or anonymous feedback.\n\nThis can sustain a norm even when it has little genuine support, because each person treats other people's public behaviour as reliable evidence of private belief.",
      conversation:"A room full of silence does not necessarily mean a room full of agreement.",
      tags:["Group psychology","Social norms","ESTABLISHED"],evidence:"Established",
      source:"Miller (2023) — A Century of Pluralistic Ignorance",url:"https://doi.org/10.3389/frsps.2023.1260896",
      related:["false-consensus-effect", "bystander-effect", "diffusion-of-responsibility"]
    },
    {
      id:"diffusion-of-responsibility",category:"Psychology",title:"Diffusion of Responsibility",
      hook:"When everyone is responsible, why can it feel as though nobody is?",
      body:"Diffusion of responsibility describes how a person's felt obligation to act can weaken when responsibility is shared among several people. In a crowd, each witness may assume that someone else will call for help, intervene or take charge. The idea is closely associated with research on bystander intervention by social psychologists Bibb Latané and John Darley. Their work helped show that the presence of other witnesses can change how people interpret an emergency and decide whether to respond.\n\nThis is not a rule that crowds never help. The clarity of the emergency, the danger involved, relationships among witnesses and the actions of other people all matter. A practical implication is to make responsibility specific: point to one person, give a clear instruction and ask them to confirm they will act. Specific requests reduce the ambiguity that can leave a group waiting for someone else to move first.\n\nClear instructions are useful because they turn a vague shared duty into an identifiable next step, especially when a situation is confusing or time-sensitive.",
      conversation:"Instead of shouting “Somebody help,” ask one identifiable person to call emergency services.",
      tags:["Bystander behaviour","Responsibility","ESTABLISHED"],evidence:"Established",
      source:"Darley & Latané (1968) — Bystander Intervention in Emergencies",url:"https://doi.org/10.1037/h0025589",
      related:["bystander-effect", "pluralistic-ignorance", "milgram-experiment"]
    },
    {
      id:"just-world-hypothesis",category:"Psychology",title:"The Just-World Hypothesis",
      hook:"Why do people sometimes assume that those who suffer must have done something to deserve it?",
      body:"The just-world hypothesis is the belief, or motivated assumption, that the world is fundamentally fair and people generally get what they deserve. Psychologist Melvin Lerner studied how people respond when they witness someone suffer through no apparent fault of their own. In some circumstances, observers may protect their belief in a fair world by blaming the victim, minimising the suffering or finding a reason the outcome seems deserved. This can make an unpredictable world feel more orderly, but it can also produce harsh and unjust judgements.\n\nThe idea does not mean everyone consciously believes that every outcome is deserved. People can recognise injustice while still being influenced by assumptions about fairness. It is especially important when discussing poverty, illness, abuse or misfortune: explanations that place all responsibility on the person suffering may ignore chance, structural barriers and other people's actions. A desire for a fair world should not be confused with evidence that the world is fair.",
      conversation:"When someone suffers, ask whether your explanation describes what happened—or merely makes the world feel fairer.",
      tags:["Social psychology","Justice","ESTABLISHED"],evidence:"Established",
      source:"Lerner (1980) — The Belief in a Just World: A Fundamental Delusion",url:"https://doi.org/10.1007/978-1-4899-0448-5",
      related:["fundamental-attribution-error", "banality-of-evil", "moral-luck"]
    },
    {
      id:"pygmalion-effect",category:"Psychology",title:"The Pygmalion Effect",
      hook:"Can what a teacher expects from a student influence how that student performs?",
      body:"The Pygmalion effect refers to the possibility that expectations held by one person can influence another person's performance. In a well-known 1968 study, Robert Rosenthal and Lenore Jacobson told teachers that certain randomly selected pupils were likely to show unusual intellectual growth. The researchers later reported greater gains among some of those pupils, suggesting that teacher expectations might shape classroom interactions and opportunities. The idea became influential in education and organisational psychology.\n\nThe original study has also faced methodological criticism, and later research finds that expectancy effects vary in size and depend on context. It is not proof that believing in someone magically raises their ability, or that low expectations inevitably cause failure. Expectations can matter through ordinary mechanisms: attention, feedback, encouragement and the chances people are given. The more defensible lesson is that how we treat people can help shape the opportunities through which they develop.\n\nLater work has examined expectancy effects across many settings, while also finding that effects vary and depend on the quality of the interaction.",
      conversation:"Expectations do not create ability by magic, but they can influence the conditions in which ability grows.",
      tags:["Expectations","Education","DEBATED"],evidence:"Debated",
      source:"Rosenthal & Jacobson (1968) — Pygmalion in the Classroom",url:"https://doi.org/10.1007/BF02322211",
      related:["learned-helplessness", "halo-effect", "fundamental-attribution-error"]
    },
    {
      id:"endowment-effect",category:"Psychology",title:"The Endowment Effect",
      hook:"Why can the same object seem more valuable the moment it becomes yours?",
      body:"The endowment effect is the tendency for people to value something more highly once they own it, compared with how much they would have been willing to pay to acquire it. In influential experiments, Daniel Kahneman, Jack Knetsch and Richard Thaler found that people given an ordinary mug often demanded more money to sell it than other participants were willing to pay to buy one. Ownership appeared to change the reference point: giving the mug up felt like a loss, while acquiring it felt like a gain.\n\nThe effect is connected to loss aversion, but researchers continue to debate its size and the conditions under which it appears. It should not be treated as a universal law of consumer behaviour. Still, it helps explain why people can become attached to possessions, negotiated prices or even familiar ways of working. Sometimes the value we defend is not only in the object; it is in the feeling of having to give it up.",
      conversation:"Ask whether you would pay the same amount to acquire something that you now insist is worth keeping.",
      tags:["Decision-making","Ownership","ESTABLISHED"],evidence:"Established",
      source:"Kahneman, Knetsch & Thaler (1990) — Experimental Tests of the Endowment Effect",url:"https://doi.org/10.1086/261737",
      related:["anchoring", "concorde-fallacy", "opportunity-cost"]
    },
    {
      id:"illusion-explanatory-depth",category:"Psychology",title:"The Illusion of Explanatory Depth",
      hook:"You may think you understand how a zipper, toilet or bicycle works—until someone asks you to explain it.",
      body:"The illusion of explanatory depth is the tendency to overestimate how well we understand the workings of complex everyday objects and systems. In 2002, researchers Leonid Rozenblit and Frank Keil asked people to rate their understanding of familiar devices, then explain how those devices worked. After attempting the explanation, participants often judged their own understanding more modestly. Knowing what something does, recognising its parts or using it fluently can feel like knowing how it works.\n\nThe gap matters because confidence can grow from familiarity rather than detailed causal knowledge. It also helps explain why debates about public policy or technology can become overconfident: people may know the headline conclusion without understanding the mechanisms beneath it. The remedy is simple but revealing. Try explaining the process step by step, including what causes each part to happen. The blank spaces in the explanation show where further learning is needed.\n\nThat exercise can be humbling because fluent use and confident recognition are not the same as a causal explanation.",
      conversation:"Before declaring that a system is simple, try explaining exactly how it works from beginning to end.",
      tags:["Metacognition","Learning","ESTABLISHED"],evidence:"Established",
      source:"Rozenblit & Keil (2002) — The Misunderstood Limits of Folk Science",url:"https://doi.org/10.1111/1467-9280.00442",
      related:["feynman-technique", "dunning-kruger", "confirmation-bias"]
    },
    {
      id:"negativity-bias",category:"Psychology",title:"The Negativity Bias",
      hook:"Why can one criticism stay with us longer than a dozen compliments?",
      body:"Negativity bias is a broad term for findings that negative information can sometimes have a stronger effect on attention, memory, judgement or emotion than comparable positive information. In a widely cited 2001 review, Roy Baumeister and colleagues summarised evidence across relationships, learning and social judgement under the phrase “bad is stronger than good.” A critical comment may therefore weigh heavily even when it is surrounded by praise, and a threatening headline can capture attention more readily than a reassuring one.\n\nThe idea is not that humans are naturally miserable or that negative information always wins. The size of the effect depends on the situation, the kind of information and how positive and negative experiences are measured. Scholars have also challenged overly broad versions of the claim. A careful takeaway is that negative events can carry disproportionate psychological weight, so our immediate reaction may not be a balanced summary of everything that happened.",
      conversation:"One painful criticism can dominate your memory without representing the whole picture.",
      tags:["Emotion","Attention","DEBATED"],evidence:"Debated",
      source:"Baumeister et al. (2001) — Bad Is Stronger Than Good",url:"https://doi.org/10.1037/1089-2680.5.4.323",
      related:["availability-heuristic", "spotlight-effect", "confirmation-bias"]
    }
  ];

  const existingIds = new Set(window.NERD_TOPICS.map(t => t.id));
  for (const topic of additions) {
    if (!existingIds.has(topic.id)) window.NERD_TOPICS.push(topic);
  }
})();
