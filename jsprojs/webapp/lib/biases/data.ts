/**
 * "Bias of the day" schedule. Index 0 is 2026-10-20 (UTC); the list then
 * cycles. Every 7th day is a review card: an earlier bias in a new scenario,
 * mixed with earlier biases as options (spaced, interleaved practice).
 *
 * Each entry is a well-replicated bias with an everyday, politically neutral
 * scenario. The card asks the user to spot the bias before revealing it, since
 * practice with feedback (not reading definitions) is what transfers.
 *
 * The /public/biases illustrations are deliberately not used here: several
 * print inaccurate definitions and their licence is unconfirmed
 * (notes/roadmap-2026/11-bias-list-review.md).
 */

export interface Bias {
  slug: string;
  name: string;
  /** Set on review cards: the slug of the earlier card this revisits. */
  reviewOf?: string;
  definition: string;
  scenario: string;
  /** Bias names offered as answers; exactly one matches `name`. */
  options: string[];
  explanation: string;
  counterMove: string;
}

export const BIASES: Bias[] = [
  {
    slug: 'confirmation-bias',
    name: 'Confirmation Bias',
    definition: 'Favoring information that fits what we already believe.',
    scenario:
      'Maya is sure her new coworker dislikes her. She clearly remembers the morning he didn\'t say hi and the meeting where he interrupted her, but not the three times he helped her out.',
    options: ['Anchoring', 'Confirmation Bias', 'Sunk Cost Fallacy'],
    explanation:
      'Maya notices and remembers the evidence that fits her belief and lets the rest slip away, so the belief feels better supported than it is.',
    counterMove: 'Ask: what would I expect to see if I were wrong, and have I looked for it?',
  },
  {
    slug: 'anchoring',
    name: 'Anchoring',
    definition: 'Relying too much on the first number or piece of information we see.',
    scenario:
      'A used car is listed at $18,000. After haggling, Sam pays $15,500 and feels it was a great deal, even though similar cars sell for about $14,000.',
    options: ['Halo Effect', 'Gambler\'s Fallacy', 'Anchoring'],
    explanation:
      'The asking price set a reference point. Sam judged the deal against $18,000 instead of against what the car is actually worth.',
    counterMove: 'Before you see anyone else\'s number, write down your own estimate.',
  },
  {
    slug: 'availability-heuristic',
    name: 'Availability Heuristic',
    definition: 'Judging how likely something is by how easily examples come to mind.',
    scenario:
      'After a week of news coverage about a plane crash, Lee decides to drive 900 km instead of flying, believing it is the safer choice.',
    options: ['Availability Heuristic', 'Status Quo Bias', 'Curse of Knowledge'],
    explanation:
      'Vivid, recent stories make plane crashes easy to picture, so they feel common. Per kilometer, driving is far riskier than flying.',
    counterMove: 'Ask: what are the actual numbers, not the memorable examples?',
  },
  {
    slug: 'framing-effect',
    name: 'Framing Effect',
    definition: 'Reacting differently to the same information depending on how it is presented.',
    scenario:
      'A doctor describes the same operation to two patients. One hears "90% of patients survive." The other hears "10% of patients die." The first patient is much more willing to go ahead.',
    options: ['Optimism Bias', 'Framing Effect', 'Anchoring'],
    explanation:
      'Both statements describe identical odds. Wording it as a gain or a loss changed the decision, not the facts.',
    counterMove: 'Restate the choice the other way around and check whether your answer changes.',
  },
  {
    slug: 'sunk-cost-fallacy',
    name: 'Sunk Cost Fallacy',
    definition: 'Continuing something because of what we have already spent on it.',
    scenario:
      'Priya is an hour into a movie she isn\'t enjoying. She stays to the end because she already paid for the ticket.',
    options: ['Gambler\'s Fallacy', 'Status Quo Bias', 'Sunk Cost Fallacy'],
    explanation:
      'The ticket money is gone whether she stays or leaves. Only the next hour is still a choice.',
    counterMove: 'Ask: if I hadn\'t already spent anything, would I choose this now?',
  },
  {
    slug: 'survivorship-bias',
    name: 'Survivorship Bias',
    definition: 'Drawing conclusions only from the cases that made it through.',
    scenario:
      'A magazine profiles ten college dropouts who became billionaires and concludes that leaving college is a smart path to success.',
    options: ['Survivorship Bias', 'Halo Effect', 'False Consensus Effect'],
    explanation:
      'The many dropouts who did not become billionaires are not in the magazine, so the sample only shows the winners.',
    counterMove: 'Ask: who tried the same thing and failed, and why am I not seeing them?',
  },
  {
    slug: 'confirmation-bias-review',
    name: 'Confirmation Bias',
    reviewOf: 'confirmation-bias',
    definition: 'Favoring information that fits what we already believe.',
    scenario:
      'Jamal believes his new diet gives him more energy. He notices every day he feels great and forgets the tired ones, so the diet seems to be working.',
    options: ['Sunk Cost Fallacy', 'Survivorship Bias', 'Confirmation Bias'],
    explanation:
      'Only the days that fit the belief got counted, so the diet looks better than the evidence shows.',
    counterMove: 'Ask: what would I expect to see if I were wrong, and have I looked for it?',
  },
  {
    slug: 'fundamental-attribution-error',
    name: 'Fundamental Attribution Error',
    definition: 'Explaining others\' behavior by their character and overlooking their situation.',
    scenario:
      'A cashier is short with Jordan. Jordan decides the cashier is simply a rude person, without considering that they may be near the end of a twelve-hour shift.',
    options: ['Curse of Knowledge', 'Fundamental Attribution Error', 'Confirmation Bias'],
    explanation:
      'Jordan jumped to a judgment about who the cashier is. Situations explain a lot of behavior, and we tend to underweight them for other people.',
    counterMove: 'Ask: what situation would make a reasonable person act this way?',
  },
  {
    slug: 'status-quo-bias',
    name: 'Status Quo Bias',
    definition: 'Preferring things to stay as they are, even when a change would be better.',
    scenario:
      'A company changes its retirement plan so new employees are enrolled automatically unless they opt out. Participation rises sharply, even though the options are exactly the same as before.',
    options: ['Status Quo Bias', 'Optimism Bias', 'Bias Blind Spot'],
    explanation:
      'Many people stick with whatever the default is. Changing the default changed behavior without changing anyone\'s options.',
    counterMove: 'Ask: if the default were the other option, would I switch to this one?',
  },
  {
    slug: 'halo-effect',
    name: 'Halo Effect',
    definition: 'Letting one good impression color our judgment of unrelated qualities.',
    scenario:
      'A job candidate is confident and well dressed. The interviewer rates them higher on honesty and technical skill, neither of which the interview actually tested.',
    options: ['Anchoring', 'False Consensus Effect', 'Halo Effect'],
    explanation:
      'One positive trait spilled over into ratings of traits the interviewer had no evidence about.',
    counterMove: 'Rate each quality separately, using only the evidence for that quality.',
  },
  {
    slug: 'false-consensus',
    name: 'False Consensus Effect',
    definition: 'Overestimating how many people share our opinions and habits.',
    scenario:
      'Chris loves pineapple on pizza and is surprised to learn that most coworkers don\'t. Chris had assumed nearly everyone agreed.',
    options: ['False Consensus Effect', 'Survivorship Bias', 'Framing Effect'],
    explanation:
      'Our own view feels normal, so we assume it is common. Chris projected a personal preference onto the group.',
    counterMove: 'Ask: how would I actually find out what other people think?',
  },
  {
    slug: 'gamblers-fallacy',
    name: 'Gambler\'s Fallacy',
    definition: 'Believing past random events change the odds of future ones.',
    scenario:
      'A roulette wheel lands on red six times in a row. Dana bets heavily on black, sure that black is "due."',
    options: ['Sunk Cost Fallacy', 'Gambler\'s Fallacy', 'Availability Heuristic'],
    explanation:
      'Each spin is independent. The wheel has no memory, so the odds of black are the same as on any other spin.',
    counterMove: 'Ask: does this process have any memory of past results?',
  },
  {
    slug: 'curse-of-knowledge',
    name: 'Curse of Knowledge',
    definition: 'Forgetting what it is like not to know something we know well.',
    scenario:
      'An expert writes setup instructions for a new app and skips the steps that feel obvious to them. Most beginners get stuck on step two.',
    options: ['Curse of Knowledge', 'Fundamental Attribution Error', 'Halo Effect'],
    explanation:
      'Once we know something, it is hard to imagine not knowing it, so we leave out what beginners need.',
    counterMove: 'Have a newcomer try it, or explain it as if to someone who has never seen it.',
  },
  {
    slug: 'anchoring-review',
    name: 'Anchoring',
    reviewOf: 'anchoring',
    definition: 'Relying too much on the first number or piece of information we see.',
    scenario:
      'A charity form suggests donating $100, $250 or $500. Pia, who planned to give $50, gives $100.',
    options: ['Anchoring', 'Halo Effect', 'Curse of Knowledge'],
    explanation:
      'The suggested amounts set a reference point that pulled the gift upward.',
    counterMove: 'Before you see anyone else\'s number, write down your own estimate.',
  },
  {
    slug: 'automation-bias',
    name: 'Automation Bias',
    definition: 'Trusting automated systems over our own judgment and the evidence in front of us.',
    scenario:
      'A navigation app tells a driver to turn onto a road with a "Road Closed" sign. The driver follows the app and ends up stuck.',
    options: ['Status Quo Bias', 'Automation Bias', 'Anchoring'],
    explanation:
      'The driver let the app override clear evidence. The same thing can happen with AI tools, including this one.',
    counterMove: 'Treat a tool\'s output as a suggestion and check it against what you can see.',
  },
  {
    slug: 'bias-blind-spot',
    name: 'Bias Blind Spot',
    definition: 'Seeing biases in other people more easily than in ourselves.',
    scenario:
      'After reading about cognitive biases, Sam concludes that most people are quite biased, but rates their own judgment as better than average.',
    options: ['Bias Blind Spot', 'Optimism Bias', 'False Consensus Effect'],
    explanation:
      'Learning about biases tends to make us better at spotting them in others, not in ourselves.',
    counterMove: 'Assume you are about as biased as anyone else, and look for where.',
  },
  {
    slug: 'planning-fallacy',
    name: 'Planning Fallacy',
    definition: 'Underestimating how long our own tasks will take, even when we have been late before.',
    scenario:
      'Ravi plans to finish a report in one evening. The last four reports each took about three evenings, but Ravi is confident this one will be different.',
    options: ['Planning Fallacy', 'Sunk Cost Fallacy', 'Bias Blind Spot'],
    explanation:
      'Ravi planned from the best case for this task instead of from how long similar tasks have actually taken.',
    counterMove: 'Start from how long similar tasks really took you, then adjust.',
  },
  {
    slug: 'base-rate-neglect',
    name: 'Base-Rate Neglect',
    definition: 'Ignoring how common something is overall when judging a specific case.',
    scenario:
      'Sam is quiet, loves books, and keeps a tidy desk. Asked whether Sam is more likely a librarian or a salesperson, most people say librarian, even though salespeople outnumber librarians many times over.',
    options: ['Halo Effect', 'Base-Rate Neglect', 'Anchoring'],
    explanation:
      'The description fits a librarian stereotype, but there are so many more salespeople that a quiet, bookish salesperson is still the likelier match.',
    counterMove: 'Ask: how common is each possibility before I look at the details?',
  },
  {
    slug: 'hindsight-bias',
    name: 'Hindsight Bias',
    definition: 'Believing, after something happens, that we saw it coming.',
    scenario:
      'After her team loses the final, Lena tells friends she always knew their defense was too weak. Before the game, she had predicted an easy win.',
    options: ['Confirmation Bias', 'Planning Fallacy', 'Hindsight Bias'],
    explanation:
      'Knowing the outcome reshapes our memory of what we expected, so the result feels like it was predictable all along.',
    counterMove: 'Write predictions down before you know the outcome, then compare.',
  },
  {
    slug: 'authority-bias',
    name: 'Authority Bias',
    definition: 'Giving extra weight to a claim because of who says it, even outside their expertise.',
    scenario:
      'A famous heart surgeon recommends a new budgeting app in an ad. Many viewers download it, trusting the surgeon\'s judgment about personal finance.',
    options: ['Authority Bias', 'Status Quo Bias', 'Planning Fallacy'],
    explanation:
      'Expertise in one field doesn\'t carry over to another, but the surgeon\'s status makes the advice feel credible.',
    counterMove: 'Ask: is this person an expert in this specific question?',
  },
  {
    slug: 'sunk-cost-fallacy-review',
    name: 'Sunk Cost Fallacy',
    reviewOf: 'sunk-cost-fallacy',
    definition: 'Continuing something because of what we have already spent on it.',
    scenario:
      'A company has spent two years on software that still doesn\'t work. Its leaders approve another year of funding because "we\'ve invested too much to stop now."',
    options: ['Status Quo Bias', 'Sunk Cost Fallacy', 'Hindsight Bias'],
    explanation:
      'The two years are spent either way. The only question is whether the next year of funding is worth it.',
    counterMove: 'Ask: if I hadn\'t already spent anything, would I choose this now?',
  },
  {
    slug: 'belief-bias',
    name: 'Belief Bias',
    definition: 'Judging an argument\'s logic by whether we like its conclusion.',
    scenario:
      'Consider: "All flowers need water. Roses need water. So roses are flowers." Many people call this argument logically sound because its conclusion is true.',
    options: ['Gambler\'s Fallacy', 'Confirmation Bias', 'Belief Bias'],
    explanation:
      'Needing water doesn\'t make something a flower, so the reasoning is broken even though the conclusion happens to be true. A believable conclusion hid a bad argument.',
    counterMove: 'Swap in a conclusion you disagree with and check whether the logic still seems fine.',
  },
  {
    slug: 'self-serving-bias',
    name: 'Self-Serving Bias',
    definition: 'Crediting ourselves for successes and blaming circumstances for failures.',
    scenario:
      'When Omar\'s presentation goes well, he credits his preparation. When the next one flops, he blames the projector and a tough audience.',
    options: ['Self-Serving Bias', 'Fundamental Attribution Error', 'Hindsight Bias'],
    explanation:
      'Taking credit for wins and blaming outside factors for losses protects how we feel about ourselves, but it makes it hard to learn from mistakes.',
    counterMove: 'Ask: what part of this outcome was mine, whichever way it went?',
  },
  {
    slug: 'zero-risk-bias',
    name: 'Zero-Risk Bias',
    definition: 'Preferring to eliminate a small risk completely over reducing a bigger risk by more.',
    scenario:
      'A town can either remove a rare contaminant from one well, cutting expected illnesses from 5 to 0, or reduce a common contaminant citywide, cutting illnesses from 50 to 25. Many residents prefer the first plan.',
    options: ['Framing Effect', 'Zero-Risk Bias', 'Status Quo Bias'],
    explanation:
      'The second plan prevents 25 illnesses instead of 5, but getting a risk all the way to zero feels safer.',
    counterMove: 'Compare the total harm prevented, not whether a risk reaches zero.',
  },
  {
    slug: 'forer-effect',
    name: 'Forer Effect',
    definition: 'Rating vague, general descriptions as uniquely accurate about ourselves.',
    scenario:
      'An online quiz tells Mia: "You have a lot of unused potential, and you sometimes doubt whether you\'ve made the right decision." She is amazed at how well it knows her.',
    options: ['Confirmation Bias', 'Bias Blind Spot', 'Forer Effect'],
    explanation:
      'Statements like these fit almost everyone, so they feel personal without saying anything specific.',
    counterMove: 'Ask: would this description fit most people I know?',
  },
  {
    slug: 'outcome-bias',
    name: 'Outcome Bias',
    definition: 'Judging a decision by how it turned out rather than by what was known when it was made.',
    scenario:
      'Jo puts all her savings into a single risky stock on a friend\'s tip, and it triples. Friends praise it as a smart decision.',
    options: ['Outcome Bias', 'Survivorship Bias', 'Gambler\'s Fallacy'],
    explanation:
      'The result was good, but the decision was a gamble with the same information either way. Good outcomes can follow bad decisions, and the reverse.',
    counterMove: 'Ask: would this still look like a good decision if it had turned out badly?',
  },
  {
    slug: 'illusory-truth-effect',
    name: 'Illusory Truth Effect',
    definition: 'Believing a claim more after hearing it repeatedly.',
    scenario:
      'Kai has seen the claim "we only use 10% of our brains" in several videos. Kai can\'t recall any source for it, but it now feels obviously true.',
    options: ['Availability Heuristic', 'Illusory Truth Effect', 'Authority Bias'],
    explanation:
      'Repetition makes a statement feel familiar, and familiarity feels like truth. The 10% claim is a myth.',
    counterMove: 'Ask: do I know why this is true, or have I just heard it a lot?',
  },
  {
    slug: 'availability-heuristic-review',
    name: 'Availability Heuristic',
    reviewOf: 'availability-heuristic',
    definition: 'Judging how likely something is by how easily examples come to mind.',
    scenario:
      'After hearing about a neighbor\'s burglary, Ivy estimates that break-ins in her area are far more common than police records show.',
    options: ['Anchoring', 'Outcome Bias', 'Availability Heuristic'],
    explanation:
      'One vivid, recent story made break-ins easy to picture, so they felt more common than they are.',
    counterMove: 'Ask: what are the actual numbers, not the memorable examples?',
  },
  {
    slug: 'bandwagon-effect',
    name: 'Bandwagon Effect',
    definition: 'Adopting a choice or belief because many others have.',
    scenario:
      'Two restaurants sit side by side. One has a line out the door and the other is empty. Nadia joins the line without checking the menu or any reviews.',
    options: ['Status Quo Bias', 'Halo Effect', 'Bandwagon Effect'],
    explanation:
      'A crowd can be a useful signal, but it can also just mean that others followed the crowd too. Nadia didn\'t check anything else.',
    counterMove: 'Ask: what do I know about this beyond how many people chose it?',
  },
  {
    slug: 'spotlight-effect',
    name: 'Spotlight Effect',
    definition: 'Overestimating how much others notice our appearance and mistakes.',
    scenario:
      'Leo spills coffee on his shirt before a meeting and spends the hour sure that everyone is staring at the stain. Afterward, no one remembers it.',
    options: ['Spotlight Effect', 'Curse of Knowledge', 'Negativity Bias'],
    explanation:
      'We are the center of our own attention, so we assume we are the center of everyone else\'s. Studies find people overestimate how much they are noticed by about double.',
    counterMove: 'Ask: how much did I notice the last time someone else did this?',
  },
  {
    slug: 'ikea-effect',
    name: 'IKEA Effect',
    definition: 'Valuing things more because we made them ourselves.',
    scenario:
      'After two hours assembling a slightly wobbly bookshelf, Ana values it more than a sturdier one from the store and wouldn\'t sell it for what she paid.',
    options: ['Sunk Cost Fallacy', 'IKEA Effect', 'Status Quo Bias'],
    explanation:
      'Successfully building something ourselves raises how much we value it, beyond what it would be worth to anyone else.',
    counterMove: 'Ask: would I value this as much if someone else had made it?',
  },
  {
    slug: 'conjunction-fallacy',
    name: 'Conjunction Fallacy',
    definition: 'Judging a specific combination of events as more likely than one of its parts.',
    scenario:
      'Which is more likely next year: "a major earthquake in California," or "a major earthquake in California that causes a flood"? Many people pick the second.',
    options: ['Availability Heuristic', 'Anchoring', 'Conjunction Fallacy'],
    explanation:
      'Every earthquake that causes a flood is also an earthquake, so the second can never be more likely. Extra detail makes a story vivid, not more probable.',
    counterMove: 'Ask: does this extra detail make it more likely, or just more convincing?',
  },
  {
    slug: 'negativity-bias',
    name: 'Negativity Bias',
    definition: 'Giving more weight to bad experiences and information than to equally good ones.',
    scenario:
      'Rina gets ten kind comments and one critical one on her talk. That night, the criticism is all she can think about.',
    options: ['Negativity Bias', 'Spotlight Effect', 'Confirmation Bias'],
    explanation:
      'Negative information grabs more attention and weighs more, so one criticism can outweigh ten compliments.',
    counterMove: 'Ask: if I weigh the good and the bad equally, what is the overall picture?',
  },
  {
    slug: 'naive-realism',
    name: 'Naive Realism',
    definition: 'Assuming we see the world as it really is, so people who disagree must be uninformed or biased.',
    scenario:
      'Two friends watch a referee\'s close call. Each is sure their view is simply obvious and that the other only sees it differently because of which team they support.',
    options: ['False Consensus Effect', 'Naive Realism', 'Self-Serving Bias'],
    explanation:
      'Each friend treats their own view as plain reality and explains away the other\'s. We rarely notice our own perspective as a perspective.',
    counterMove: 'Ask: what would a reasonable person need to believe to see it the other way?',
  },
  {
    slug: 'framing-effect-review',
    name: 'Framing Effect',
    reviewOf: 'framing-effect',
    definition: 'Reacting differently to the same information depending on how it is presented.',
    scenario:
      'Shoppers prefer ground beef labeled "75% lean" over the same beef labeled "25% fat."',
    options: ['Framing Effect', 'Halo Effect', 'Anchoring'],
    explanation:
      'Both labels describe the same beef. Describing it by what is good rather than what is bad changed the choice.',
    counterMove: 'Restate the choice the other way around and check whether your answer changes.',
  },
  {
    slug: 'clustering-illusion',
    name: 'Clustering Illusion',
    definition: 'Seeing meaningful patterns in random streaks.',
    scenario:
      'Ella\'s playlist is on shuffle and plays three songs by the same artist in a row. She decides the shuffle isn\'t really random.',
    options: ['Gambler\'s Fallacy', 'Confirmation Bias', 'Clustering Illusion'],
    explanation:
      'Random sequences produce streaks more often than we expect. A truly random shuffle often feels less random than one designed to avoid repeats.',
    counterMove: 'Ask: how often would this happen by chance alone?',
  },
  {
    slug: 'reactance',
    name: 'Reactance',
    definition: 'Resisting a request because it feels like a threat to our freedom.',
    scenario:
      'A sign says "Absolutely no phones beyond this point." Rob, who wasn\'t planning to use his phone, suddenly feels a strong urge to check it.',
    options: ['Reactance', 'Status Quo Bias', 'Bandwagon Effect'],
    explanation:
      'Being told we can\'t do something can make it more appealing, as a way of reclaiming our freedom to choose.',
    counterMove: 'Ask: do I actually want this, or do I just not like being told no?',
  },
  {
    slug: 'third-person-effect',
    name: 'Third-Person Effect',
    definition: 'Thinking media messages influence other people more than they influence us.',
    scenario:
      'After a wave of slick ads for a new energy drink, Tom says his friends are being manipulated by the ads but that they have no effect on him.',
    options: ['Halo Effect', 'Third-Person Effect', 'Reactance'],
    explanation:
      'We tend to see others as easier to influence than ourselves, which leaves us less guarded against the same messages.',
    counterMove: 'Ask: if this ad works on other people, why would it not work on me?',
  },
  {
    slug: 'false-memory',
    name: 'False Memory',
    definition: 'Confidently remembering events that never happened, or that happened differently.',
    scenario:
      'Years later, two siblings both vividly remember being the one who found the family\'s lost dog. Only one of them can be right.',
    options: ['Hindsight Bias', 'Self-Serving Bias', 'False Memory'],
    explanation:
      'Memories are rebuilt each time we recall them, so a vivid, confident memory can still be wrong.',
    counterMove: 'Ask: is there a record that could check this memory?',
  },
  {
    slug: 'suggestibility',
    name: 'Suggestibility',
    definition: 'Letting leading questions or later information change what we remember.',
    scenario:
      'After watching a video of a car crash, people asked "How fast were the cars going when they smashed into each other?" recall higher speeds, and some remember broken glass that was never there.',
    options: ['Suggestibility', 'Curse of Knowledge', 'Status Quo Bias'],
    explanation:
      'The word "smashed" changed the memory itself, not just the answer. Information we hear later can quietly rewrite what we think we saw.',
    counterMove: 'Ask: could the way I was asked have shaped what I remember?',
  },
  {
    slug: 'in-group-favoritism',
    name: 'In-Group Favoritism',
    definition: 'Favoring people in our own group, even when the groups are arbitrary.',
    scenario:
      'Volunteers are split into two teams by a coin flip. Asked to divide a bonus, most give more to their own team, even though they have never met anyone on either team.',
    options: ['Bandwagon Effect', 'In-Group Favoritism', 'False Consensus Effect'],
    explanation:
      'A team assigned by a coin flip was enough to make people favor "us" over "them."',
    counterMove: 'Ask: would I decide the same way if this person were on the other team?',
  },
  {
    slug: 'survivorship-bias-review',
    name: 'Survivorship Bias',
    reviewOf: 'survivorship-bias',
    definition: 'Drawing conclusions only from the cases that made it through.',
    scenario:
      'A fan of old houses says buildings from a century ago were built better, pointing to the sturdy old homes still standing in town.',
    options: ['Hindsight Bias', 'Survivorship Bias', 'Halo Effect'],
    explanation:
      'The badly built houses from that era have mostly been torn down, so only the best ones are left to see.',
    counterMove: 'Ask: who tried the same thing and failed, and why am I not seeing them?',
  },
  {
    slug: 'loss-aversion',
    name: 'Loss Aversion',
    definition: 'Feeling a loss more strongly than a gain of the same size.',
    scenario:
      'Ben is offered a coin flip: heads he wins $120, tails he loses $100. The odds favor him, but he turns it down because losing $100 would sting too much.',
    options: ['Framing Effect', 'Loss Aversion', 'Status Quo Bias'],
    explanation:
      'A $100 loss feels bigger to Ben than a $120 gain, so he refuses a bet that is in his favor.',
    counterMove: 'Ask: if I take bets like this many times, will I come out ahead?',
  },
  {
    slug: 'endowment-effect',
    name: 'Endowment Effect',
    definition: 'Valuing something more just because we own it.',
    scenario:
      'Rosa got a free concert ticket. She would never pay more than $40 for one, but she refuses an offer of $90 for hers.',
    options: ['Sunk Cost Fallacy', 'Anchoring', 'Endowment Effect'],
    explanation:
      'Owning the ticket raised its value in Rosa\'s eyes. Selling it feels like a loss, so she asks for much more than she would pay.',
    counterMove: 'Ask: if I did not own this, how much would I pay to get it?',
  },
  {
    slug: 'decoy-effect',
    name: 'Decoy Effect',
    definition: 'Changing our choice between two options when a clearly worse third option is added.',
    scenario:
      'A cinema sells small popcorn for $3 and large for $7. Few buy large. Then it adds a medium for $6.50, and large sales jump, though almost nobody buys the medium.',
    options: ['Decoy Effect', 'Anchoring', 'Bandwagon Effect'],
    explanation:
      'The medium exists to make the large look like a bargain. It changed which of the original two options people picked.',
    counterMove: 'Remove the option you would never pick, then choose between the rest.',
  },
  {
    slug: 'mere-exposure-effect',
    name: 'Mere Exposure Effect',
    definition: 'Liking something more simply because we have seen it often.',
    scenario:
      'Omar thought a new song on the radio was dull. After hearing it in shops and ads all month, he catches himself humming it and now says he likes it.',
    options: ['Illusory Truth Effect', 'Mere Exposure Effect', 'Bandwagon Effect'],
    explanation:
      'Nothing about the song changed. Repeated contact alone made it feel familiar, and familiar feels good.',
    counterMove: 'Ask: do I like this, or have I just seen it a lot?',
  },
  {
    slug: 'peak-end-rule',
    name: 'Peak-End Rule',
    definition: 'Judging an experience mostly by its most intense moment and its ending.',
    scenario:
      'A family has a mostly rainy, boring week at the beach. On the last evening they see a stunning sunset. Back home, they all call it a great holiday.',
    options: ['Hindsight Bias', 'Negativity Bias', 'Peak-End Rule'],
    explanation:
      'Memory gave extra weight to the best moment and the ending. The many dull days barely counted.',
    counterMove: 'Ask: how did it feel day by day, not just at the high point and the end?',
  },
  {
    slug: 'overconfidence-effect',
    name: 'Overconfidence Effect',
    definition: 'Being more sure of our judgments than our accuracy justifies.',
    scenario:
      'In a quiz, Tara marks each answer she is "99% sure" of. Afterwards she finds that about one in five of those answers were wrong.',
    options: ['Overconfidence Effect', 'Curse of Knowledge', 'Bias Blind Spot'],
    explanation:
      'If Tara were well calibrated, about 99 in 100 of those answers would be right. Her confidence ran well ahead of her accuracy.',
    counterMove: 'Track your predictions and check how often "sure" was actually right.',
  },
  {
    slug: 'halo-effect-review',
    name: 'Halo Effect',
    reviewOf: 'halo-effect',
    definition: 'Letting one good impression color our judgment of unrelated qualities.',
    scenario:
      'A restaurant has beautiful decor and friendly staff. Diners rate the food as excellent, even though a blind taste test later shows it is average.',
    options: ['Authority Bias', 'Halo Effect', 'Bandwagon Effect'],
    explanation:
      'The pleasant room and service spilled over onto the food, which diners had judged as if it shared those qualities.',
    counterMove: 'Rate each quality separately, using only the evidence for that quality.',
  },
  {
    slug: 'illusion-of-control',
    name: 'Illusion of Control',
    definition: 'Believing we can influence outcomes that are really down to chance.',
    scenario:
      'In a dice game, Leo throws hard when he needs a high number and gently when he needs a low one. He is sure it helps.',
    options: ['Gambler\'s Fallacy', 'Clustering Illusion', 'Illusion of Control'],
    explanation:
      'How Leo throws has no effect on a fair die. Taking an active part makes chance feel like skill.',
    counterMove: 'Ask: would the result be any different if someone else did this for me?',
  },
  {
    slug: 'regression-fallacy',
    name: 'Regression Fallacy',
    definition: 'Crediting a cause for a change that was just a return toward normal.',
    scenario:
      'A coach yells at the team after their worst game of the season. The next game they play better, and the coach concludes that yelling works.',
    options: ['Regression Fallacy', 'Outcome Bias', 'Self-Serving Bias'],
    explanation:
      'An unusually bad game is usually followed by a more ordinary one, with or without yelling. The improvement was likely to happen anyway.',
    counterMove: 'Ask: was the starting point unusual, and would things have bounced back anyway?',
  },
  {
    slug: 'scope-insensitivity',
    name: 'Scope Insensitivity',
    definition: 'Not adjusting how much we care to the size of the problem.',
    scenario:
      'One group is asked how much they would give to save 2,000 birds from an oil spill. Another is asked about 200,000 birds. Both groups offer about the same amount.',
    options: ['Base-Rate Neglect', 'Scope Insensitivity', 'Anchoring'],
    explanation:
      'A hundred times more birds barely changed what people would give. The feeling responds to one image, not to the number.',
    counterMove: 'Ask: if the number were ten times larger or smaller, should my answer change?',
  },
  {
    slug: 'present-bias',
    name: 'Present Bias',
    definition: 'Giving too much weight to rewards now over larger rewards later.',
    scenario:
      'Asked in January, Nina says she will start saving in March. When March comes, she would rather spend the money now and plans to start saving in June.',
    options: ['Planning Fallacy', 'Status Quo Bias', 'Present Bias'],
    explanation:
      'From far away, the later benefit looks worth it. Once the cost is today, the present wins again.',
    counterMove: 'Decide in advance and make it automatic, so "now" never gets a vote.',
  },
  {
    slug: 'omission-bias',
    name: 'Omission Bias',
    definition: 'Judging harm caused by doing something as worse than equal harm caused by doing nothing.',
    scenario:
      'A parent skips a vaccine that has a tiny risk of side effects, even though not vaccinating carries a much larger risk of the illness itself.',
    options: ['Omission Bias', 'Zero-Risk Bias', 'Negativity Bias'],
    explanation:
      'Harm from acting feels like our fault, while harm from not acting feels like bad luck. So the bigger risk of inaction was accepted.',
    counterMove: 'Compare the outcomes of acting and not acting as if both were choices.',
  },
  {
    slug: 'ambiguity-aversion',
    name: 'Ambiguity Aversion',
    definition: 'Preferring known risks over unknown ones, even when the unknown may be better.',
    scenario:
      'Jar A has 50 red and 50 blue marbles. Jar B has 100 marbles in an unknown mix. Asked to bet on drawing red, most people pick Jar A, and they also pick Jar A when asked to bet on blue.',
    options: ['Loss Aversion', 'Status Quo Bias', 'Ambiguity Aversion'],
    explanation:
      'Picking Jar A for both bets cannot be explained by beliefs about the mix. People simply avoid odds they cannot see.',
    counterMove: 'Ask: am I avoiding this because it is worse, or just because it is less known?',
  },
  {
    slug: 'gamblers-fallacy-review',
    name: 'Gambler\'s Fallacy',
    reviewOf: 'gamblers-fallacy',
    definition: 'Believing past random events change the odds of future ones.',
    scenario:
      'A couple has three daughters. Expecting their fourth child, they tell friends it is "surely a boy this time."',
    options: ['Gambler\'s Fallacy', 'Clustering Illusion', 'Hindsight Bias'],
    explanation:
      'Each birth is about 50/50 no matter what came before. Earlier children do not make a boy "due."',
    counterMove: 'Ask: does this process have any memory of past results?',
  },
  {
    slug: 'certainty-effect',
    name: 'Certainty Effect',
    definition: 'Overvaluing a sure thing compared with an outcome that is merely very likely.',
    scenario:
      'People pay much more to cut a risk from 1% to 0% than from 4% to 3%, even though both cut the risk by the same amount.',
    options: ['Framing Effect', 'Certainty Effect', 'Base-Rate Neglect'],
    explanation:
      'Removing the last bit of risk feels special. The same one-point drop elsewhere seems hardly worth paying for.',
    counterMove: 'Compare the size of each change, not whether it ends at zero or one hundred.',
  },
  {
    slug: 'mental-accounting',
    name: 'Mental Accounting',
    definition: 'Treating money differently depending on where it came from or what we labeled it for.',
    scenario:
      'Kai carries a credit card balance at 20% interest. When he gets a $500 tax refund, he spends it on a weekend away because it feels like "bonus money."',
    options: ['Present Bias', 'Sunk Cost Fallacy', 'Mental Accounting'],
    explanation:
      'A dollar is a dollar. Kai filed the refund under "fun" instead of using it to pay off expensive debt.',
    counterMove: 'Ask: would I spend it this way if it came from my regular pay?',
  },
  {
    slug: 'projection-bias',
    name: 'Projection Bias',
    definition: 'Assuming our future tastes and needs will match how we feel right now.',
    scenario:
      'Ana goes grocery shopping on an empty stomach and fills her cart with snacks. Most of them are still in the cupboard weeks later.',
    options: ['Projection Bias', 'Present Bias', 'Planning Fallacy'],
    explanation:
      'Ana shopped for the hungry person she was in the store, not the person who would be eating at home.',
    counterMove: 'Ask: will I still want this when I am not tired, hungry, or excited?',
  },
  {
    slug: 'hot-cold-empathy-gap',
    name: 'Hot-Cold Empathy Gap',
    definition: 'Underestimating how much strong feelings will change our behavior.',
    scenario:
      'Calm and full after lunch, Ravi promises that at tonight\'s party he will not touch the dessert table. By 9 p.m. he is on his third slice of cake.',
    options: ['Restraint Bias', 'Hot-Cold Empathy Gap', 'Optimism Bias'],
    explanation:
      'In a calm state, Ravi could not imagine how strong the craving would be. He planned for the wrong version of himself.',
    counterMove: 'Plan for how you will feel in the moment, not how you feel while planning.',
  },
  {
    slug: 'affect-heuristic',
    name: 'Affect Heuristic',
    definition: 'Letting how we feel about something drive our judgment of its risks and benefits.',
    scenario:
      'Mei loves her local coffee chain and dislikes a new energy drink. Asked about health, she rates the coffee as low risk and high benefit, and the drink the opposite, though both have similar caffeine.',
    options: ['Halo Effect', 'Confirmation Bias', 'Affect Heuristic'],
    explanation:
      'A good feeling made risks seem small and benefits large; a bad feeling did the reverse. The facts did not decide it.',
    counterMove: 'Judge the risks and the benefits separately, each with its own evidence.',
  },
  {
    slug: 'representativeness-heuristic',
    name: 'Representativeness Heuristic',
    definition: 'Judging likelihood by how much something resembles a typical case.',
    scenario:
      'Sophie is quiet and loves poetry. Asked if she is more likely a librarian or a salesperson, most people say librarian, though there are many times more salespeople.',
    options: ['Representativeness Heuristic', 'Halo Effect', 'Forer Effect'],
    explanation:
      'Sophie fits the image of a librarian, so that answer feels right. How common each job is barely got a thought.',
    counterMove: 'Ask: before the description, how likely was each option?',
  },
  {
    slug: 'planning-fallacy-review',
    name: 'Planning Fallacy',
    reviewOf: 'planning-fallacy',
    definition: 'Underestimating how long our own tasks will take, even when we have been late before.',
    scenario:
      'Every year, Eli plans to do his taxes in one evening. Every year it takes most of a weekend. This year he again blocks out one evening.',
    options: ['Planning Fallacy', 'Overconfidence Effect', 'Present Bias'],
    explanation:
      'Eli plans from the best-case picture of this year\'s task, ignoring his own record of how long it really takes.',
    counterMove: 'Start from how long similar tasks really took you, then adjust.',
  },
  {
    slug: 'law-of-small-numbers',
    name: 'Law of Small Numbers',
    definition: 'Drawing firm conclusions from too few examples.',
    scenario:
      'A new restaurant gets three five-star reviews in its first week. Nico tells everyone it is the best restaurant in town.',
    options: ['Bandwagon Effect', 'Law of Small Numbers', 'Halo Effect'],
    explanation:
      'Three reviews could easily be friends or luck. Small samples swing wildly, so they say little about the long run.',
    counterMove: 'Ask: how many cases is this based on, and could chance explain it?',
  },
  {
    slug: 'illusory-correlation',
    name: 'Illusory Correlation',
    definition: 'Seeing a link between two things that are not actually related.',
    scenario:
      'Nurses on one ward are sure more babies are born during a full moon. The hospital\'s records show no difference.',
    options: ['Availability Heuristic', 'Gambler\'s Fallacy', 'Illusory Correlation'],
    explanation:
      'Busy nights under a full moon are memorable, and busy nights without one are forgotten. That makes a link appear where none exists.',
    counterMove: 'Count all four cases: with and without the cause, with and without the effect.',
  },
  {
    slug: 'belief-perseverance',
    name: 'Belief Perseverance',
    definition: 'Holding on to a belief even after the evidence for it has been discredited.',
    scenario:
      'Students are told they did very well at a task. Later they learn the scores were made up. They still believe they are unusually good at it.',
    options: ['Belief Perseverance', 'Self-Serving Bias', 'Anchoring'],
    explanation:
      'The students had built reasons around the fake feedback. When the evidence was removed, the belief stayed standing.',
    counterMove: 'Ask: if I had never seen that evidence, would I believe this?',
  },
  {
    slug: 'effort-justification',
    name: 'Effort Justification',
    definition: 'Valuing something more because it cost us a lot of effort or pain.',
    scenario:
      'Club members who went through a tough, embarrassing initiation rate a dull club meeting as more interesting than those who joined with no initiation.',
    options: ['Sunk Cost Fallacy', 'Effort Justification', 'IKEA Effect'],
    explanation:
      'After paying a high price to join, it is uncomfortable to admit the club is boring, so members value it more.',
    counterMove: 'Ask: would I rate this the same if it had been easy to get?',
  },
  {
    slug: 'choice-supportive-bias',
    name: 'Choice-Supportive Bias',
    definition: 'Remembering our past choices as better than they were.',
    scenario:
      'A year after picking between two job offers, Lina remembers her chosen job as having the better pay and the other as having a long commute. Neither is true.',
    options: ['Hindsight Bias', 'Self-Serving Bias', 'Choice-Supportive Bias'],
    explanation:
      'Lina\'s memory credited her pick with good features and loaded the rejected option with bad ones.',
    counterMove: 'Write down the pros and cons when you decide, and reread them later.',
  },
  {
    slug: 'rosy-retrospection',
    name: 'Rosy Retrospection',
    definition: 'Remembering past events as more pleasant than they felt at the time.',
    scenario:
      'During a cycling trip, riders report rain, sore legs and arguments. Weeks later, they describe the trip as wonderful and can barely recall the bad parts.',
    options: ['Rosy Retrospection', 'Peak-End Rule', 'False Memory'],
    explanation:
      'The everyday discomforts faded from memory faster than the good moments, so the trip looks better looking back.',
    counterMove: 'Check notes or messages from the time, not just your memory of it.',
  },
  {
    slug: 'hindsight-bias-review',
    name: 'Hindsight Bias',
    reviewOf: 'hindsight-bias',
    definition: 'Believing, after something happens, that we saw it coming.',
    scenario:
      'Before a big match, Zoe says it could go either way. After the underdog wins, she tells friends she always knew they would pull it off.',
    options: ['Choice-Supportive Bias', 'Outcome Bias', 'Hindsight Bias'],
    explanation:
      'Knowing the result made it feel obvious, and Zoe rewrote her memory of how unsure she had been.',
    counterMove: 'Write predictions down before you know the outcome, then compare.',
  },
  {
    slug: 'illusion-of-explanatory-depth',
    name: 'Illusion of Explanatory Depth',
    definition: 'Believing we understand how something works in more detail than we do.',
    scenario:
      'Asked to rate how well he understands a zipper, Finn says 6 out of 7. Asked to explain step by step how it works, he stalls, and lowers his rating to 2.',
    options: ['Overconfidence Effect', 'Curse of Knowledge', 'Illusion of Explanatory Depth'],
    explanation:
      'Being familiar with a zipper felt like understanding it. Trying to explain it showed how thin that knowledge was.',
    counterMove: 'Try to explain it step by step, out loud or on paper, before you rate your understanding.',
  },
  {
    slug: 'illusion-of-transparency',
    name: 'Illusion of Transparency',
    definition: 'Overestimating how clearly others can see our thoughts and feelings.',
    scenario:
      'Before a speech, Ivy\'s hands shake and her heart races. Afterwards she is sure the audience saw how nervous she was. Most of them noticed nothing.',
    options: ['Illusion of Transparency', 'Negativity Bias', 'False Consensus Effect'],
    explanation:
      'Ivy felt her nerves so strongly that she assumed they were visible. Inner states leak out much less than we think.',
    counterMove: 'Ask: what could others actually see, as opposed to what I felt?',
  },
  {
    slug: 'actor-observer-bias',
    name: 'Actor-Observer Bias',
    definition: 'Blaming our own mistakes on the situation but others\' mistakes on their character.',
    scenario:
      'When Owen is late, it is because of traffic. When his colleague is late, Owen thinks she is just disorganized.',
    options: ['Self-Serving Bias', 'Actor-Observer Bias', 'Halo Effect'],
    explanation:
      'Owen sees the circumstances behind his own lateness but only the person behind hers. The same act gets two different explanations.',
    counterMove: 'Ask: what excuse would I give if I had done exactly the same thing?',
  },
  {
    slug: 'just-world-hypothesis',
    name: 'Just-World Hypothesis',
    definition: 'Assuming people generally get what they deserve.',
    scenario:
      'Hearing that a neighbor\'s bike was stolen, Paul\'s first thought is that she must have been careless, though she had locked it properly.',
    options: ['Fundamental Attribution Error', 'Hindsight Bias', 'Just-World Hypothesis'],
    explanation:
      'Believing bad things only happen to careless people makes the world feel safer. So Paul looked for a fault that was not there.',
    counterMove: 'Ask: could this have happened to someone who did everything right?',
  },
  {
    slug: 'out-group-homogeneity',
    name: 'Out-Group Homogeneity',
    definition: 'Seeing members of other groups as more alike than members of our own.',
    scenario:
      'Students at one college describe their classmates as all very different, but describe students at the rival college as "all the same type."',
    options: ['Out-Group Homogeneity', 'False Consensus Effect', 'Bandwagon Effect'],
    explanation:
      'We know many people in our own group and see their differences. With outsiders, we see the label more than the individuals.',
    counterMove: 'Ask: how many people from that group do I actually know well?',
  },
  {
    slug: 'reactive-devaluation',
    name: 'Reactive Devaluation',
    definition: 'Valuing a proposal less because it came from the other side.',
    scenario:
      'Two neighbors argue over a shared fence. When one suggests splitting the cost evenly, the other rejects it as a trick, though it was what he had wanted all along.',
    options: ['Reactance', 'Belief Bias', 'Reactive Devaluation'],
    explanation:
      'The offer itself was fair. Coming from the other party made it seem suspicious and less valuable.',
    counterMove: 'Ask: how would I rate this offer if it came from someone on my side?',
  },
  {
    slug: 'base-rate-neglect-review',
    name: 'Base-Rate Neglect',
    reviewOf: 'base-rate-neglect',
    definition: 'Ignoring how common something is overall when judging a specific case.',
    scenario:
      'A test for a rare condition is 95% accurate. Hugo tests positive and is sure he has it, though only 1 in 1,000 people do, so most positive results are false alarms.',
    options: ['Base-Rate Neglect', 'Availability Heuristic', 'Representativeness Heuristic'],
    explanation:
      'When a condition is very rare, even a good test produces far more false positives than true ones. Hugo looked only at the test, not how rare the condition is.',
    counterMove: 'Ask: how common is each possibility before I look at the details?',
  },
  {
    slug: 'hostile-attribution-bias',
    name: 'Hostile Attribution Bias',
    definition: 'Reading hostile intent into others\' unclear actions.',
    scenario:
      'Someone bumps into Ty in a crowded hallway and spills his coffee. Ty is sure it was on purpose, though the hallway is packed.',
    options: ['Negativity Bias', 'Hostile Attribution Bias', 'Spotlight Effect'],
    explanation:
      'An accident is the likeliest explanation in a crowd. Ty filled the gap with bad intent.',
    counterMove: 'Ask: what is the most innocent explanation, and how likely is it?',
  },
  {
    slug: 'not-invented-here-bias',
    name: 'Not-Invented-Here Bias',
    definition: 'Rejecting ideas or tools because they came from outside our group.',
    scenario:
      'A software team spends six months building its own login system, though a well-tested free one already exists, because "we know our code better."',
    options: ['IKEA Effect', 'Status Quo Bias', 'Not-Invented-Here Bias'],
    explanation:
      'The outside solution was good enough and cheaper. Its outside origin made the team distrust it.',
    counterMove: 'Judge outside ideas by the same tests you would use for your own.',
  },
  {
    slug: 'ostrich-effect',
    name: 'Ostrich Effect',
    definition: 'Avoiding information we fear will be bad news.',
    scenario:
      'When the stock market drops, Lucy stops checking her savings account for weeks. When it rises, she checks every day.',
    options: ['Ostrich Effect', 'Loss Aversion', 'Confirmation Bias'],
    explanation:
      'Lucy avoids looking when the news might hurt. Not looking does not change the numbers, only her ability to act on them.',
    counterMove: 'Set a regular time to check, whatever you expect to find.',
  },
  {
    slug: 'information-bias',
    name: 'Information Bias',
    definition: 'Seeking more information even when it cannot change the decision.',
    scenario:
      'Jade has narrowed two laptops down to identical specs and prices. She spends another week reading reviews, though she already said any review would leave her undecided.',
    options: ['Status Quo Bias', 'Information Bias', 'Planning Fallacy'],
    explanation:
      'More information only helps if it could change the choice. Here it could not, so the extra searching just cost time.',
    counterMove: 'Ask: what could I learn that would make me choose differently?',
  },
  {
    slug: 'restraint-bias',
    name: 'Restraint Bias',
    definition: 'Overestimating our ability to resist temptation.',
    scenario:
      'Sure of his willpower, Marco keeps a big bag of chips on his desk "to prove he won\'t eat them." By Friday the bag is empty.',
    options: ['Overconfidence Effect', 'Present Bias', 'Restraint Bias'],
    explanation:
      'Marco trusted his self-control and put himself next to temptation. Those most confident in their restraint often take on the most temptation.',
    counterMove: 'Make temptation hard to reach instead of relying on willpower.',
  },
  {
    slug: 'hard-easy-effect',
    name: 'Hard-Easy Effect',
    definition: 'Being overconfident on hard questions and underconfident on easy ones.',
    scenario:
      'In a trivia game, Amir feels shaky about easy questions he gets right, but is quite sure of his answers to the hardest ones, which he mostly gets wrong.',
    options: ['Hard-Easy Effect', 'Overconfidence Effect', 'Bias Blind Spot'],
    explanation:
      'Amir\'s confidence did not track difficulty. It was too low where he was strong and too high where he was weak.',
    counterMove: 'On hard questions, lower your confidence; on easy ones, trust it a bit more.',
  },
  {
    slug: 'loss-aversion-review',
    name: 'Loss Aversion',
    reviewOf: 'loss-aversion',
    definition: 'Feeling a loss more strongly than a gain of the same size.',
    scenario:
      'A shop tells customers that paying cash avoids a $2 card fee. Another shop calls the same price gap a $2 cash discount. Far more people pay cash at the first shop.',
    options: ['Decoy Effect', 'Loss Aversion', 'Anchoring'],
    explanation:
      'A fee feels like losing $2, while a discount feels like gaining $2. The loss pushed more people to change how they paid.',
    counterMove: 'Ask: if I take bets like this many times, will I come out ahead?',
  },
  {
    slug: 'better-than-average-effect',
    name: 'Better-Than-Average Effect',
    definition: 'Rating ourselves above average on most positive traits.',
    scenario:
      'In a survey, most drivers rate themselves as safer and more skilled than the average driver.',
    options: ['Better-Than-Average Effect', 'Self-Serving Bias', 'False Consensus Effect'],
    explanation:
      'Most people cannot be above average. We know our own good intentions and judge others by their worst moments.',
    counterMove: 'Ask: what evidence would a neutral observer use to rank me?',
  },
  {
    slug: 'egocentric-bias',
    name: 'Egocentric Bias',
    definition: 'Overestimating our own share of a joint effort.',
    scenario:
      'Each roommate is asked what share of the housework they do. The answers add up to 150%.',
    options: ['Spotlight Effect', 'Egocentric Bias', 'Better-Than-Average Effect'],
    explanation:
      'Each person remembers their own work in detail but sees only part of what the others do, so everyone overclaims.',
    counterMove: 'Ask: what have the others done that I might not have seen?',
  },
  {
    slug: 'social-desirability-bias',
    name: 'Social Desirability Bias',
    definition: 'Answering questions in the way that will look good to others.',
    scenario:
      'In a face-to-face survey, most people say they exercise three times a week. Fitness trackers worn by the same people show about half that.',
    options: ['Illusion of Transparency', 'Bandwagon Effect', 'Social Desirability Bias'],
    explanation:
      'People reported the answer that sounds good, not the true one. This skews surveys on any topic with a "right" answer.',
    counterMove: 'Ask: would I answer the same way if nobody could ever see it?',
  },
  {
    slug: 'observer-expectancy-effect',
    name: 'Observer-Expectancy Effect',
    definition: 'Expectations of the person measuring something shaping the result.',
    scenario:
      'Students timing rats in a maze are told some rats are "bright" and others "dull." The rats are identical, but the "bright" ones get better times.',
    options: ['Observer-Expectancy Effect', 'Confirmation Bias', 'Authority Bias'],
    explanation:
      'The students\' expectations changed how they handled and timed the rats. The labels shaped the data.',
    counterMove: 'Where you can, measure without knowing which group is which.',
  },
  {
    slug: 'compromise-effect',
    name: 'Compromise Effect',
    definition: 'Picking the middle option because it seems like a safe compromise.',
    scenario:
      'A shop sells a basic camera for $150 and a mid-range one for $300. When it adds a $600 pro model, sales of the $300 camera rise sharply.',
    options: ['Anchoring', 'Compromise Effect', 'Bandwagon Effect'],
    explanation:
      'The new top model made the $300 camera the middle choice. Middle options feel reasonable, so more people picked it.',
    counterMove: 'Ask: which option would I pick if only these two were on offer?',
  },
  {
    slug: 'contrast-effect',
    name: 'Contrast Effect',
    definition: 'Judging something by comparison with what we just saw, not on its own.',
    scenario:
      'An estate agent first shows a couple a run-down, overpriced flat. The next flat, which is only average, suddenly looks great to them.',
    options: ['Halo Effect', 'Framing Effect', 'Contrast Effect'],
    explanation:
      'The poor first flat set the comparison. Next to it, an ordinary flat looked better than it really was.',
    counterMove: 'Ask: how would I rate this if I had seen it first?',
  },
  {
    slug: 'fundamental-attribution-error-review',
    name: 'Fundamental Attribution Error',
    reviewOf: 'fundamental-attribution-error',
    definition: 'Explaining others\' behavior by their character and overlooking their situation.',
    scenario:
      'People read an essay they are told was assigned to the writer, who had no choice of side. They still assume the essay shows the writer\'s real opinion.',
    options: ['Fundamental Attribution Error', 'Confirmation Bias', 'Authority Bias'],
    explanation:
      'Even knowing the side was assigned, readers credited the writer\'s views instead of the instructions.',
    counterMove: 'Ask: what situation would make a reasonable person act this way?',
  },
  {
    slug: 'distinction-bias',
    name: 'Distinction Bias',
    definition: 'Overvaluing small differences when comparing options side by side.',
    scenario:
      'In the shop, Hana pays $300 extra for a TV with a slightly sharper picture. At home, watching on its own, she cannot see any difference.',
    options: ['Contrast Effect', 'Decoy Effect', 'Distinction Bias'],
    explanation:
      'Side by side, a tiny gap looked important. In daily use, nobody makes that comparison.',
    counterMove: 'Ask: would I notice this difference if I only had one of them?',
  },
  {
    slug: 'unit-bias',
    name: 'Unit Bias',
    definition: 'Treating one portion as the right amount, whatever its size.',
    scenario:
      'At a party, guests take one scoop of nuts each time they pass the bowl. When the scoop is swapped for a bigger one, they eat far more.',
    options: ['Unit Bias', 'Mere Exposure Effect', 'Anchoring'],
    explanation:
      'One scoop felt like a normal serving, whatever the scoop held. The size of the unit set how much people ate.',
    counterMove: 'Decide how much you want first, then measure it out.',
  },
  {
    slug: 'focusing-illusion',
    name: 'Focusing Illusion',
    definition: 'Overestimating how much one factor affects happiness while we are thinking about it.',
    scenario:
      'Asked whether people in sunny places are happier, most people say yes. Surveys find people in sunny and rainy regions are about equally satisfied with life.',
    options: ['Availability Heuristic', 'Focusing Illusion', 'Halo Effect'],
    explanation:
      'Thinking about the weather made it seem important. In daily life, people mostly think about other things.',
    counterMove: 'Ask: how much will I actually think about this on an ordinary day?',
  },
  {
    slug: 'impact-bias',
    name: 'Impact Bias',
    definition: 'Overestimating how strong and lasting our future feelings will be.',
    scenario:
      'Before the results, Jun predicts that failing his driving test would ruin his month. He fails, feels bad for a day or two, and is fine by the weekend.',
    options: ['Negativity Bias', 'Planning Fallacy', 'Impact Bias'],
    explanation:
      'People adapt faster than they expect. Jun forecast a long, deep low that never came.',
    counterMove: 'Ask: how did I feel a week after a similar setback in the past?',
  },
  {
    slug: 'identifiable-victim-effect',
    name: 'Identifiable Victim Effect',
    definition: 'Helping one named person more readily than many unnamed ones.',
    scenario:
      'One appeal shows a photo of a single hungry child named Rokia. Another gives statistics about millions of hungry children. People donate much more to the first.',
    options: ['Identifiable Victim Effect', 'Scope Insensitivity', 'Framing Effect'],
    explanation:
      'A face and a name stir feelings that numbers do not, even when the numbers describe far more need.',
    counterMove: 'Ask: how many people does this help, and how does that compare with other options?',
  },
  {
    slug: 'money-illusion',
    name: 'Money Illusion',
    definition: 'Thinking in amounts of money instead of what that money can buy.',
    scenario:
      'Tom gets a 2% raise in a year when prices rise 4%. He feels richer, even though his pay now buys less.',
    options: ['Mental Accounting', 'Money Illusion', 'Anchoring'],
    explanation:
      'The number on Tom\'s payslip went up, but its buying power went down. He judged the number, not the value.',
    counterMove: 'Ask: after rising prices, can I buy more or less than before?',
  },
  {
    slug: 'status-quo-bias-review',
    name: 'Status Quo Bias',
    reviewOf: 'status-quo-bias',
    definition: 'Preferring things to stay as they are, even when a change would be better.',
    scenario:
      'Ella has stayed on the same phone plan for six years. A cheaper plan with more data is a two-minute switch away, but she never gets around to it.',
    options: ['Sunk Cost Fallacy', 'Loss Aversion', 'Status Quo Bias'],
    explanation:
      'Staying put feels like no decision at all, so the better option keeps losing by default.',
    counterMove: 'Ask: if the default were the other option, would I switch to this one?',
  },
  {
    slug: 'less-is-more-effect',
    name: 'Less-Is-More Effect',
    definition: 'Valuing a smaller set more than a larger set that includes it, when judged alone.',
    scenario:
      'One group prices a set of 24 intact dishes. Another prices the same 24 dishes plus 16 more, some of them broken. The second, larger set is given a lower price.',
    options: ['Contrast Effect', 'Less-Is-More Effect', 'Decoy Effect'],
    explanation:
      'The broken pieces lowered the average quality, and people judged by the average, not the total.',
    counterMove: 'Ask: does adding this actually take anything away from what I get?',
  },
  {
    slug: 'pluralistic-ignorance',
    name: 'Pluralistic Ignorance',
    definition: 'Privately disagreeing with a norm while wrongly thinking everyone else accepts it.',
    scenario:
      'A lecturer asks if there are any questions. Nobody raises a hand, though most students are confused. Each assumes the others understood.',
    options: ['Bandwagon Effect', 'Spotlight Effect', 'Pluralistic Ignorance'],
    explanation:
      'Everyone read the others\' silence as understanding, so each person hid their own confusion too.',
    counterMove: 'Ask: is everyone else\'s silence really agreement, or are they waiting like me?',
  },
  {
    slug: 'bystander-effect',
    name: 'Bystander Effect',
    definition: 'Being less likely to help when other people are around.',
    scenario:
      'A man drops his groceries on a busy station platform. Dozens walk past. On a quiet street, the first passer-by stops to help.',
    options: ['Bystander Effect', 'Pluralistic Ignorance', 'Fundamental Attribution Error'],
    explanation:
      'In a crowd, each person feels less responsible and assumes someone else will step in.',
    counterMove: 'Act as if you are the only one there, and help or point at one person to help.',
  },
  {
    slug: 'groupthink',
    name: 'Groupthink',
    definition: 'A close group pushing for agreement and shutting out doubts.',
    scenario:
      'A planning committee loves its new festival idea. Two members have doubts about the budget but keep quiet to avoid spoiling the mood. The festival loses money.',
    options: ['Bandwagon Effect', 'Groupthink', 'Planning Fallacy'],
    explanation:
      'The wish to stay united silenced the doubts the group most needed to hear.',
    counterMove: 'Ask someone to argue against the plan, and invite doubts before deciding.',
  },
  {
    slug: 'shared-information-bias',
    name: 'Shared Information Bias',
    definition: 'Groups spending their time on what everyone already knows.',
    scenario:
      'A hiring panel discusses the facts all members read in the CV. Each member knows one unique detail about the candidate, but these are barely mentioned.',
    options: ['Confirmation Bias', 'Groupthink', 'Shared Information Bias'],
    explanation:
      'Common facts are easy to bring up and get repeated. The unique facts, which add the most, go unsaid.',
    counterMove: 'Ask each person: what do you know that the rest of us might not?',
  },
  {
    slug: 'illusion-of-validity',
    name: 'Illusion of Validity',
    definition: 'Trusting our predictions because the evidence feels consistent, even when it predicts poorly.',
    scenario:
      'Interviewers feel sure about which candidates will succeed after a short, friendly chat. Their ratings turn out to predict job performance barely better than chance.',
    options: ['Illusion of Validity', 'Overconfidence Effect', 'Halo Effect'],
    explanation:
      'A coherent impression felt like a reliable forecast. How confident we feel says little about how accurate we are.',
    counterMove: 'Check how well this kind of judgment has predicted results in the past.',
  },
  {
    slug: 'bandwagon-effect-review',
    name: 'Bandwagon Effect',
    reviewOf: 'bandwagon-effect',
    definition: 'Adopting a choice or belief because many others have.',
    scenario:
      'Two food stalls look the same, but one has a long queue. Lisa joins the long queue, sure that the food must be better there.',
    options: ['Pluralistic Ignorance', 'Bandwagon Effect', 'Halo Effect'],
    explanation:
      'The queue may just be a lunch rush or a slow cook. Lisa treated the crowd as proof of quality.',
    counterMove: 'Ask: what do I know about this beyond how many people chose it?',
  },
  {
    slug: 'texas-sharpshooter-fallacy',
    name: 'Texas Sharpshooter Fallacy',
    definition: 'Picking out a pattern after the fact and treating it as meaningful.',
    scenario:
      'A town notices that five people on one street fell ill in the same year. Residents blame the phone mast nearby, without checking how often such clusters appear by chance across all streets.',
    options: ['Texas Sharpshooter Fallacy', 'Hindsight Bias', 'Authority Bias'],
    explanation:
      'With thousands of streets, some will have clusters by chance. Drawing the target around one cluster after seeing it makes chance look like a cause.',
    counterMove: 'Ask: did I predict this pattern before I looked, or find it afterwards?',
  },
  {
    slug: 'frequency-illusion',
    name: 'Frequency Illusion',
    definition: 'Noticing something everywhere right after we first learn about it.',
    scenario:
      'The week after Sara buys a yellow car, she spots yellow cars on every road and decides they have suddenly become popular.',
    options: ['Bandwagon Effect', 'Frequency Illusion', 'Illusory Correlation'],
    explanation:
      'The number of yellow cars did not change. Sara\'s attention did, so she now notices ones she used to ignore.',
    counterMove: 'Ask: is this really more common now, or am I just noticing it more?',
  },
  {
    slug: 'inattentional-blindness',
    name: 'Inattentional Blindness',
    definition: 'Failing to see something obvious because our attention is elsewhere.',
    scenario:
      'Viewers are asked to count passes in a basketball video. Half of them do not notice a person in a gorilla suit walking through the middle of the game.',
    options: ['Inattentional Blindness', 'False Memory', 'Curse of Knowledge'],
    explanation:
      'Focusing hard on one task leaves little attention for anything else, even something big and strange.',
    counterMove: 'When the stakes are high, pause and scan for what you were not looking for.',
  },
  {
    slug: 'end-of-history-illusion',
    name: 'End-of-History Illusion',
    definition: 'Believing we have changed a lot in the past but will change little in the future.',
    scenario:
      'Asked how much their tastes changed over the past ten years, people say "a lot." Asked how much they will change over the next ten, they say "very little," at every age.',
    options: ['Status Quo Bias', 'Hindsight Bias', 'End-of-History Illusion'],
    explanation:
      'Change is easy to see looking back but hard to imagine looking forward, so people assume today\'s self is the final version.',
    counterMove: 'Ask: how different was I ten years ago, and why would the next ten be different?',
  },
  {
    slug: 'telescoping-effect',
    name: 'Telescoping Effect',
    definition: 'Misjudging when past events happened, often placing old events too recently.',
    scenario:
      'Asked when she last saw the dentist, Mia says "about six months ago." Her records show it was over a year.',
    options: ['False Memory', 'Telescoping Effect', 'Rosy Retrospection'],
    explanation:
      'Vivid memories feel recent, so Mia placed the visit much closer to today than it was.',
    counterMove: 'Check a calendar, receipt or record instead of trusting the feeling of when.',
  },
  {
    slug: 'primacy-effect',
    name: 'Primacy Effect',
    definition: 'Giving extra weight to information that comes first.',
    scenario:
      'One group hears that a man is "intelligent, hard-working, impulsive, critical, stubborn, envious." Another hears the same words in reverse. The first group likes him much more.',
    options: ['Anchoring', 'Halo Effect', 'Primacy Effect'],
    explanation:
      'The same six traits made a different impression depending on which came first. Early information colored the rest.',
    counterMove: 'Ask: would I see this the same way if I had heard it in the opposite order?',
  },
  {
    slug: 'endowment-effect-review',
    name: 'Endowment Effect',
    reviewOf: 'endowment-effect',
    definition: 'Valuing something more just because we own it.',
    scenario:
      'Half of a class is given a mug. Owners will not sell for less than about $7, while those without a mug will not pay more than about $3 for the same one.',
    options: ['Anchoring', 'Endowment Effect', 'Loss Aversion'],
    explanation:
      'A few minutes of owning the mug doubled its value to the owners. Giving it up felt like a loss.',
    counterMove: 'Ask: if I did not own this, how much would I pay to get it?',
  },
  {
    slug: 'salience-bias',
    name: 'Salience Bias',
    definition: 'Focusing on what stands out and overlooking what is less noticeable but more important.',
    scenario:
      'Choosing a gym, Raj compares the flashy pools and sauna photos. He ignores the small print saying the contract has a $300 cancellation fee.',
    options: ['Salience Bias', 'Halo Effect', 'Framing Effect'],
    explanation:
      'Eye-catching features got all of Raj\'s attention. The less visible cost mattered more but barely registered.',
    counterMove: 'List what matters most first, then check each item, not just the eye-catching ones.',
  },
  {
    slug: 'naive-diversification',
    name: 'Naive Diversification',
    definition: 'Spreading choices evenly across options just because they are offered.',
    scenario:
      'A retirement plan offers four stock funds and one bond fund. Many workers split their money equally across all five, ending up 80% in stocks without meaning to.',
    options: ['Status Quo Bias', 'Naive Diversification', 'Decoy Effect'],
    explanation:
      'Splitting evenly feels balanced, but the result depends on which options happen to be on the menu.',
    counterMove: 'Decide the mix you want first, then pick options to match it.',
  },
  {
    slug: 'zero-sum-bias',
    name: 'Zero-Sum Bias',
    definition: 'Assuming one person\'s gain must be another\'s loss, when both could gain.',
    scenario:
      'A teacher announces that everyone who scores above 80% gets an A. Some students still refuse to share notes, worried that helping others will lower their own grade.',
    options: ['Zero-Sum Bias', 'In-Group Favoritism', 'Reactive Devaluation'],
    explanation:
      'The grading is not on a curve, so helping others costs nothing. The students treated it as a contest anyway.',
    counterMove: 'Ask: does someone else winning actually take anything from me here?',
  },
  {
    slug: 'probability-neglect',
    name: 'Probability Neglect',
    definition: 'Reacting to how bad an outcome would be while ignoring how likely it is.',
    scenario:
      'Told that a medicine has a one-in-a-million chance of a serious side effect, Ines refuses it. When the chance is said to be one in ten thousand, she reacts just the same.',
    options: ['Zero-Risk Bias', 'Negativity Bias', 'Probability Neglect'],
    explanation:
      'The odds changed a hundredfold, but Ines\'s reaction did not. Only the image of the harm counted.',
    counterMove: 'Ask: how likely is this, and does my reaction change if the odds change?',
  },
  {
    slug: 'wishful-thinking',
    name: 'Wishful Thinking',
    definition: 'Believing something is true or likely because we want it to be.',
    scenario:
      'Fans of a football team give their team a much higher chance of winning than neutral experts do, using the same information.',
    options: ['Overconfidence Effect', 'Wishful Thinking', 'In-Group Favoritism'],
    explanation:
      'Wanting the team to win shifted the fans\' forecasts, without any new evidence.',
    counterMove: 'Ask: what odds would I give if I did not care how this turns out?',
  },
  {
    slug: 'false-uniqueness-effect',
    name: 'False Uniqueness Effect',
    definition: 'Underestimating how many people share our good traits or habits.',
    scenario:
      'Ruth recycles carefully and donates blood. She believes few of her neighbors do the same, though surveys show most of them do.',
    options: ['False Consensus Effect', 'Better-Than-Average Effect', 'False Uniqueness Effect'],
    explanation:
      'Ruth sees her good habits as rare, which makes them feel more special. In fact they are common.',
    counterMove: 'Ask: how would I actually find out how many people do this?',
  },
  {
    slug: 'overconfidence-effect-review',
    name: 'Overconfidence Effect',
    reviewOf: 'overconfidence-effect',
    definition: 'Being more sure of our judgments than our accuracy justifies.',
    scenario:
      'Asked to give a range they are 90% sure contains the length of the Nile, most people give a range so narrow that the true length falls outside it about half the time.',
    options: ['Overconfidence Effect', 'Anchoring', 'Illusion of Validity'],
    explanation:
      'A 90% range should miss only 1 time in 10. Ranges that miss half the time show confidence well beyond knowledge.',
    counterMove: 'Track your predictions and check how often "sure" was actually right.',
  },
  {
    slug: 'illusion-of-asymmetric-insight',
    name: 'Illusion of Asymmetric Insight',
    definition: 'Believing we understand others better than they understand us.',
    scenario:
      'Dev says a few words from a new coworker told him exactly what she is like. But he insists that nobody could judge him from such a short chat.',
    options: ['Naive Realism', 'Illusion of Asymmetric Insight', 'Spotlight Effect'],
    explanation:
      'Dev trusts small clues about others but feels his own depths are hidden. Both of them are equally hard to read.',
    counterMove: 'Ask: if they judged me from this little, would I think it was fair?',
  },
  {
    slug: 'overjustification-effect',
    name: 'Overjustification Effect',
    definition: 'Losing interest in an enjoyable activity after being rewarded for it.',
    scenario:
      'Children who love drawing are promised a prize for each picture. After the prizes stop, they draw much less than children who were never rewarded.',
    options: ['Reactance', 'Overjustification Effect', 'Sunk Cost Fallacy'],
    explanation:
      'The prize turned drawing from play into work. When the reward ended, so did the reason to draw.',
    counterMove: 'Ask: would I still do this if nobody paid or praised me for it?',
  },
  {
    slug: 'change-blindness',
    name: 'Change Blindness',
    definition: 'Failing to notice large changes when they happen during a brief interruption.',
    scenario:
      'A stranger asks for directions. While two workers carry a door between them, the stranger is swapped for a different person. Half the people giving directions do not notice.',
    options: ['Inattentional Blindness', 'False Memory', 'Change Blindness'],
    explanation:
      'We keep less detail in mind than we think. A brief interruption was enough to hide a complete change.',
    counterMove: 'Compare directly before and after instead of trusting that you would notice.',
  },
  {
    slug: 'choice-blindness',
    name: 'Choice Blindness',
    definition: 'Not noticing when what we chose is swapped, and then defending the swap.',
    scenario:
      'People pick the more attractive of two photos. With a sleight of hand, they are handed the other photo and asked why they chose it. Most explain their "choice" without noticing.',
    options: ['Choice Blindness', 'Choice-Supportive Bias', 'Change Blindness'],
    explanation:
      'People gave detailed reasons for a choice they never made. Our reasons are often built after the fact.',
    counterMove: 'Write down your choice and reasons at the time, then compare later.',
  },
  {
    slug: 'post-hoc-fallacy',
    name: 'Post Hoc Fallacy',
    definition: 'Assuming that because one thing followed another, the first caused it.',
    scenario:
      'Kim\'s cold clears up two days after she starts taking a herbal remedy. She tells friends the remedy cured her.',
    options: ['Illusory Correlation', 'Regression Fallacy', 'Post Hoc Fallacy'],
    explanation:
      'Colds clear up on their own in about a week. The remedy came first, but that does not mean it did anything.',
    counterMove: 'Ask: would this have happened anyway, without the thing I am crediting?',
  },
  {
    slug: 'liking-gap',
    name: 'Liking Gap',
    definition: 'Underestimating how much people we just met liked us.',
    scenario:
      'After chatting with a stranger at a conference, Noor thinks the other person found her dull. The stranger rated the chat as one of the best of the day.',
    options: ['Liking Gap', 'Spotlight Effect', 'Negativity Bias'],
    explanation:
      'Noor focused on her own awkward moments. The other person mostly remembered a pleasant conversation.',
    counterMove: 'Ask: am I judging the chat by how it went, or by how nervous I felt?',
  },
  {
    slug: 'representativeness-heuristic-review',
    name: 'Representativeness Heuristic',
    reviewOf: 'representativeness-heuristic',
    definition: 'Judging likelihood by how much something resembles a typical case.',
    scenario:
      'Asked which lottery ticket is more likely to win, 1-2-3-4-5-6 or 8-15-23-31-37-42, most people choose the second, though both are equally likely.',
    options: ['Representativeness Heuristic', 'Gambler\'s Fallacy', 'Clustering Illusion'],
    explanation:
      'The second set looks like what random numbers "should" look like. Every specific set has exactly the same odds.',
    counterMove: 'Ask: before the description, how likely was each option?',
  },
  {
    slug: 'exponential-growth-bias',
    name: 'Exponential Growth Bias',
    definition: 'Underestimating how fast things grow when they grow by a percentage.',
    scenario:
      'Asked how much $1,000 grows to in 30 years at 10% a year, most people guess around $4,000. The real answer is over $17,000.',
    options: ['Anchoring', 'Exponential Growth Bias', 'Planning Fallacy'],
    explanation:
      'People add the same amount each year in their heads. Compound growth multiplies, so it speeds up over time.',
    counterMove: 'Use a calculator for anything that compounds, and check the doubling time.',
  },
  {
    slug: 'denominator-neglect',
    name: 'Denominator Neglect',
    definition: 'Focusing on the number of cases and ignoring the total they come from.',
    scenario:
      'To win, people must draw a red bean. Bowl A has 1 red in 10. Bowl B has 8 red in 100. Many pick Bowl B because it has more red beans, though its odds are worse.',
    options: ['Denominator Neglect', 'Base-Rate Neglect', 'Probability Neglect'],
    explanation:
      'Eight red beans feel like more chances, but out of 100 that is 8%, below Bowl A\'s 10%.',
    counterMove: 'Turn every count into a percentage before you compare.',
  },
  {
    slug: 'scarcity-effect',
    name: 'Scarcity Effect',
    definition: 'Valuing something more because it seems rare or about to run out.',
    scenario:
      'People rate the same cookies as tastier when they come from a jar with two cookies than from a jar with ten.',
    options: ['Bandwagon Effect', 'Decoy Effect', 'Scarcity Effect'],
    explanation:
      'The cookies were identical. Seeming scarce made them seem more desirable.',
    counterMove: 'Ask: would I want this as much if there were plenty of it?',
  },
  {
    slug: 'disposition-effect',
    name: 'Disposition Effect',
    definition: 'Selling winners too early and holding losers too long.',
    scenario:
      'Ali sells a stock as soon as it is up 10% to "lock in the gain." He keeps another that is down 30%, waiting for it to "come back," though he would not buy it today.',
    options: ['Sunk Cost Fallacy', 'Disposition Effect', 'Endowment Effect'],
    explanation:
      'Selling at a loss feels like admitting a mistake, so Ali holds on. The price he paid should not decide what he does next.',
    counterMove: 'Ask: if I did not own this, would I buy it at today\'s price?',
  },
  {
    slug: 'fading-affect-bias',
    name: 'Fading Affect Bias',
    definition: 'Bad feelings about memories fading faster than good feelings.',
    scenario:
      'Years after moving to a new city, Clara remembers the excitement of the first weeks clearly, but the loneliness she felt then has mostly lost its sting.',
    options: ['Rosy Retrospection', 'Hindsight Bias', 'Fading Affect Bias'],
    explanation:
      'The emotion attached to bad memories wears off faster than the emotion attached to good ones.',
    counterMove: 'Ask: what did this actually feel like then, according to my notes or others?',
  },
  {
    slug: 'next-in-line-effect',
    name: 'Next-in-Line Effect',
    definition: 'Forgetting what was said just before our turn to speak.',
    scenario:
      'In a meeting, everyone introduces themselves in turn. Afterwards, Josh can recall most names, except for the person who spoke just before him.',
    options: ['Next-in-Line Effect', 'Spotlight Effect', 'Inattentional Blindness'],
    explanation:
      'Josh was busy preparing what he would say, so he barely took in the person right before him.',
    counterMove: 'Prepare your words early, then listen fully to the person before you.',
  },
  {
    slug: 'outcome-bias-review',
    name: 'Outcome Bias',
    reviewOf: 'outcome-bias',
    definition: 'Judging a decision by how it turned out rather than by what was known when it was made.',
    scenario:
      'Two drivers each drive home after a few drinks. One arrives safely; the other hits a parked car. Friends call only the second a reckless decision.',
    options: ['Hindsight Bias', 'Outcome Bias', 'Fundamental Attribution Error'],
    explanation:
      'Both made the same choice with the same risk. Luck decided which outcome followed.',
    counterMove: 'Ask: would this still look like a good decision if it had turned out badly?',
  },
  {
    slug: 'time-saving-bias',
    name: 'Time-Saving Bias',
    definition: 'Misjudging how much time we save by going faster.',
    scenario:
      'Pia has 10 km to go. She thinks speeding up from 110 to 130 km/h on the motorway saves as much time as going from 30 to 50 km/h in town. In town she would save 8 minutes; on the motorway, under one.',
    options: ['Exponential Growth Bias', 'Planning Fallacy', 'Time-Saving Bias'],
    explanation:
      'Speeding up from a low speed saves far more time than the same increase at high speed. Intuition treats them as equal.',
    counterMove: 'Work out the actual minutes saved before taking the risk.',
  },
  {
    slug: 'denomination-effect',
    name: 'Denomination Effect',
    definition: 'Spending money more easily when it is in small amounts than in one big note.',
    scenario:
      'Given five $1 coins, students spend more at a vending machine than students given a single $5 note.',
    options: ['Denomination Effect', 'Mental Accounting', 'Unit Bias'],
    explanation:
      'Breaking a large note feels like a bigger step. Small change slips away more easily, though the value is the same.',
    counterMove: 'Ask: would I spend this if I had to pay it from one large note?',
  },
  {
    slug: 'intentionality-bias',
    name: 'Intentionality Bias',
    definition: 'Assuming actions were done on purpose when they may have been accidents.',
    scenario:
      'Reading "She broke the vase," people who must answer quickly tend to assume it was deliberate. Given more time, most say it was probably an accident.',
    options: ['Hostile Attribution Bias', 'Intentionality Bias', 'Fundamental Attribution Error'],
    explanation:
      'Our quick reading of actions defaults to purpose. It takes a second thought to consider an accident.',
    counterMove: 'Before judging, ask: was this clearly intended, or could it be an accident?',
  },
  {
    slug: 'recency-bias',
    name: 'Recency Bias',
    definition: 'Giving too much weight to the most recent events.',
    scenario:
      'In a yearly review, a manager rates Lena poorly because of one missed deadline last month, overlooking eleven months of strong work.',
    options: ['Negativity Bias', 'Peak-End Rule', 'Recency Bias'],
    explanation:
      'The latest event was easiest to recall, so it crowded out the rest of the year.',
    counterMove: 'Keep notes through the whole period and review all of them, not just the latest.',
  },
  {
    slug: 'cryptomnesia',
    name: 'Cryptomnesia',
    definition: 'Mistaking a forgotten memory for a new, original idea.',
    scenario:
      'In a brainstorm, Felix proudly suggests a slogan. A colleague points out that she proposed the same slogan in last month\'s meeting, which Felix attended.',
    options: ['Cryptomnesia', 'Egocentric Bias', 'False Memory'],
    explanation:
      'Felix remembered the idea but not where it came from, so it felt like his own.',
    counterMove: 'Ask: could I have heard or read this somewhere before?',
  },
  {
    slug: 'source-confusion',
    name: 'Source Confusion',
    definition: 'Remembering a fact but misremembering where we learned it.',
    scenario:
      'Gina is sure she read a health tip in a medical journal. She actually saw it in a social media post, which she now trusts more because she thinks of it as research.',
    options: ['Illusory Truth Effect', 'Source Confusion', 'Authority Bias'],
    explanation:
      'The claim stayed in memory while its source got swapped for a more trusted one.',
    counterMove: 'Before repeating a fact, find where it actually came from.',
  },
  {
    slug: 'present-bias-review',
    name: 'Present Bias',
    reviewOf: 'present-bias',
    definition: 'Giving too much weight to rewards now over larger rewards later.',
    scenario:
      'Offered $100 today or $110 in a week, most people take $100 now. Offered $100 in a year or $110 in a year and a week, most wait for $110.',
    options: ['Present Bias', 'Certainty Effect', 'Loss Aversion'],
    explanation:
      'It is the same one-week wait for the same $10. When "now" is an option, it gets extra pull.',
    counterMove: 'Decide in advance and make it automatic, so "now" never gets a vote.',
  },
];

export function getBiasBySlug(slug: string): Bias | undefined {
  return BIASES.find((bias) => bias.slug === slug);
}
