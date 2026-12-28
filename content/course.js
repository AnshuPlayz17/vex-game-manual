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
          match('s14', 'GG1', 'GG5', 'T1', 'T3') ] } ] },

      { title: 'Counting points', art: 'score', blurb: 'What is Placed, what is visible, and who gets the points.', lessons: [
        { id: 'count-1', title: 'Placed and visible', rules: ['SC2', 'SC3'], questions: [
          pick('ct1', 'SC2', 'A Pin sits only partway into a neutral Goal at the end. Is it Placed?', ['Yes. Partly nested is enough', 'No. It must be all the way in', 'Only if it stands straight up', 'Only if no Robot touches the Goal'], 'The rule says "partially or entirely nested".'),
          pick('ct2', 'SC2', 'Your Robot is still touching a Pin that is nested in a Goal. Does it count?', ['Yes. Robot contact doesn\'t matter here', 'No. You have to let go', 'Only if you own the Toggle', 'It counts for half'], 'The note under [[SC2]] says Robot contact does not matter for being Placed.'),
          pick('ct3', 'SC2', 'Two Pins are pushed into the same half of one Cup. What happens to the second Pin?', ['It isn\'t Placed. One Pin Half per Cup half', 'It scores as normal', 'It scores half points', 'It belongs to the other Alliance'], 'Each Goal or Cup half can hold at most one Pin Half.'),
          pick('ct4', 'SC3', 'A red Pin Half is nested inside the opaque half of a Cup. Does it score?', ['No. It isn\'t visible', 'Yes. It is Placed', 'Yes, but only for blue', 'Only in Autonomous'], 'A half nested in a Goal or in the opaque half of a Cup isn\'t visible.'),
          gap('ct5', 'SC3', 'A Pin Half is considered ___ unless it is partially or fully nested inside a Goal or the opaque half of a Cup.', ['visible', 'Owned', 'neutral', 'legal'], 'If you can\'t call it visible, it doesn\'t score.'),
          pick('ct6', 'SC3', 'A yellow Pin Half is visible, but nobody Owns it. Who scores?', ['Nobody', 'Whoever Placed it', 'Both Alliances', 'The Alliance on that side'], 'Yellow halves score only for the Alliance that Owns them. See [[SC5]].') ] },
        { id: 'count-2', title: 'Autonomous points', rules: ['SC7', 'SC8'], questions: [
          pick('ct7', 'SC7', 'Autonomous ends 0 to 0. What happens with the Bonus?', ['Each Alliance gets 6 points', 'Nobody gets anything', 'Red gets it', 'It is replayed'], 'Any tie, even zero to zero, gives each Alliance 6.'),
          pick('ct8', 'SC7', 'Your Robot ends Autonomous in the Midfield. Does that help win the Bonus?', ['No. Midfield finishes count only at the end of the Match', 'Yes, it counts like at the end', 'Yes, if you are alone there', 'Only at Worlds'], 'Scoring based on ending in the Midfield isn\'t checked in Autonomous.'),
          pick('ct9', 'SC8', 'At a regular event, how many Pin Halves do you need for the Autonomous Win Point?', ['6', '4', '7', '10'], 'It is 6 at most events. Events that qualify straight to Worlds need 7.'),
          pick('ct10', 'SC8', 'You finished every scoring task, but your partner is touching the wall when Autonomous ends. Win Point?', ['No. Neither Robot can touch the Field Perimeter', 'Yes. Only scoring matters', 'Yes, if you won the Bonus', 'Your Robot gets it, your partner doesn\'t'], 'Task 3 covers both Robots.'),
          pick('ct11', 'SC8', 'Can both Alliances earn the Autonomous Win Point in the same Match?', ['Yes. It goes to any Alliance that finishes the tasks', 'No. Only the Bonus winner', 'Only in a tie', 'Only in Eliminations'], 'The rule awards it to "any Alliance" that meets the list with no Violations.') ] } ] },

      { title: 'Before the Match', art: 'start', blurb: 'Setting up, getting on the Field, and passing inspection.', lessons: [
        { id: 'start-1', title: 'Starting position', rules: ['SG1', 'SG5', 'T5'], questions: [
          call('st1', 'SG1', 'violation', 'Your flywheel is already spinning when the Match is about to start.', 'A Robot must be completely stationary before the start.'),
          call('st2', 'SG1', 'violation', 'You and your partner both start in the same Quadrant, not touching.', 'You can\'t share a Quadrant with another Robot, even without contact.'),
          pick('st3', 'SG1', 'You can\'t get into a legal position in time. What does the rule say happens?', ['Robot comes off, with a Minor Violation', 'You are Disqualified', 'The Match waits for you', 'You start 5 seconds late'], 'Violation Note 1 says it isn\'t a Disqualification.'),
          pick('st4', 'SG5', 'Your partner didn\'t show up. What can happen to their Preload?', ['It may be used as a Match Load', 'It must be removed', 'Your Robot starts with two Pins', 'It goes to the other Alliance'], 'The note under [[SG5]] allows it, following [[SG11]].'),
          call('st5', 'SG5', 'violation', 'Your Preload leans on your Robot and also touches a Cup on the Field.', 'A Preload can\'t touch other Scoring Objects.'),
          pick('st6', 'T5', 'A Cup starts half an inch from its marked spot. What should happen?', ['Nothing. It is within 1 inch', 'The ref must center it', 'Your Drive Team can fix it', 'The Match can\'t start'], 'Within tolerance, it shouldn\'t be adjusted.') ] },
        { id: 'start-2', title: 'Getting on the Field', rules: ['GG3', 'GG10', 'GG11'], questions: [
          pick('st7', 'GG3', 'The Match starts while your Robot is still beside the Field. Can you put it on?', ['No, not during that Match', 'Yes, in the first 15 seconds', 'Yes, after Autonomous', 'Yes, if your partner agrees'], 'Clause c says it can\'t be placed during that Match.'),
          pick('st8', 'GG10', 'You are blue. Red places last, then moves a Robot again. What can you do?', ['Reposition your Robots promptly too', 'Nothing', 'Ask for a Disqualification', 'Ask to swap sides'], 'If one Team repositions, the opposing Alliance gets the same chance.'),
          pick('st9', 'GG10', 'Who has the right to place Robots last?', ['Red', 'Blue', 'The higher seed', 'Whoever arrives second'], 'Red has the right in both Qualifications and Eliminations.'),
          call('st10', 'GG11', 'violation', 'You unplug your Controller as soon as time runs out, before the all-clear.', 'The cable stays in until the all-clear.'),
          call('st11', 'GG11', 'legal', 'A field technician helps you unplug and replug your Controller to fix a connection mid-Match.', 'With event staff present and helping, Violation Note 1 says it isn\'t a Violation.'),
          match('st12', 'GG3', 'GG10', 'GG11', 'SG1') ] },
        { id: 'start-3', title: 'Inspection', rules: ['R2', 'R3'], questions: [
          pick('st13', 'R2', 'A Head Referee asks for a spot inspection and you refuse. What happens?', ['Disqualification', 'A warning', 'Nothing. You already passed', 'A Minor Violation'], 'Clause c is direct about this.'),
          pick('st14', 'R2', 'After your 5th Match, a ref confirms an illegal part. Which Matches are affected?', ['Only that Match', 'All five', 'None', 'The last two'], 'Prior completed Matches won\'t be revisited.'),
          pick('st15', 'R3', 'Your Robot brushes the sizing tool while being measured. What does that mean?', ['It is outside the permitted size', 'It is fine if it still slides through', 'You get a retry with the parts bent', 'Only height matters'], 'The tool is already slightly oversized, so any contact means too big.'),
          gap('st16', 'R3', 'Robots must fit within an ___ x 18” x 18” volume.', ['18”', '24”', '20”', '15”'], '18 to start. After the Match begins, [[SG2]] and [[SG3]] take over.') ] } ] },

      { title: 'Robot and safety', art: 'bot', blurb: 'Build limits, broken parts, and how to behave.', lessons: [
        { id: 'bot-1', title: 'Build limits', rules: ['R10', 'R15', 'R18'], questions: [
          pick('bt1', 'R10', 'You have eight 11W motors. Can you add one 5.5W motor?', ['No. You are already at 88W', 'Yes, small motors are free', 'Yes, if it is unplugged', 'Yes, on a 3-wire port'], 'Eight times 11 is 88, the limit. Unplugged motors count too.'),
          pick('bt2', 'R10', 'You use six 11W motors. How many 5.5W motors can you add?', ['4', '2', '6', '8'], '66W used leaves 22W, which is four 5.5W motors.'),
          call('bt3', 'R15', 'legal', 'You clip a grip onto your Controller. It doesn\'t change the Controller itself.', 'Attachments that help you hold it or press buttons are allowed.'),
          call('bt4', 'R18', 'violation', 'Your Robot has a small 3D printed logo that does nothing.', '3D printed Robot parts are banned "for any purpose", including decorations.'),
          pick('bt5', 'R18', 'Which of these is banned on a Robot?', ['A speaker', 'A second Controller', 'A 5.5W motor', 'A license plate'], 'Clause k bans audio devices that create sound.') ] },
        { id: 'bot-2', title: 'When things break', rules: ['GG8', 'S4', 'R5'], questions: [
          pick('bt6', 'GG8', 'A wheel falls off your Robot by accident. What is it?', ['A Minor Violation', 'A Major Violation', 'Not a Violation', 'An automatic Disablement'], 'Unintentional parts are Minor. Major should be rare.'),
          pick('bt7', 'GG8', 'Your broken-off arm is lying in the Midfield at the end. Does your Robot count as there?', ['No. The part is no longer your Robot', 'Yes, any part counts', 'Yes, if it is bigger than a Pin', 'Only if it fell in Autonomous'], 'Detached parts are ignored for contact, location and size.'),
          call('bt8', 'S4', 'legal', 'Your lift swings over the wall for a second during normal play.', '[[S4]] isn\'t meant to punish mechanisms that cross the wall by accident.'),
          pick('bt9', 'S4', 'Your Robot tips completely out of the Field. What now?', ['It is disabled for the rest of the Match', 'You lift it back in', 'You lose 10 points', 'The Match is replayed'], 'Completely outside means a Disablement.'),
          pick('bt10', 'R5', 'After a Match, a Pin is stuck and comes out only when the Robot is powered on. Problem?', ['Yes. It must come out easily without power', 'No, just turn it on', 'Only in Skills', 'Only if the Pin is damaged'], 'Refs need to reset the Field with your Robot off.') ] },
        { id: 'bot-3', title: 'Safety and conduct', rules: ['S1', 'S5', 'G1', 'G3'], questions: [
          pick('bt11', 'S1', 'Your Robot cracks a Field Element. What can the Head Referee do?', ['Disable or Disqualify you', 'Only warn you', 'Only take points off', 'Nothing during the Match'], 'It is the Head Referee\'s discretion, and you need a new inspection.'),
          call('bt12', 'S5', 'violation', 'Your scouter joins the Drive Team at the Field without safety glasses.', 'Every Drive Team Member needs eye protection at the Field.'),
          pick('bt13', 'G1', 'Does the Head Referee have to give a "final warning" before a Code of Conduct Major?', ['No. It is usual, but not required', 'Yes, always', 'Yes, in writing', 'Only for Students'], 'The note says the Head Referee is not required to give one.'),
          pick('bt14', 'G3', 'Nothing in the manual mentions your strategy. What does [[G3]] say?', ['It is generally legal', 'It is illegal', 'You need written approval', 'It costs a Minor'], 'If no rule prohibits an action, it is generally legal.'),
          pick('bt15', 'G3', 'Nothing in the manual mentions your odd Robot part. What does [[G3]] say?', ['It isn\'t allowed', 'It is legal', 'It is legal once per event', 'The other Team decides'], 'Parts work the opposite way from actions. They need a rule that allows them.') ] } ] },

      { title: 'Getting through the event', art: 'bracket', blurb: 'Disqualifications, rankings, picks and Eliminations.', lessons: [
        { id: 'event-1', title: 'No-shows and Disqualifications', rules: ['GG2', 'GG6'], questions: [
          pick('ev1', 'GG2', 'Your Robot is broken and can\'t play. How do you avoid a no-show?', ['Bring it to the Alliance Station anyway', 'Tell your partner', 'Send one Drive Team Member alone', 'Leave it in the pit'], 'The Robot has to be there "even if the Robot is not functional".'),
          pick('ev2', 'GG2', 'What does a no-show get for the Match?', ['Zero points of every kind', 'Half the Win Points', 'The same as their partner', 'A replay'], 'Zero Win Points, Autonomous Win Points, Autonomous Points and Strength of Schedule Points.'),
          pick('ev3', 'GG6', 'Qualification Match. Your partner is Disqualified and your Alliance won. What do you get?', ['The win and 2 Win Points', 'Zero', 'A tie', '1 Win Point'], 'A partner who wasn\'t Disqualified is unaffected.'),
          pick('ev4', 'GG6', 'Elimination Match. Your partner is Disqualified. What happens to you?', ['Your whole Alliance loses the Match', 'Nothing', 'You play the rest alone', 'You get a tie'], 'In Eliminations the entire Alliance is Disqualified.'),
          match('ev5', 'GG2', 'GG6', 'GG7', 'GG8') ] },
        { id: 'event-2', title: 'Rankings and picks', rules: ['T13', 'T15', 'T16'], questions: [
          pick('ev6', 'T13', 'Two Teams have the same average Win Points. What is checked next?', ['Average Autonomous Points', 'Highest Match score', 'Skills score', 'Who won head to head'], 'Then average Strength of Schedule Points, then Match scores.'),
          pick('ev7', 'T15', 'Nobody from your Team goes to Alliance Selection. What happens?', ['You can\'t take part in it', 'You are placed at random', 'Your coach can stand in', 'You pick last'], 'A Team that doesn\'t report in is ineligible.'),
          call('ev8', 'T15', 'violation', 'During Alliance Selection, your representative texts your scouts for advice.', 'No electronic communication is allowed. Bring a written list.'),
          pick('ev9', 'T16', 'You turn down the 3rd captain. Can the 5th captain pick you?', ['No. Nobody can pick you now', 'Yes', 'Only if the 3rd agrees', 'Only in the second round'], 'Declining once ends your chance to be picked.'),
          pick('ev10', 'T16', 'You turned down an invite. Can you still play in Eliminations?', ['Yes, as a captain if you rank high enough', 'No', 'Yes, as an alternate', 'Only if a Team drops out'], 'You can still be an Alliance Captain.') ] },
        { id: 'event-3', title: 'Time-outs and ties', rules: ['GG7', 'T19'], questions: [
          pick('ev11', 'GG7', 'When can you ask for your Time-out?', ['Between Elimination Matches', 'During a Match', 'In Qualifications', 'After you are eliminated'], 'It is one per Alliance and it is used before your own next Match.'),
          pick('ev12', 'GG7', 'How long is a Time-out?', ['3 minutes', '5 minutes', '1 minute', '10 minutes'], 'It can end early only if both Alliances and the Head Referee agree.'),
          gap('ev13', 'GG7', 'An Alliance’s Time-out request should never be ___ if the Alliance legitimately needs extra time.', ['denied', 'shortened', 'announced', 'delayed'], 'A good line to know if someone says no.'),
          pick('ev14', 'T19', 'A "Best of 1" quarterfinal ties twice. Who moves on?', ['The higher seed', 'The Alliance with more Autonomous Points', 'Nobody. You keep playing', 'A coin flip decides'], 'Two ties outside the finals, or three in the finals.'),
          pick('ev15', 'T19', 'In a "Best of 3" round you have 1 win, they have 0, and two Matches tied. What happens?', ['You are declared the winner', 'You play again', 'The higher seed wins', 'The higher total score wins'], 'After two ties, the Alliance with the one win takes it.') ] } ] },

      { title: 'Robot Skills', art: 'skills', blurb: 'One Robot, no opponents, and a few different rules.', lessons: [
        { id: 'skills-1', title: 'How Skills is different', rules: ['RSC1', 'RSC2'], questions: [
          call('sk1', 'RSC1', 'legal', 'In a Skills Match, your Robot knocks a Pin out of the Field.', 'It isn\'t a Violation in Skills, but you don\'t get the Pin back.'),
          pick('sk2', 'RSC1', 'You got a Minor in Skills. Does it count toward your repeat Violations?', ['No. It affects only that Match', 'Yes', 'Only in Eliminations', 'Only if you got it twice'], 'For GG, SG and RSC rules, it stays with that Match.'),
          pick('sk3', 'RSC2', 'When can you load objects in a Skills Match?', ['At any time, through red Loaders', 'Only in the last minute', 'At any time, through any Loader', 'Never'], 'Both red Loaders are fine. Blue ones aren\'t.'),
          pick('sk4', 'RSC2', 'Where do you start and stand in Skills?', ['Red side', 'Blue side', 'Either side', 'Wherever your last Match was'], 'Start next to the red Alliance Station and stay in it.'),
          gap('sk5', 'RSC2', 'Robots may move ___ about the Field after the start of the Match.', ['freely', 'slowly', 'once', 'carefully'], 'There is no Autonomous Line to worry about.') ] },
        { id: 'skills-2', title: 'Skills points', rules: ['RSC3', 'RSC5'], questions: [
          pick('sk6', 'RSC3', 'In Skills, you Place a red Pin Half in a blue Quadrant. What is it worth?', ['Nothing', '5 points', '10 points', '8 points'], 'Red halves score only in red Quadrants or the Midfield.'),
          pick('sk7', 'RSC3', 'What is an Owned yellow Pin Half worth in Skills?', ['10 points', '5 points', '8 points', '15 points'], 'Red and blue halves are worth 5 each.'),
          pick('sk8', 'RSC3', 'How do you Own yellow halves on the Midfield Goal in Skills?', ['End the Match with your Robot in the Midfield', 'Set every Toggle', 'Place them first', 'Record a Stop Time'], 'Ending there also earns 8 points.'),
          pick('sk9', 'RSC5', 'You want a Stop Time but didn\'t say so before the Match. What is recorded?', ['0', 'The real time', 'The time from your last run', 'A Minor Violation'], 'You have to opt in before every Match.'),
          pick('sk10', 'RSC5', 'What does a Stop Time do?', ['Breaks ties in Skills rankings', 'Adds points', 'Gives you another run', 'Cancels a Violation'], 'It doesn\'t change your score for the Match.') ] } ] },

      { title: 'Disconnects', art: 'link', blurb: 'What you can do when a Robot drops out, and how to stop it.', lessons: [
        { id: 'dc-1', title: 'Your Robot stops responding', rules: ['GG4', 'GG11', 'GG5'], questions: [
          pick('dc1', 'GG5', 'Only your Robot disconnected, and you lost. Can you get a replay for that?', ['No. One Robot isn\'t enough', 'Yes, always', 'Yes, if you show the Brain log', 'Yes, in Eliminations'], 'The note says issues with a single Robot aren\'t grounds for a replay.'),
          pick('dc2', 'GG5', 'Field control dropped Robots on both Alliances, and it changed the result. What can you point to?', ['It is a listed example of a Field fault', 'Nothing. Replays are banned', 'The [[GG17]] 3-count', 'Your Robot Skills score'], 'Clause a.v lists "Field control disconnecting or Disabling multiple Robots".'),
          call('dc3', 'GG4', 'legal', 'Driver control. Your Robot never moved all Match, so you reach in and turn it on.', 'It hasn\'t moved, and turning it on is one of the listed reasons.'),
          call('dc4', 'GG4', 'violation', 'Your Robot drove for 30 seconds, then died. You reach in and plug the battery back in.', 'Once it has moved during the Match, you can\'t touch it.'),
          pick('dc5', 'GG4', 'Your Robot never moved by itself, but an opponent pushed it. Can you still reach in to restart it?', ['Yes. Being pushed doesn\'t count against you', 'No. It moved', 'Only in Autonomous', 'Only if the opponent agrees'], 'Clause d says movement from an external force shouldn\'t stop you.'),
          pick('dc6', 'GG11', 'Mid-Match, you want to replug your Controller cable to fix a disconnect. What makes that okay?', ['Event staff are there and helping', 'You do it in under 5 seconds', 'Your partner agrees', 'It is the last 10 seconds'], 'Violation Note 1 needs an Event Partner or technical staff present and assisting.'),
          call('dc7', 'GG12', 'violation', 'Your Robot freezes in Autonomous, so you unplug and replug the field cable.', 'Interfering with the Field connection is listed as an interaction, and none are allowed in Autonomous.') ] },
        { id: 'dc-2', title: 'Stop it happening', rules: ['R14', 'R13', 'R7'], questions: [
          pick('dc8', 'R14', 'Your radio is buried behind steel plates. Will that fail inspection?', ['No, but you may lose connection', 'Yes, automatically', 'Yes, unless you use Bluetooth', 'No, and it makes no difference'], '[[R14]] won\'t stop you passing, but it warns about communication issues.'),
          call('dc9', 'R13', 'violation', 'You leave your Robot on Bluetooth for a Qualification Match.', 'Head-to-Head Matches must use VEXnet.'),
          call('dc10', 'R13', 'legal', 'You use Bluetooth in a Robot Skills Match.', 'Bluetooth is allowed in the pits, on practice Fields and in Skills.'),
          call('dc11', 'R7', 'violation', 'To reach your power button or battery cable, someone has to tip the Robot on its side.', 'At least one of them must be reachable without moving or lifting the Robot.'),
          match('dc12', 'R14', 'R13', 'R7', 'GG11') ] },
        { id: 'dc-3', title: 'Power and firmware', rules: ['R12', 'R8'], questions: [
          call('dc13', 'R12', 'legal', 'Your Controller battery is low, so you plug a power bank into it during the Match.', 'Clause d.i allows it if it is connected safely.'),
          call('dc14', 'R12', 'violation', 'You add a second V5 battery to the Robot so it lasts longer.', 'Robots may use one V5 Robot Battery.'),
          pick('dc15', 'R8', 'Your VEXos version ends in "b". Can you compete with it?', ['No. That is beta firmware', 'Yes', 'Only in Skills', 'Only if it is the newest'], 'Beta firmware isn\'t legal in competition.'),
          pick('dc16', 'R8', 'The minimum VEXos version goes up today. How long do you usually have to update?', ['7 days', '1 day', '30 days', 'Until Worlds'], 'One week, unless VEX says the update is critical.') ] } ] }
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
