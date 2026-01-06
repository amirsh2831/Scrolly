"use client"
import "./page.css"
import { useRef, useState } from "react";
import ReactLenis from "lenis/react";
import TypewriterTitle from "@/components/kokonutui/type-writer";
import useGSAPHook from "@/lib/gsap";
import Link from "next/link";

export default function Home() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const heroRef = useRef<HTMLDivElement | null>(null)
  const heroImageRef = useRef<HTMLDivElement | null>(null)
  const heroImageElemntRef = useRef<HTMLImageElement | null>(null)
  const heroMaskRef = useRef<HTMLDivElement | null>(null)
  const heroGridRef = useRef<HTMLDivElement | null>(null)
  const marker1Ref = useRef<HTMLDivElement | null>(null)
  const marker2Ref = useRef<HTMLDivElement | null>(null)
  const heroContentRef = useRef<HTMLDivElement | null>(null)
  const scrollbarRef = useRef<HTMLDivElement | null>(null)
  const textRefs = useRef<(HTMLDivElement | null)[]>([])

  const [headers, setHeaders] = useState<boolean[]>([])

  useGSAPHook({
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
  })

  console.log(headers)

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
            <div className="hero-content-block" >
              <div className="hero-content-text" ref={(el) => { textRefs.current[0] = el }}>
                {headers[0] && (
                  <TypewriterTitle sequences={[{ text: "The Power Of GSAP", deleteAfter: false }]} autoLoop={false} typingSpeed={70} />
                )}
                <p>This is how you can make powerful scroll animations and bring your application to life. Scroll to see the magic for yourself!</p>
              </div>
            </div>
            <div className="hero-content-block"
            >
              <div className="hero-content-text"
                ref={(el) => { textRefs.current[1] = el }}
              >
                {headers[1] && (

                  <TypewriterTitle sequences={[{ text: "Easy to Make", deleteAfter: false, pauseAfter: 500 }]} autoLoop={false} typingSpeed={70} />
                )}
                <p>All of the animations are controlled with a single scroll trigger from GSAP. the also I used "lenis" for smooth scroll animation!</p>
              </div>
            </div>
            <div className="hero-content-block"
            >
              <div className="hero-content-text"
                ref={(el) => { textRefs.current[2] = el }}
              >
                {headers[2] && (
                  <TypewriterTitle sequences={[{ text: "Nice experience", deleteAfter: false, pauseAfter: 500 }]} typingSpeed={70} autoLoop={false} />
                )}
                <p>With a bunch of assets made with Figma and a high quality image from Unsplash, and you are ready to go...</p>
              </div>
            </div>
            <div className="hero-content-block">
              <div className="hero-content-text"
                ref={(el) => { textRefs.current[3] = el }}
              >

                {headers[3] && (
                  <TypewriterTitle sequences={[{ text: "Hope you enjoyed!", deleteAfter: false, pauseAfter: 500 }]} typingSpeed={70} autoLoop={false} />
                )}
                <p>
                  you can check the srouce code at <Link href={"https://github.com/amirsh2831"}>my github</Link> to use it in your own projects.
                </p>
              </div>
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
