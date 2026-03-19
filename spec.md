# Akanksha Countdown

## Current State
March 19 shows a single CountdownSlide ("7 days to go" visual with big number, no message). There is no Day 7 script slide. Days 6 through 1 each have their own message slide.

## Requested Changes (Diff)

### Add
- `day7` PageId and PAGE_DATA entry with a heartfelt Day 7 message
- After CountdownSlide, a "Continue →" button navigates to the Day7 message slide
- localStorage flag `_countdown_seen` so returning visitors on March 19 skip directly to Day7 slide

### Modify
- CountdownSlide: add a "Continue →" button that calls an `onContinue` prop callback
- App: March 19 flow becomes countdown → day7 (two slides in sequence)
- DATE_TO_PAGE: March 19 still maps to "countdown" as entry point; day7 shown after Continue

### Remove
- Nothing

## Implementation Plan
1. Add `day7` to PageId union
2. Add Day 7 message to PAGE_DATA (image: IMG_5841, message in same emotional Hindi style starting with "7 din baaki hain…")
3. Add `onContinue` prop to CountdownSlide; render glowing "Continue →" button
4. In App, track `countdownSeen` state from localStorage; if March 19 and countdownSeen, show DayPage for day7 directly; otherwise show CountdownSlide and on Continue set flag and switch to day7
