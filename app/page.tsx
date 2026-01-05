"use client"
import "./page.css"
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap"
import ReactLenis from "lenis/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const containerRef = useRef(null)
  const heroRef = useRef(null)
  const heroImageRef = useRef(null)
  const heroImageElemntRef = useRef(null)
  const heroMaskRef = useRef(null)
  const heroGridRef = useRef(null)
  const marker1Ref = useRef(null)
  const marker2Ref = useRef(null)
  const heroContentRef = useRef(null)
  const scrollbarRef = useRef(null)

  useGSAP(() => {
    const container = heroContentRef.current;
    const heroContent = heroContentRef.current;
    const heroImage = heroImageRef.current;
    const heroImageElemnt = heroImageElemntRef.current;
    const heroGrid = heroGridRef.current;
    const scrollbar = scrollbarRef.current;
    const marker1 = marker1Ref.current;
    const marker2 = marker2Ref.current;
    const mask = heroMaskRef.current;

    const heroContentHeight = heroContent.offsetHeight;
    const viewportheight = window.innerHeight;
    const heroContentInstance = heroContentHeight - viewportheight;

    const heroIMageHeight = heroImage.offsetheight;
    const heroImageMovedHeight = heroIMageHeight - viewportheight;

    const ease = (x) => x * x * (3 - 2 * x);

    ScrollTrigger.create({
      trigger: ".hero",
      start: "top top",
      end: `+=${window.innerHeight * 4}px`,
      pin: true,
      pinSpacing: true,
      scrub: 1,
      onUpdate: (self) => {
        gsap.set(scrollbar, {
          "--progress": self.progress
        });

        gsap.set(heroContent, {
          y: -self.progress * heroContentInstance
        });

        let heroImageProgress;
        if (self.progress <= 0.45) {
          heroImageProgress = ease(self.progress / 0.45) * 0.65;
        } else if (self.progress <= 0.75) {
          heroImageProgress = 0.65;
        } else {
          heroImageProgress = 0.65 + ease((self.progress - 0.75) / 0.25) * 0.35
        }

        gsap.set(heroImage, {
          y: heroImageProgress * heroContentInstance
        })

        let heroMaskScale;
        let imageOverlayOpacity;
        let heroImageSaturation;

        if (self.progress <= 0.4) {
          heroMaskScale = 2.5;
          heroImageSaturation = 1;
          imageOverlayOpacity = 0.35;
        } else if (self.progress <= 0.5) {
          const phaseProgress = ease((self.progress - 0.4) / 0.1)
          heroMaskScale = 2.5 - phaseProgress * 1.5;
          heroImageSaturation = 1 - phaseProgress;
          imageOverlayOpacity = 0.35 + phaseProgress * 0.35;
        } else if (self.progress <= 0.75) {
          heroMaskScale = 1;
          heroImageSaturation = 0;
          imageOverlayOpacity = 0.7;
        } else if (self.progress <= 0.85) {
          const phaseProgress = ease((self.progress - 0.75) / 0.1)
          heroMaskScale = 1 + phaseProgress * 1.5;
          heroImageSaturation = phaseProgress;
          imageOverlayOpacity = 0.7 - phaseProgress * 0.35;
        } else {
          heroMaskScale = 2.5;
          heroImageSaturation = 1;
          imageOverlayOpacity = 0.35
        }

        gsap.set(mask, {
          scale: heroMaskScale
        })

        gsap.set(heroImage, {
          "--overlay-opacity": imageOverlayOpacity
        })

        gsap.set(heroImage, {
          filter: `saturate(${heroImageSaturation})`
        })


        let heroGridOpacity;

        if (self.progress <= 0.475) {
          heroGridOpacity = 0;
        } else if (self.progress <= 0.5) {
          heroGridOpacity = ease((self.progress - 0.475) / 0.025)
        } else if (self.progress <= 0.75) {
          heroGridOpacity = 1;
        } else if (self.progress <= 0.775) {
          heroGridOpacity = ease((self.progress - 0.75) / 0.025)
        } else {
          heroGridOpacity = 0;
        }

        gsap.set(heroGrid, {
          opacity: heroGridOpacity
        })

        let marker1Opacity;
        if (self.progress <= 0.5) {
          marker1Opacity = 0;
        } else if (self.progress <= 0.525) {
          marker1Opacity = ease((self.progress - 0.5) / 0.025)
        } else if (self.progress <= 0.7) {
          marker1Opacity = 1;
        } else if (self.progress <= 0.75) {
          marker1Opacity = 1 - ease((self.progress - 0.7) / 0.05)
        } else {
          marker1Opacity = 0;
        }

        gsap.set(marker1, {
          opacity: marker1Opacity
        })

        let marker2Opacity;
        if (self.progress <= 0.55) {
          marker2Opacity = 0;
        } else if (self.progress <= 0.575) {
          marker2Opacity = ease((self.progress - 0.55) / 0.025)
        } else if (self.progress <= 0.7) {
          marker2Opacity = 1;
        } else if (self.progress <= 0.75) {
          marker2Opacity = 1 - ease((self.progress - 0.7) / 0.05)
        } else {
          marker2Opacity = 0;
        }

        gsap.set(marker2, {
          opacity: marker2Opacity
        })

      }
    })

  }, { scope: containerRef })

  return (
    <>
      <ReactLenis root />
      <div className="container" ref={containerRef}>
        <section className="hero" ref={heroRef}>
          <div className="hero-image" ref={heroImageRef}>
            <img src="/hero-image-3.jpg" alt="" ref={heroImageElemntRef} />
          </div>

          <div className="hero-mask" ref={heroMaskRef}></div>

          <div className="hero-grid-overlay" ref={heroGridRef}>
            <img src="grid.svg" alt="" />
          </div>

          <div className="marker marker-1" ref={marker1Ref}>
            <span className="marker-icon"></span>
            <p className="marker-text">The Woods</p>
          </div>

          <div className="marker marker-2" ref={marker2Ref}>
            <span className="marker-icon"></span>
            <p className="marker-text">The Road</p>
          </div>


          <div className="hero-content" ref={heroContentRef}>
            <div className="hero-content-block">
              <h2>The Power of GSAP</h2>
              <p>This is how you can make powerful scroll animations and bring your application to life. Scroll to see the magic for yourself!</p>
            </div>
            <div className="hero-content-block">
              <h2>Easy to Make</h2>
              <p>All of the animations are controlled with a single scroll trigger from GSAP. the also I used "lenis" for smooth scroll animation!</p>
            </div>
            <div className="hero-content-block">
              <h2>Nice experience</h2>
              <p>With a bunch of assets made with Figma and a high quality image from Unsplash, and you are ready to go...</p>
            </div>
            <div className="hero-content-block">
              <h2>The End</h2>
            </div>
          </div>

          <div className="hero-scroll-progress-bar" ref={scrollbarRef}>
          </div>
        </section>
        <section className="outro">
          you have reach the end of the page!
        </section>
      </div>
    </>
  );
}
