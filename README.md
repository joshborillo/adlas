# adlas

adlas is a Chrome extension that replaces detected advertisements with educational content such as poems, fun facts, riddles, and puzzles.

## Motivation
Online ads are often distracting and cognitively draining. adlas explores an alternative: transforming ad space into moments of reflection or learning without blocking content entirely.

## How It Works (v0.1)
adlas runs a content script that scans the DOM and applies heuristic-based rules to identify likely ad containers:
 - Element size thresholds
 - Text-based indicators (ie. "ad", "sponsored")
 - Structural exclusions (navigation, interactive UI)

Detected elements are replaced with lightweight educational content.

## Limitations
 - Ads inside iframes may not be detected
 - Late-loaded ads on dynamic websites may be missed
 - Heuristics prioritize avoiding false positives over completeness

These tradeoffs are intentional for early iterations.

## Tech Stack
 - JavaScript
 - Chrome Extensions (Manifest V3)
 - DOM APIs

## Future Work
 - MutationObserver for dynamic ad detection
 - Content rotation (facts, puzzles, poems)
 - User preferences and topic selection
 - Improved site-specific heuristics

## Status
v0.1 MVP - actively iterating# adlas
