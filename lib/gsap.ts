import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React from "react";

interface GsapHookProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  heroRef: React.RefObject<HTMLDivElement | null>;
  heroContentRef: React.RefObject<HTMLDivElement | null>
  heroImageRef: React.RefObject<HTMLDivElement | null>;
  heroImageElemntRef: React.RefObject<HTMLImageElement | null>;
  heroGridRef: React.RefObject<HTMLDivElement | null>;
  scrollbarRef: React.RefObject<HTMLDivElement | null>;
  marker1Ref: React.RefObject<HTMLDivElement | null>;
  marker2Ref: React.RefObject<HTMLDivElement | null>;
  heroMaskRef: React.RefObject<HTMLDivElement | null>;
  textRefs: React.RefObject<(HTMLDivElement | null)[]>;
  setHeaders: React.Dispatch<React.SetStateAction<boolean[]>>
}

const useGSAPHook = (
  {
    containerRef,
    heroRef,
    heroImageRef,
    heroImageElemntRef,
    heroMaskRef,
    heroGridRef,
    marker1Ref,
    marker2Ref,
    heroContentRef,
    scrollbarRef,
    textRefs,
    setHeaders
  }: GsapHookProps
) => {

  const startTyping = (index: number) => {
    setHeaders((prev: boolean[]) => {
      if (prev[index]) return prev;

      const next = [...prev];
      next[index] = true;
      return next;
    });
  };

  gsap.registerPlugin(ScrollTrigger)

  return useGSAP(() => {
    const container = containerRef.current;
    const heroContent = heroContentRef.current;
    const heroImage = heroImageRef.current;
    const heroImageElemnt = heroImageElemntRef.current;
    const heroGrid = heroGridRef.current;
    const scrollbar = scrollbarRef.current;
    const marker1 = marker1Ref.current;
    const marker2 = marker2Ref.current;
    const mask = heroMaskRef.current;

    const heroContentHeight = heroContent?.offsetHeight || 1000;
    const viewportheight = window.innerHeight;
    const heroContentInstance = heroContentHeight - viewportheight;

    const heroIMageHeight = heroImage?.offsetHeight || 500;
    const heroImageMovedHeight = heroIMageHeight - viewportheight;

    const ease = (x: number) => x * x * (3 - 2 * x);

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
          heroMaskScale = 2.7 - phaseProgress * 1.5;
          heroImageSaturation = 1 - phaseProgress;
          imageOverlayOpacity = 0.35 + phaseProgress * 0.35;
        } else if (self.progress <= 0.75) {
          heroMaskScale = 1.2;
          heroImageSaturation = 0;
          imageOverlayOpacity = 0.7;
        } else if (self.progress <= 0.85) {
          const phaseProgress = ease((self.progress - 0.75) / 0.1)
          heroMaskScale = 1.2 + phaseProgress * 1.5;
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

        let textDisplay: boolean[] = [];
        if (self.progress <= 0) {
          textDisplay = [true, false, false, false]
        } else if (self.progress <= 0.25) {
          textDisplay = [true, true, false, false]
        } else if (self.progress <= 0.5) {
          textDisplay = [true, true, true, false]
        } else if (self.progress <= 0.7) {
          textDisplay = [true, true, true, true]
        }



      }
    })

    textRefs.current.forEach((el, index) => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        once: true,
        onEnter: () => {
          startTyping(index)
        }
      })
    })
  }, { scope: containerRef })

}


export default useGSAPHook;
