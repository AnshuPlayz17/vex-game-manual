// Lessons. In `options` the right answer always comes first; the app shuffles them.
// [[SG10]] turns into a rule tag. Question ids must be unique and stay stable (saved progress uses them).
var COURSE = (function () {
  const call = (id, rule, answer, prompt, why) => ({ id, rule, type: 'call', answer, prompt, why });
  const pick = (id, rule, prompt, options, why) => ({ id, rule, type: 'choice', prompt, options, why });
  const gap = (id, rule, text, options, why) => ({ id, rule, type: 'cloze', text, options, why });
  const match = (id, ...rules) => ({ id, type: 'match', rules, why: 'Knowing the number saves time. The ref can look it up with you.' });

  return {
    units: [
      { title: 'Goals and stacks', art: 'stack', blurb: 'What you can touch, and what you can\'t knock down.', lessons: [
        { id: 'goals-1', title: 'Neutral Goals', rules: ['SG10'], questions: [
          call('g1', 'SG10', 'violation', 'You shove a blue Robot. It hits a stack on a neutral Goal and two Pins fall out.', 'Pushing an opponent into the stack is listed as an indirect removal.'),
          call('g2', 'SG10', 'legal', 'Your arm brushes a stack on a neutral Goal. It wobbles and nothing comes off.', '[[SG10]] is about removing Placed objects. Nothing was removed.'),
          gap('g3', 'SG10', 'Placed Scoring Objects may not be ___ from neutral Goals via direct or indirect interactions.', ['removed', 'touched', 'blocked', 'counted'], 'The key word is "removed". Contact alone isn\'t in this sentence.'),
          pick('g4', 'SG10', 'Which Goals does [[SG10]] protect?', ['Neutral Goals', 'Only the Midfield Goal', 'Your own Alliance Goals', 'Every Goal on the Field'], 'Opposing Alliance Goals have their own, stricter rule: [[SG9]].'),
          call('g5', 'SG10', 'legal', 'You lift a Pin back off a Goal that is your own Alliance color.', 'The official Q&A (3249) says you may remove anything from your own Alliance Goals.'),
          call('g17', 'SG10', 'legal', 'You try to add a Pin to a neutral stack. Your claw is off, and only that Pin falls.', 'Q&A 3250 calls this an unsuccessful attempt, not a removal. Nothing that was already there came off.'),
          call('g18', 'SG10', 'violation', 'You are red. You accidentally topple 3 red Pins you Placed on a neutral Goal earlier.', 'Q&A 3232 says it doesn\'t matter whose Pins they were.') ] },
        { id: 'goals-2', title: 'Alliance Goals', rules: ['SG9'], questions: [
          call('g6', 'SG9', 'violation', 'You park over an opposing Alliance Goal so they can\'t Place anything. You never touch it.', 'Strategically covering the Goal is listed as an indirect interaction.'),
          pick('g7', 'SG9', 'You bump an opposing Alliance Goal while turning. Nothing moves. What should you expect?', ['Typically a Minor Violation', 'Automatic Disqualification', 'No Violation, since nothing fell', 'A Match replay'], 'Unintentional contact with no consequence is still a Violation, but typically Minor.'),
          pick('g8', 'SG9', 'How is [[SG9]] stricter than [[SG10]]?', ['It bans interacting with the Goal at all', 'It applies only in Autonomous', 'It ignores accidental contact', 'It covers neutral Goals too'], '[[SG10]] bans removal. [[SG9]] bans any direct or indirect interaction.'),
          gap('g9', 'SG9', 'Robots may not directly or indirectly ___ with opposing Alliance-colored Goals.', ['interact', 'score', 'collide', 'align'], '"Interact" covers touching, adding, removing and covering.'),
          call('g10', 'SG9', 'violation', 'You drop your own Pin onto an opposing Alliance Goal to spoil their stack.', 'Adding Placed objects is a direct interaction, and Violation Note 2 makes it Major.'),
          pick('g19', 'SG9', 'You accidentally knock a Placed Pin off an opposing Alliance Goal. What do the notes call it?', ['Major, even by accident', 'Minor, since it was an accident', 'Legal, since it was an accident', 'Major only if you win'], 'Note 2b covers "any" addition or removal of Placed objects.') ] },
        { id: 'goals-3', title: 'What a knocked stack costs', rules: ['SG10', 'AppC'], questions: [
          pick('g11', 'SG10', 'You win by 8. One accidental interaction knocked 1 Pin off a neutral Goal. Match Affecting?', ['Yes. 10 is more than your 8 point lead', 'No. One Pin is never enough', 'Yes. Any removal is Match Affecting', 'No. Accidents don\'t count'], 'One Pin is valued at 10. Taking 10 off your score would flip the result.'),
          pick('g12', 'SG10', 'You win by 25. One accidental interaction removed 2 Pins. Match Affecting?', ['No. 20 doesn\'t change the result', 'Yes. Any win under 50 counts', 'Yes. The value is 50', 'No. Pins have no value'], 'Two Pins are 20. You would still win by 5.'),
          pick('g13', 'SG10', 'A single interaction removes 5 Pins. What value does the ref use?', ['50 points total', '10 points', '250 points', '15 points'], 'Four or more Pins in one interaction are worth a combined 50.'),
          call('g14', 'AppC', 'violation', 'You accidentally knocked 3 Pins off a neutral Goal, but you lost. The other Alliance broke no rules.', 'It is still a Violation. Taking points off a losing score doesn\'t change who won, so it is very likely Minor.'),
          pick('g15', 'AppC', 'When can a ref decide a Violation was Match Affecting?', ['After the Match, once scores are calculated', 'As soon as it happens', 'At the end of Autonomous', 'Only after watching video'], 'Appendix C says it can only be determined once the Match is complete and scored.'),
          pick('g16', 'SG10', 'What happens to those Pin values after the check?', ['Nothing. They never change the real score', 'They come off your score', 'They go to your opponent', 'They carry into your next Match'], 'They are only used to test if the result would have changed.'),
          pick('g20', 'SG10', 'Elimination Match. You remove 1 Pin and your partner removes 2, separately. What is the total?', ['30 for the Alliance', '10 for you, 20 for your partner', '50 for the Alliance', '20 for the Alliance'], 'Eliminations pool the Alliance. In Qualifications it would be 10 and 20, checked separately (Q&A 3244).') ] } ] },

      { title: 'Possession and size', art: 'size', blurb: 'How much you can carry, and how big you can get.', lessons: [
        { id: 'poss-1', title: 'One Pin, one Cup', rules: ['SG6', 'SG4'], questions: [
          call('p1', 'SG6', 'legal', 'Your Robot carries one Pin and one Cup together.', 'That is exactly the limit.'),
          call('p2', 'SG6', 'violation', 'Your Robot lifts two Pins off the floor and drives to a Goal with both.', 'More than one Pin is over the limit, and you kept playing.'),
          pick('p3', 'SG6', 'You picked up a second Pin by accident. What now?', ['Stop everything except getting rid of it', 'Score one quickly', 'Finish your run, then drop it', 'Wait for the ref to tell you'], 'The rule says to immediately stop all actions except removing the excess.'),
          call('p11', 'SG6', 'legal', 'You push three loose Pins across the floor with a curved front bumper. Backing up would leave them behind.', 'You would lose them by reversing, so you don\'t Possess them. The shape of your bumper doesn\'t matter.'),
          call('p4', 'SG4', 'legal', 'A Pin you were scoring bounces off the Goal and out of the Field.', '[[SG4]] bans intentional removal. This was an accident.'),
          gap('p5', 'SG4', 'Teams may not ___ remove Scoring Objects from the Field.', ['intentionally', 'ever', 'repeatedly', 'quickly'], 'One word carries your whole argument here: "intentionally".') ] },
        { id: 'poss-2', title: 'Expansion limits', rules: ['SG2', 'SG3'], questions: [
          call('p6', 'SG2', 'legal', 'After the Match starts, your intake folds out and you are 23 inches wide.', 'You can pass 18 inches once the Match begins. The limit is 24.'),
          call('p7', 'SG3', 'violation', 'Your lift reaches 52 inches for one second.', 'The limit is 50 inches at any point during the Match.'),
          pick('p8', 'SG2', 'A zip tie snaps and hangs past 24 inches. You gain nothing from it. What do the notes say?', ['It\'s a Minor Violation', 'It\'s a Major Violation', 'It\'s not a Violation', 'The Match is replayed'], 'Broken zip ties are on the list of Minor examples.'),
          pick('p9', 'SG2', 'Your arm swings outward while rising. What can a ref ask you to show?', ['That it stays within 24 by 24 the whole way', 'That it is under 18 inches at the top', 'That it takes under 3 seconds', 'That your partner agreed to it'], 'The rule warns that lifts can widen you as they move.'),
          match('p10', 'SG2', 'SG3', 'SG4', 'SG6') ] } ] },

      { title: 'Autonomous', art: 'auto', blurb: 'Where one small mistake costs the Bonus.', lessons: [
        { id: 'auto-1', title: 'The line', rules: ['SG7', 'SG8'], questions: [
          call('a1', 'SG7', 'legal', 'In Autonomous you take a Pin that started on the Autonomous Line.', 'Objects that start on the line aren\'t on either side. Both Alliances can use them.'),
          call('a2', 'SG7', 'violation', 'Your Robot drifts and a wheel rests on a tile on the other side of the line.', 'Touching foam tiles on the opposing side is banned, even by accident.'),
          call('a3', 'SG8', 'legal', 'Both Robots go for line objects in Autonomous and bump into each other. Nobody is reckless.', 'Both were engaging with the line, so [[SG8]] expects no Violation in most cases.'),
          pick('a4', 'SG7', 'What does version 2.2 say makes clause e contact Major?', ['It has to be intentional', 'It has to last 3 seconds', 'It has to knock over a stack', 'Nothing. It is always Major'], 'The old note was harsher, and Appendix C still prints it. Point to Violation Note 2 under the rule itself.'),
          pick('a5', 'SG8', 'Your unstable Robot tips over in the Midfield during Autonomous after a light bump. What\'s the honest read?', ['You took that risk by going in', 'The opponent broke [[GG14]]', 'The opponent broke [[SG7]]', 'The Match should be replayed'], 'The note says a Robot that tips every time it enters shouldn\'t try to claim [[GG14]].') ] },
        { id: 'auto-2', title: 'Penalties and people', rules: ['GG12', 'GG13'], questions: [
          pick('a6', 'GG13', 'You get a Minor Violation in Autonomous. What happens to the Bonus?', ['It goes to the other Alliance', 'It is split', 'Nothing, since it was Minor', 'It is decided by score'], 'The rule covers Violations "Major or Minor".'),
          pick('a7', 'GG13', 'Both Alliances break a rule in Autonomous. Who gets the Bonus?', ['Nobody', 'The higher score', 'Both get half', 'The first one to break a rule loses it'], 'If both commit Violations, no Autonomous Bonus is awarded.'),
          call('a8', 'GG12', 'violation', 'Your teammate waves a hand in front of the vision sensor to trigger the routine.', 'Triggering a sensor counts, even without touching it.'),
          pick('a9', 'GG13', 'A ref wants to count your accidental Minor [[SG7]] in Autonomous as a repeat Violation. What helps you?', ['[[GG13]] Violation Note 1', '[[GG5]]', '[[SG8]] clause b', '[[T1]] clause b'], 'It says Minor SG Violations in Autonomous generally shouldn\'t count toward repeats. An intentional one can.'),
          match('a10', 'SG7', 'SG8', 'GG12', 'GG13') ] } ] },

      { title: 'Defense and contact', art: 'contact', blurb: 'Pins, tips, shoves, and who gets the call.', lessons: [
        { id: 'def-1', title: 'Holding', rules: ['GG17'], questions: [
          call('d1', 'GG17', 'legal', 'You pin an opponent against the Field Perimeter for a 2-count, then back off two feet.', 'Holding is legal up to a 3-count.'),
          call('d2', 'GG17', 'violation', 'You pin for a 3-count, back off, then pin the same Robot again 2 seconds later and stay there.', 'You must wait a 5-count. If you don\'t, the old count carries on from where it ended.'),
          pick('d3', 'GG17', 'How far apart must you get to clear the count?', ['Two feet, about one tile', 'Six inches', 'Four feet, about two tiles', 'You only need to stop touching'], 'Either separate by two feet, or one Robot moves two feet from where the count began.'),
          pick('d4', 'GG17', 'You block a Robot that has died and isn\'t moving. Why isn\'t it Trapped?', ['It isn\'t trying to escape', 'Dead Robots have no rules', 'Trapping only exists in the Endgame', 'You were there first'], 'The manual says a Robot that isn\'t attempting to escape isn\'t considered Pinned or Trapped.'),
          gap('d5', 'GG17', 'A Robot may not Hold an opposing Robot for more than a ___ during the Driver Controlled Period.', ['3-count', '5-count', '10-count', '2-count'], 'Three to hold, five to stay away.') ] },
        { id: 'def-2', title: 'Rough contact', rules: ['GG14', 'GG15', 'GG9'], questions: [
          call('d6', 'GG14', 'legal', 'You block an opponent\'s path to a Goal. You don\'t ram, tip or trap them.', 'Defense that isn\'t destructive or illegal is within the spirit of the rule.'),
          call('d7', 'GG14', 'violation', 'You drive at full speed into a raised lift, over and over, to tip the Robot.', 'A strategy aimed solely at tipping is banned.'),
          pick('d8', 'GG15', 'When does [[GG15]] apply?', ['When the ref can\'t make a clear call without it', 'Any time you were trying to score', 'Only if both Robots agree', 'Only in Elimination Matches'], 'The note calls it a "logical tiebreaker" that shouldn\'t be used in every situation.'),
          pick('d9', 'GG14', 'Can a [[GG14]] Violation be Major if it didn\'t change the result?', ['Yes, if intentional or egregious', 'No, never', 'Only in the Endgame', 'Only if the Robot broke'], 'The first Violation Note says it isn\'t required to be Match Affecting.'),
          call('d10', 'GG9', 'violation', 'You clamp onto a Goal to stop opponents from pushing you, and stay clamped.', 'Hooking or attaching to a Field Element is banned.') ] },
        { id: 'def-3', title: 'Forced penalties', rules: ['GG16', 'GG18'], questions: [
          call('d11', 'GG16', 'legal', 'An opponent pushes you into their Alliance Goal. What\'s the call on you?', 'The Violation belongs to the Team that forced it.'),
          pick('d12', 'GG16', 'An opponent rams you into a neutral stack and Pins fall. Best rule pair to cite?', ['[[GG16]], plus the indirect example in [[SG10]]', '[[GG15]], plus [[SG4]]', '[[T1]], plus [[GG5]]', '[[SG9]], plus [[SG2]]'], '[[SG10]] lists pushing a Robot into the stack. [[GG16]] says it isn\'t on you.'),
          call('d13', 'GG18', 'violation', 'You use a Pin in your claw to knock a stack off a neutral Goal, so your Robot never touches it.', 'Using an object as a "glove" is judged as if your Robot did it.'),
          gap('d14', 'GG16', 'Actions that ___ an opposing Robot to break a rule are not permitted', ['cause', 'ask', 'allow', 'expect'], 'You have to show their action caused it. Your own driving error doesn\'t count.'),
          match('d15', 'GG14', 'GG15', 'GG16', 'GG17', 'GG18') ] } ] },

      { title: 'Loading and Endgame', art: 'load', blurb: 'Loaders, protected zones, and the last 10 seconds.', lessons: [
        { id: 'load-1', title: 'Load Zones', rules: ['SG11', 'SG13', 'GG4'], questions: [
          call('l1', 'SG13', 'legal', 'You drive through the opposing Load Zone to grab a loose Cup and leave at once.', 'Momentary entry is allowed, and retrieving an object is one of the examples.'),
          call('l2', 'SG13', 'violation', 'In driver control you bump an opponent who is halfway into their own Load Zone.', 'Being partially inside is enough to be protected.'),
          call('l10', 'SG13', 'violation', 'Your Robot pulls a Cup out of the bottom of an opposing Loader.', 'Clause d says you may not remove objects from opposing Loaders.'),
          call('l3', 'SG11', 'violation', 'You drop a Pin into your Loader during Autonomous.', 'Loading is only allowed in the Driver Controlled Period.'),
          call('l4', 'GG4', 'legal', 'Your hand crosses the Field Perimeter for a moment while you load.', 'Clause a allows reaching in to introduce Match Loads.'),
          call('l11', 'SG11', 'legal', 'You are still holding a Pin in the Loader when your Robot grabs it. You let go right away.', 'Brief contact by both of you is allowed until you release it.'),
          call('l12', 'SG11', 'violation', 'You drop a Pin in the Loader, it sits crooked, and you reach back in to fix it.', 'Once you release a Match Load, you can\'t touch it again.'),
          pick('l5', 'GG4', 'Your Robot hasn\'t moved all Match and it\'s driver control. What may you do?', ['Reach in and turn it on', 'Pick it up and reposition it', 'Nothing at all', 'Swap in a new motor'], 'Power, battery, radio and Brain screen are the listed reasons.') ] },
        { id: 'load-2', title: 'Last 10 seconds', rules: ['SG12', 'SC6'], questions: [
          call('l6', 'SG12', 'violation', 'With 6 seconds left, you Place a Pin on the Midfield Goal.', 'No Placing on the Midfield Goal in the last 10 seconds.'),
          call('l13', 'SG12', 'legal', 'With 8 seconds left, you drive into the Midfield with your lift still up.', 'The height limit was removed in 2.0. You do take on more risk of being tipped.'),
          gap('l14', 'SG12', 'Robots may not Place Scoring Objects on the ___ during the Endgame period.', ['Midfield Goal', 'neutral Goals', 'Alliance Goals', 'Loaders'], 'It names one Goal. Other Goals aren\'t covered by this line.'),
          call('l7', 'SG12', 'legal', 'An opponent pushes you hard in the Midfield in the Endgame and you tip. What\'s the call on them?', 'Incidental damage from pushing there isn\'t a [[GG14]] Violation.'),
          pick('l8', 'SC6', 'One wheel is inside the Midfield when the Match ends. Does it count?', ['Yes. Partially in is enough', 'No. It must be fully in', 'Only if you touch the Goal', 'Only if your partner is in too'], 'The rule says "at least partially within".'),
          match('l9', 'SG11', 'SG12', 'SG13', 'SC6') ] } ] },

      { title: 'Scores and rulings', art: 'ref', blurb: 'What counts, and how to question a call.', lessons: [
        { id: 'score-1', title: 'Score disputes', rules: ['SC1', 'SC4', 'SC5'], questions: [
          pick('s1', 'SC4', 'The Match ends with your Robot still touching a red Toggle. What color is it?', ['Neutral', 'Red', 'Whatever the ref decides', 'The color it was before'], 'A Toggle touched by any Robot isn\'t set, so nobody Owns the yellow Pin Halves there.'),
          pick('s2', 'SC5', 'One red and one blue Robot end in the Midfield. Who Owns its yellow Pin Halves?', ['Nobody', 'Whoever got there first', 'Both Alliances', 'The Autonomous winner'], 'You need more Robots than the other Alliance. A tie scores nothing.'),
          pick('s3', 'SC1', 'Five seconds after the end, a Pin is too close to call. Which way does it go?', ['The less advantageous state', 'The better state', 'The Match is replayed', 'Both teams vote'], 'The 5 seconds is the only benefit of the doubt you get.'),
          pick('s4', 'SC5', 'What decides who Owns yellow Pin Halves in a Quadrant?', ['The color of that Quadrant\'s Toggle', 'Who Placed them', 'Which side of the line it\'s on', 'Who won Autonomous'], 'Placing them doesn\'t make them yours.'),
          match('s5', 'SC1', 'SC4', 'SC5', 'SC6') ] },
        { id: 'score-2', title: 'Questioning a call', rules: ['T1', 'T3'], questions: [
          pick('s6', 'T3', 'You disagree with a call. What first?', ['Stay in the Alliance Station and ask for the Head Referee', 'Clear the Field, then find a ref', 'Ask your coach to go and talk to them', 'Email the event organizer'], 'If you leave, you can lose the evidence on the Field.'),
          pick('s7', 'T1', 'The ref says "that\'s a Violation" and nothing else. What can you ask for?', ['The rule number', 'A video review', 'A second Head Referee', 'A replay'], 'Head Referees must provide the specific rule number.'),
          call('s8', 'T3', 'violation', 'The Head Referee says the decision is final. You keep arguing.', 'After "final", more arguing may be a Code of Conduct Violation.'),
          pick('s9', 'T3', 'You have a clear phone video of the play. Can the ref use it?', ['No. They can\'t review recordings', 'Yes, if it\'s in slow motion', 'Yes, in Eliminations', 'Only if both teams agree'], 'Use what is still on the Field and the wording of the rule instead.') ] },
        { id: 'score-3', title: 'Who, what, when', rules: ['GG1', 'GG5', 'AppC'], questions: [
          call('s10', 'GG1', 'violation', 'Your mentor calls plays to you from the stands during a Match.', 'Only Drive Team Members can give directions or advice.'),
          pick('s11', 'GG5', 'Only your Robot lost connection. Can you get a replay for that?', ['No. A single Robot isn\'t eligible', 'Yes, always', 'Yes, if you were winning', 'Yes, if you ask within a minute'], 'The note rules out issues that affect a single Robot.'),
          pick('s12', 'AppC', 'What is the difference between Minor and Major?', ['Major means Disqualification', 'Major means points are deducted', 'Minor is never recorded', 'Minor only exists in Skills'], 'That one line is the whole definition.'),
          pick('s13', 'AppC', 'You have three Minors under three different rules. A ref wants to escalate them as "repeats". What helps you?', ['Only repeats of the same rule escalate', 'Minors reset after each Match', 'Three is below the limit of five', 'Minors can never escalate'], 'Appendix C says "of the same rule".'),
          pick('s15', 'AppC', 'Appendix C and the rule itself say different things. Which one wins?', ['The rule itself', 'Appendix C', 'Whichever is stricter', 'Whichever has the higher page number'], 'Appendix C says it "does not supersede any existing rule".'),
          match('s14', 'GG1', 'GG5', 'T1', 'T3') ] } ] }
    ],

    talk: {
      lead: 'The Head Referee has the last word under [[T1]]. Your job is to give them the right rule, the exact words, and what happened.',
      how: [
        'Stay in the Alliance Station and ask for the Head Referee. Only Drive Team Members should talk ([[T3]]).',
        'Ask for the rule number. They have to give you one ([[T1]] clause b).',
        'Refs have to follow the manual and the official Q&A ([[T1]] clause d), so either one can back you up.',
        'Quote the line, say what happened in one sentence, then ask a question.',
        'Point at the Field, not your phone. Refs can\'t review recordings ([[T3]] clause a).',
        'If they say it\'s final, say thank you and stop.'
      ]
    },

    // The first option in each step is the best line and gets added to the conversation.
    refs: [
      { id: 'r1', type: 'argue', rule: 'SG10', title: 'You touched a neutral stack', scene: 'Your arm brushed a stack on a neutral Goal. Nothing came off.', ref: 'Red, that\'s a Violation for hitting the neutral stack.',
        steps: [
          { prompt: 'Open the conversation', options: ['Could you tell me which rule number that\'s under?', 'No it isn\'t. Read the manual.', 'Blue did it too.'], reply: '[[SG10]].' },
          { prompt: 'Pick the line that helps you', options: ['[[SG10]] says Placed objects "may not be removed" from neutral Goals.', '[[GG15]] says offense gets the benefit of the doubt.', '[[SG10]] says you win if it\'s by more than 15.'] },
          { prompt: 'Connect it to what happened', options: ['We made contact, but nothing came off. The stack is still there. Does contact alone count?', 'We barely touched it, so it shouldn\'t matter.', 'Our driver is really careful, you can ask anyone.'] }],
        why: 'You asked for the number, quoted "removed", and pointed to a stack that is still standing.' },
      { id: 'r2', type: 'argue', rule: 'GG16', title: 'You got shoved into a stack', scene: 'A blue Robot rammed you into a neutral Goal. Two Pins fell out.', ref: 'Red, that\'s [[SG10]]. You knocked Pins out of a neutral Goal.',
        steps: [
          { prompt: 'Start with the facts', options: ['The Pins did fall. Blue was pushing us into the Goal when it happened.', 'We never touched it.', 'Those Pins were already falling.'], reply: 'It was still your Robot that hit it.' },
          { prompt: 'Cite the rule', options: ['[[GG16]] says causing an opponent to break a rule "will not result in a Violation for the opposing Robot".', '[[GG17]] says they can\'t Hold us past a 3-count.', '[[SG4]] says most Violations are Minor.'] },
          { prompt: 'Close', options: ['[[SG10]] also lists pushing a Robot into the stack as indirect removal. Would that put it on blue?', 'So you have to disqualify blue.', 'So can we replay the Match?'] }],
        why: 'Admitting the Pins fell makes you believable. Then [[GG16]] moves the Violation to the Team that caused it.' },
      { id: 'r3', type: 'argue', rule: 'SG9', title: 'You bumped their Alliance Goal', scene: 'You clipped a blue Alliance Goal while turning. Nothing moved.', ref: 'Red, that\'s contact with a protected Goal. [[SG9]].',
        steps: [
          { prompt: 'Is the ref right that it\'s a Violation?', say: false, options: ['Yes. [[SG9]] covers any contact', 'No. Nothing was removed', 'No. It only applies in Autonomous'] },
          { prompt: 'So what is worth saying?', options: ['Understood. It was accidental and nothing moved. Is that a Minor under Violation Note 1?', 'Nothing fell, so it\'s not a Violation.', 'Blue should build a better Goal defense.'] }],
        why: 'Here the ref is right. Don\'t fight the call. Ask about how serious it is.' },
      { id: 'r4', type: 'argue', rule: 'GG17', title: 'Called for pinning', scene: 'You pinned a blue Robot. The ref counted "one, two" and you backed off about a full tile.', ref: 'Red, watch the pinning. I\'m considering a Violation.',
        steps: [
          { prompt: 'Cite the rule', options: ['[[GG17]] allows Holding up to a 3-count. I heard you count to two.', '[[GG14]] says defense is always legal.', '[[GG15]] protects us because we were defending.'], reply: 'Did you clear the space?' },
          { prompt: 'Answer', options: ['Yes, we backed off about one tile, which is the two feet the rule asks for.', 'We stopped touching them, that\'s enough.', 'They could have driven away.'] }],
        why: 'The first three counts are legal, and two feet clears it. [[GG15]] would have hurt you, because Holding is a Defensive action.' },
      { id: 'r5', type: 'argue', rule: 'SG13', title: 'In their Load Zone', scene: 'You drove into the blue Load Zone, took a loose Cup and left in about two seconds. No blue Robot was near.', ref: 'Red, you can\'t be in the blue Load Zone.',
        steps: [
          { prompt: 'Cite the rule', options: ['[[SG13]] clause b lets us enter "momentarily", for example "to retrieve a Scoring Object".', '[[SG13]] only applies in Autonomous.', '[[SG11]] says we can load anywhere.'] },
          { prompt: 'Connect it to what happened', options: ['We went in for that Cup, left right away, and didn\'t touch a blue Robot.', 'There wasn\'t a sign saying we couldn\'t.', 'We were only there because it was the fastest route.'] }],
        why: 'You matched each part of the clause: momentary, retrieving an object, and no contact with a protected Robot.' },
      { id: 'r6', type: 'argue', rule: 'SG10', title: 'The old 15-point rule', scene: 'You won by 12. One accidental interaction took 1 Pin off a neutral Goal. Blue broke no rules.', ref: 'Appendix C says a win by 15 or less is Match Affecting. That\'s a Disqualification.',
        steps: [
          { prompt: 'What do you notice?', say: false, options: ['Appendix C has old wording. [[SG10]] itself uses Pin values', 'The ref is right and there\'s nothing to ask', '15 points only applies to Alliance Goals'] },
          { prompt: 'Say it politely', options: ['Could we check Violation Note 1 under [[SG10]], page 44? It uses 10 points for each Pin.', 'You\'re reading it wrong.', 'That rule doesn\'t exist.'], reply: 'It\'s different from Appendix C. Why should I use that one?' },
          { prompt: 'Which line settles it?', options: ['The start of Appendix C says it "does not supersede any existing rule".', 'Because it\'s better for us.', 'Because page 44 comes before page 176.'], reply: 'Okay. So what does it come to?' },
          { prompt: 'Do the math', options: ['One Pin is 10. We won by 12, so we\'d still win by 2. The result doesn\'t change.', 'One Pin is 10, so please take 10 off our score.', 'One Pin is worth 5, so it\'s fine.'] }],
        why: 'Both lines really are in the 2.2 manual. Knowing which one controls is the whole argument.' },
      { id: 'r7', type: 'argue', rule: 'SC4', title: 'Your Toggle didn\'t count', scene: 'The Toggle shows red, but your Robot stopped while leaning on it.', ref: 'That Toggle is neutral. No yellow Pins for red.',
        steps: [
          { prompt: 'Check the rule in your head', say: false, options: ['The ref is right. A Robot is touching the Toggle', 'The ref is wrong. It shows red', 'It counts because it\'s our own Robot'] },
          { prompt: 'What do you say?', options: ['You\'re right, we\'re still in contact with it. Thanks for checking.', 'It\'s obviously red. Look at it.', 'Can we move the Robot and then score it?'] }],
        why: '[[SC4]] clause b says no contact with a Robot from either Alliance. Dropping a bad argument keeps your credit for the next one.' },
      { id: 'r8', type: 'argue', rule: 'SG7', title: 'Crossed in Autonomous', scene: 'Your Autonomous drifted. You touched a Pin on the blue side by accident.', ref: 'That\'s [[SG7]] clause e. Appendix C says it\'s Major, so that\'s a Disqualification.',
        steps: [
          { prompt: 'What do you accept?', options: ['We did cross, and we understand blue gets the Autonomous Bonus.', 'We didn\'t cross.', 'Blue was close to the line too.'] },
          { prompt: 'What do you question?', options: ['Could we check Violation Note 2 under [[SG7]], page 40? It says "intentional interactions", and Appendix C doesn\'t supersede the rule.', 'You can\'t disqualify us in Autonomous.', '[[SG8]] says anything goes.'] },
          { prompt: 'Back it up', options: ['Our routine drifted. It was meant to stay on our side the whole time.', 'Our programmer isn\'t here.', 'We\'ll fix it later, just let it go.'] }],
        why: 'You accept losing the Bonus and question only the Disqualification.' },
      { id: 'r10', type: 'argue', rule: 'SG10', title: 'Your own Pin fell off', scene: 'You tried to add a Pin to a neutral stack. It slipped off as you backed away. The rest of the stack is fine.', ref: 'That Pin was Placed for a second, and you knocked it off. [[SG10]].',
        steps: [
          { prompt: 'Which ruling helps you?', options: ['Q&A 3250 covers this. It treats a failed attempt as unsuccessful, not as a removal.', 'Q&A 3249 says we can remove our own Pins.', '[[GG15]] says offense gets the benefit of the doubt.'], reply: 'Did anything else come off?' },
          { prompt: 'Answer', options: ['No. Everything that was there before is still on the Goal.', 'Maybe, but that\'s not the point.', 'Only one of the old ones.'] }],
        why: 'Q&A 3250 protects a failed attempt only if nothing that was already Placed comes off. Q&A 3249 is about your own Alliance Goals. Under [[T1]] clause d, refs must follow the Q&A.' },
      { id: 'r9', type: 'argue', rule: 'T3', title: 'The decision is final', scene: 'You made your case on a judgment call. The Head Referee listened.', ref: 'I\'ve heard you. My decision stands, and it\'s final.',
        steps: [
          { prompt: 'What do you say?', options: ['Okay. Thank you for hearing us out.', 'Can I talk to a different ref?', 'I have it on video, look.'] }],
        why: '[[T3]] says no more appeals after a final decision. Pushing on may be a Code of Conduct Violation.' }
    ]
  };
})();
if (typeof module !== 'undefined') module.exports = COURSE;
