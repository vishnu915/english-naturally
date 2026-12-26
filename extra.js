export const sounds = [
  "Vowels · ship / sheep|Relax for ship. Hold a longer, higher vowel for sheep.",
  "Consonants · fan / van|Touch teeth to lower lip. Add voice for van.",
  "Syllables · NEIGH-bour|Tap once for each vowel sound, twice in neighbour.",
  "Word stress · re-PORT|Make the second beat stronger. Keep the first light.",
  "Sentence stress · I need TIME|Stress the last new detail. Move stress to I to contrast people.",
  "Rhythm · CALL me at SIX|Tap on call and six. Fit the other words between taps.",
  "Intonation · Ready? Yes.|Let a checking question rise and a settled answer fall.",
  "Linking · pick it up|Carry each final consonant into the next vowel.",
  "Weak forms · a cup of tea|Reduce of to a short unstressed sound.",
  "Contractions · I am → I’m|Make one beat instead of two. Keep the final m audible.",
  "Pauses · After lunch, we left.|Pause after the time phrase. Keep subject and verb together.",
  "Pace · One step at a time|Breathe between ideas. Repeat slowly, then at a comfortable speed.",
  "Final sounds · cap / cab|Keep the ending clear. Let the vowel last longer before b.",
  "Past endings · walked, played, wanted|Only wanted adds an extra syllable here. Listen for t, d and id.",
];
export const natural =
  `I do not understand what you are saying.|I don't quite get what you mean.|Casual clarification. Quite softens the statement.
Please repeat your statement.|Could you say that again?|Polite with strangers or colleagues.
I am thinking about this matter.|I'm still thinking it over.|A relaxed way to delay a decision.
I have a doubt.|I have a question.|Both occur regionally. The second clearly invites an answer internationally.
I disagree with you.|I see your point, but I'm not sure.|Acknowledge first in sensitive discussions.
I am very happy.|I'm over the moon!|A strong informal idiom for sharing good news.
I need time to respond.|Let me think for a second.|Use once to hold your turn, then pause.
Regarding the next item|Moving on to the next point|Signpost a change in a presentation.
I made an error.|I made a mistake.|A common verb and noun pairing in everyday speech.
I will investigate it.|I'll look into it.|A friendly promise to check a problem.
I cannot attend.|I can't make it.|Informal cancellation. Add an apology when someone is waiting.`
    .split("\n")
    .map((x) => x.split("|"));
export const roles =
  `Friend|61|Want to catch up after work?|I'd love to. How about six?|Where shall we meet?
Family member|17|Can you help with dinner?|Sure, I'll chop the vegetables.|Can you set the table too?
Stranger|24|Sorry, is the station nearby?|Yes, just across the bridge.|Is there a shorter route?
Shopkeeper|77|Do you have the receipt?|Yes, here it is. Could I exchange this?|What size would you like?
Railway staff|76|Where are you heading?|York, please. Which platform do I need?|Do you need a lift for your bags?
Restaurant server|77|Are you ready to order?|Could I have the soup, please?|Would you like bread with that?
Doctor|63|How are you feeling today?|I'm feeling tired and a little anxious.|When did that start?
Receptionist|75|Is Friday morning convenient?|Could we make it Friday afternoon instead?|Would three work?
Teacher|67|Is the exercise clear?|Could you show me one more example?|Which step is confusing?
Colleague|68|Can you review my code?|Sure. Which part should I focus on?|Can you check the API response first?
Manager|80|Are we on schedule?|Yes, testing is complete. We'll ship tomorrow.|What risks remain?
Recruiter|78|What kind of role interests you?|I'd like to build reliable Python services.|When could you start?
Client|84|Will the assistant always be right?|It can miss details. Let's review important answers together.|How can we check its sources?
Interviewer|87|How did you handle the outage?|I restored service and checked the affected orders.|What would you change next time?`
    .split("\n")
    .map((x) => x.split("|"));
export const thinking = [
  "Name five objects around you.",
  "Say what you are doing right now.",
  "Describe what you see outside.",
  "Explain your current thought.",
  "Name a feeling and its cause.",
  "Narrate your morning in your head.",
  "Answer immediately. What did you last eat?",
  "Describe the mountain picture above.",
  "Explain the phrase below without saying it.",
  "Say one idea three ways.",
  "Speak for 30 seconds without notes.",
];
export const prompts = [
  "What surprised you today?",
  "How would you improve your town?",
  "Describe a difficult decision.",
  "Explain a project to a child.",
  "What would you do differently next time?",
  "Why did you choose your field?",
  "What is one skill you are improving?",
  "Tell me about a disagreement at work.",
];
export const forms =
  `Present simple|I work here.|I don't work here.|Do you work here?|routine
Present continuous|I am working.|I am not working.|Are you working?|activity now
Present perfect|I have worked here.|I haven't worked here.|Have you worked here?|experience up to now
Present perfect continuous|I have been working.|I haven't been working.|Have you been working?|effort continuing until now
Past simple|I worked yesterday.|I didn't work yesterday.|Did you work yesterday?|finished action
Past continuous|I was working.|I wasn't working.|Were you working?|background at a past time
Past perfect|I had worked there before.|I hadn't worked there before.|Had you worked there before?|earlier past event
Past perfect continuous|I had been working for hours.|I hadn't been working long.|Had you been working long?|duration before a past event
Future simple|I will work tomorrow.|I won't work tomorrow.|Will you work tomorrow?|prediction or decision
Future continuous|I will be working at ten.|I won't be working at ten.|Will you be working at ten?|activity at a future time
Future perfect|I will have finished by noon.|I won't have finished by noon.|Will you have finished by noon?|completion before a deadline
Future perfect continuous|I will have been working for a year by May.|I won't have been working for long.|Will you have been working for a year by May?|duration up to a future point`
    .split("\n")
    .map((x) => x.split("|"));
