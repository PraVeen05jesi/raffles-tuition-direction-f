# AGENTS.md

Read DESIGN.md before changing anything. It is the build specification for this page and it
overrides your instincts.

Rules that have already been broken once on this project:

1. The copy is the client's. It lives in src/content/site.ts. Do not rewrite, shorten or
   translate it.
2. The GSAP context comes from the callback argument:
   gsap.context((self) => { self.add(...) }). Never reference the context variable inside its
   own initializer. That bug blanked the page on a warm cache.
3. The app is wrapped in an error boundary that renders real content, not null.
4. The page ships prerendered HTML. AI crawlers do not run React.
5. No animation over 1.4s, nothing that loops, no opacity:0 in the stylesheet.
6. One WebGL element, in src/components/glyphWebGL.ts, deletable in three edits (DESIGN.md
   8.8).
7. Check every change at 1440, 1024, 768 and 390 before calling it done.
