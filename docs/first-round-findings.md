# First-round usability findings

## Decision

The first test supports the core Atlas concept, but not the current onboarding.

Keep the network-first model, the explicit relationship route and the visible uncertainty system. Rework the starting-point hierarchy, song/video explanation and contribution flow before testing visual polish.

## What the five responses establish

### The historical route is viable

Four of five participants correctly followed the original “Amantombazane” route through the remix and Kid X to “Caracara.” This is the strongest result in the round. The route can introduce a second scene without drawing a false direct connection between Boyz N Bucks and “Caracara.”

### Uncertainty can be part of the interface

Four of five understood that DJ Doowap was represented through a later touring association rather than confirmed official membership. This validates the principle of showing uncertain and qualified relationships instead of hiding them.

The one failure matters: a participant used aesthetic fit as evidence of membership. Evidence labels must therefore be prominent enough to resist a fan's prior assumptions, not merely available somewhere in the entry text.

### The graph currently tells two different starting stories

Only one participant identified the original “Amantombazane” as the intended opening. Three selected Boyz N Bucks because it was the first node on the left and the apparent origin of the branches.

That is a design contradiction, not participant error. The product currently treats:

- Boyz N Bucks as the visual origin of the network; and
- “Amantombazane” as the suggested editorial entry point.

The next version must distinguish those ideas. “Historical context” and “start exploring here” cannot rely on graph position and a small label to communicate different meanings.

### Song and video separation is structurally correct but poorly introduced

Only two participants clearly explained that the song and official music video were linked but separate records. Others discussed themes, asked whether they had to leave the Atlas to watch the video, or did not understand the task.

The data model should remain separate. The interface needs a plain explanation such as: “The song and video have different credits, so the Atlas records them separately.” A recognisable video thumbnail or play link can then reinforce the distinction.

### Contribution discovery is not contribution understanding

Three participants saved something, but none supplied a source URL. The saved attempts included an unsourced list in a producer field, a note that information was incomplete, and a plausible key-figures list without evidence.

The button is discoverable enough to test, but the workflow does not yet teach:

- what counts as evidence;
- what kind of value belongs in the selected field;
- whether a source link is required;
- who reviews the suggestion; or
- what happens after submission.

A public contribution system should not be built on this version of the form.

## Prioritized changes for the next prototype

### P0 — repair meaning before visual polish

1. **Create one explicit entry action.** Add a short “Start with the original ‘Amantombazane’” action outside the graph. Keep Boyz N Bucks labelled as surrounding historical context rather than competing for the role of first step.
2. **Use plain record language.** Add one sentence beside the song/video switch explaining why the two records are separate. Rename the controls to “Song credits” and “Music-video credits” if that tests more clearly.
3. **Redesign the contribution form around evidence.** Show the selected field, an example of a valid answer, a required source URL for factual claims, and the message “This will be reviewed before publication.” Reject empty or field-mismatched submissions in the prototype.
4. **Shorten and clarify test instructions.** Explain node selection, solid versus dashed lines, linked records and returning to the graph in a three-step orientation. Avoid a long instruction manual.

### P1 — improve route legibility

5. **Keep the main route on one visual spine.** Make original song → remix → Kid X → “Caracara” the strongest line. Group K.O and Cashtime Life visibly around “Caracara” as its satellite context.
6. **Separate node meaning from reading order.** Use stronger type labels and a selected-route state so “leftmost” does not automatically mean “start here.” Colour can later reinforce entity and relationship types, but should not carry the meaning alone.
7. **Reduce initial reading load.** Reveal detailed interpretation and research status after selection rather than presenting every explanation at once.

### P2 — test richer cultural context later

8. Add photographs, video thumbnails and playable media only after the revised structure passes another comprehension test.
9. Prototype one light discovery mechanic, such as revealing the next documented connection, without scoring historical knowledge or hiding evidence.
10. Treat current news and new releases as a separate return-use experiment. The archive should not become a news feed by accident.

## Next test

Run a second round with five new participants after the P0 changes. Include at least one person who is mostly new to the scene, because this round contained only highly familiar and partly familiar fans.

Capture device type automatically or ask it directly. Keep the same route and uncertainty tasks so results can be compared, but rewrite the start and song/video tasks in plain language. Add one contribution-quality check: the participant must identify what source they would attach and why it supports the field.

The next round succeeds if:

- at least four of five enter through the intended editorial start;
- at least four of five explain song versus video records correctly;
- at least four of five still trace the “Caracara” route correctly;
- at least four of five retain the association-versus-membership distinction; and
- at least three of five can describe a valid, reviewable contribution with an appropriate source.

## Limits of this evidence

- Five friend-recruited participants are useful for repeated usability failures, not population-level conclusions.
- No participant was mostly new to the history.
- Device type was not captured.
- The test was unmoderated, so hesitation and misclicks were inferred from written answers rather than directly observed.
- Completion times may contain unobserved pauses.
- Positive comments may be affected by participants' relationship with the researcher.
