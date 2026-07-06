# 08 — Extended Animation Libraries

Full code patterns for GSAP, Motion One, Locomotive Scroll, and Rive — the libraries beyond the core Framer Motion stack.

---

## GSAP + ScrollTrigger

### Install
```bash
npm install gsap
```

### Basic Setup in Next.js (client component)
```tsx
"use client"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)
```

### 1. Scrub Animation (scroll-tied, 1:1)
Replaces the manual `progress * frameIndex` logic:

```tsx
useEffect(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 1,        // 1 = smooth lag, true = instant, 2 = more lag
      pin: true,       // replaces the 400vh sticky pattern
      anticipatePin: 1,
    },
  })

  tl.to(canvasRef.current, { opacity: 0 })
    .to(textRef.current, { y: -100, opacity: 0 }, "<")
    .to(cardRef.current, { x: 200, opacity: 1 })

  return () => ScrollTrigger.getAll().forEach(t => t.kill())
}, [])
```

### 2. Frame Sequence with GSAP (alternative to manual RAF)
```tsx
useEffect(() => {
  const obj = { frame: 0 }

  gsap.to(obj, {
    frame: FRAME_COUNT - 1,
    snap: "frame",
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "top top",
      end: "+=3000",    // 3000px of scroll distance
      scrub: 0.5,
      pin: true,
    },
    onUpdate: () => drawFrame(Math.round(obj.frame)),
  })

  return () => ScrollTrigger.getAll().forEach(t => t.kill())
}, [loaded])
```

### 3. Parallax Elements
```tsx
useEffect(() => {
  gsap.to(".parallax-slow", {
    yPercent: -30,
    ease: "none",
    scrollTrigger: {
      trigger: ".parallax-section",
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  })
}, [])
```

### 4. Staggered Reveal (GSAP alternative to AnimatedSection)
```tsx
useEffect(() => {
  gsap.fromTo(
    ".card",
    { opacity: 0, y: 60 },
    {
      opacity: 1,
      y: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".cards-container",
        start: "top 80%",
        once: true,
      },
    }
  )
}, [])
```

### 5. Horizontal Scroll Section
```tsx
useEffect(() => {
  const panels = gsap.utils.toArray(".panel")

  gsap.to(panels, {
    xPercent: -100 * (panels.length - 1),
    ease: "none",
    scrollTrigger: {
      trigger: ".horizontal-section",
      pin: true,
      scrub: 1,
      snap: 1 / (panels.length - 1),
      end: () => "+=" + document.querySelector(".horizontal-section").offsetWidth,
    },
  })
}, [])
```

### 6. Text Split Animation (SplitText — Club GreenSock)
```tsx
import { SplitText } from "gsap/SplitText"
gsap.registerPlugin(SplitText)

useEffect(() => {
  const split = new SplitText(".hero-heading", { type: "words,chars" })

  gsap.fromTo(
    split.chars,
    { opacity: 0, y: 100 },
    {
      opacity: 1,
      y: 0,
      stagger: 0.02,
      duration: 0.5,
      ease: "power4.out",
      scrollTrigger: {
        trigger: ".hero-heading",
        start: "top 80%",
      },
    }
  )
}, [])
```

### GSAP Cleanup Pattern (critical in Next.js)
```tsx
useEffect(() => {
  const ctx = gsap.context(() => {
    // All GSAP animations here are scoped to this context
    gsap.from(".my-element", { opacity: 0, y: 30 })
  }, containerRef) // scope to container

  return () => ctx.revert() // cleans up all animations on unmount
}, [])
```

---

## Motion One

Lightweight, Web Animations API based. No React wrapper needed.

### Install
```bash
npm install motion
```

### 1. Scroll-linked value
```tsx
"use client"
import { useEffect } from "react"
import { animate, scroll } from "motion"

useEffect(() => {
  const stop = scroll(
    animate(".progress-bar", { scaleX: [0, 1] }, { duration: 1 }),
    { axis: "y" }
  )
  return stop
}, [])
```

### 2. In-view animation
```tsx
import { inView, animate } from "motion"

useEffect(() => {
  return inView(".card", ({ target }) => {
    animate(target, { opacity: [0, 1], y: [30, 0] }, { duration: 0.6 })
  })
}, [])
```

### 3. React hook version
```tsx
import { useAnimate, useInView } from "motion/react"

function Card() {
  const [scope, animate] = useAnimate()
  const isInView = useInView(scope)

  useEffect(() => {
    if (isInView) {
      animate(scope.current, { opacity: 1, y: 0 }, { duration: 0.5 })
    }
  }, [isInView])

  return <div ref={scope} style={{ opacity: 0, y: 30 }}>Card</div>
}
```

---

## Locomotive Scroll

### Install
```bash
npm install locomotive-scroll
```

### Setup in Next.js
```tsx
"use client"
import { useEffect, useRef } from "react"
import LocomotiveScroll from "locomotive-scroll"
import "locomotive-scroll/dist/locomotive-scroll.css"

export function LocomotiveProvider({ children }) {
  const containerRef = useRef(null)
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current = new LocomotiveScroll({
      el: containerRef.current,
      smooth: true,
      lerp: 0.08,          // smoothness factor (lower = smoother)
      multiplier: 1,       // scroll speed
      smartphone: { smooth: true },
      tablet: { smooth: true },
    })

    return () => scrollRef.current?.destroy()
  }, [])

  return (
    <div data-scroll-container ref={containerRef}>
      {children}
    </div>
  )
}
```

### Data Attribute Patterns
```html
<!-- Basic scroll element -->
<div data-scroll>Animates on scroll</div>

<!-- Parallax speed (-2 to 2, negative = slower than scroll) -->
<div data-scroll data-scroll-speed="-2">Slow parallax bg</div>
<div data-scroll data-scroll-speed="2">Fast parallax element</div>

<!-- Sticky element within scroll -->
<div data-scroll data-scroll-sticky data-scroll-target="#section">
  Sticky inside section
</div>

<!-- Trigger class on enter -->
<div data-scroll data-scroll-class="is-visible" data-scroll-repeat>
  Gets .is-visible when scrolled into view
</div>

<!-- Horizontal scroll within section -->
<div data-scroll data-scroll-direction="horizontal" data-scroll-speed="4">
  Moves horizontally as page scrolls vertically
</div>
```

### Note on Locomotive vs Lenis
- **Lenis** = lighter, cleaner API, easier React integration → use for most projects
- **Locomotive** = more features, data-attribute driven, heavier → use when you need the parallax data attributes or classic Awwwards feel
- **Never use both together** — they both intercept native scroll

---

## Rive (Interactive Animations)

### Install
```bash
npm install @rive-app/react-canvas
```

### Basic Embed
```tsx
"use client"
import { useRive } from "@rive-app/react-canvas"

export function HeroAnimation() {
  const { RiveComponent } = useRive({
    src: "/animations/hero.riv",
    stateMachines: "Main",  // state machine name from Rive app
    autoplay: true,
  })

  return <RiveComponent className="w-full h-full" />
}
```

### Hover Interaction
```tsx
import { useRive, useStateMachineInput } from "@rive-app/react-canvas"

export function InteractiveButton() {
  const { rive, RiveComponent } = useRive({
    src: "/animations/button.riv",
    stateMachines: "ButtonSM",
    autoplay: true,
  })

  const hoverInput = useStateMachineInput(rive, "ButtonSM", "isHovered")

  return (
    <div
      onMouseEnter={() => hoverInput && (hoverInput.value = true)}
      onMouseLeave={() => hoverInput && (hoverInput.value = false)}
    >
      <RiveComponent />
    </div>
  )
}
```

### Scroll-progress input
```tsx
import { useRive, useStateMachineInput } from "@rive-app/react-canvas"

export function ScrollAnimation() {
  const { rive, RiveComponent } = useRive({
    src: "/animations/scroll.riv",
    stateMachines: "ScrollSM",
    autoplay: true,
  })

  const progressInput = useStateMachineInput(rive, "ScrollSM", "progress")

  useEffect(() => {
    const handleScroll = () => {
      if (!progressInput) return
      const progress = window.scrollY / (document.body.scrollHeight - window.innerHeight)
      progressInput.value = progress * 100  // Rive expects 0-100
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [progressInput])

  return <RiveComponent className="w-full h-screen" />
}
```

---

## Lottie (After Effects exports)

### Install
```bash
npm install lottie-react
```

### Basic
```tsx
import Lottie from "lottie-react"
import animationData from "@/public/animations/hero.json"

export function LottieHero() {
  return (
    <Lottie
      animationData={animationData}
      loop={true}
      autoplay={true}
      style={{ width: 400, height: 400 }}
    />
  )
}
```

### Scroll-controlled
```tsx
import { useLottie } from "lottie-react"

export function ScrollLottie({ animationData }) {
  const { View, goToAndStop, totalFrames } = useLottie({
    animationData,
    autoplay: false,
    loop: false,
  })

  useEffect(() => {
    const handleScroll = () => {
      const progress = window.scrollY / (document.body.scrollHeight - window.innerHeight)
      goToAndStop(Math.floor(progress * totalFrames), true)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [totalFrames])

  return View
}
```

---

## Quick Decision Matrix

```
User wants scroll animation that plays frames?
  → Frame-sequence canvas (manual RAF or GSAP ScrollTrigger)

User wants elements to animate as you scroll (parallax, reveals)?
  → GSAP ScrollTrigger (most control) or Framer Motion whileInView (simpler)

User wants buttery smooth scroll feel?
  → Lenis (lighter) or Locomotive (heavier)

User wants After Effects motion graphic on the page?
  → Lottie

User wants an interactive character/illustration?
  → Rive

User wants text to split and animate per-character?
  → GSAP SplitText (Club) or manually split + Framer Motion stagger

User wants the lightest possible scroll animation?
  → Motion One
```
