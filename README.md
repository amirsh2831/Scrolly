### Scrolly
scrolly is one of my weekend projects where I expoire the power of GSAP in scroll animations with a simple Next.js + Typescript app. The app is deployed on [Vercel](https://scrolly-nu.vercel.app/) and you can visit to see the effect yourseelf.

#### GSAP
GSAP helps you build lovely scroll animations and parallax effects easily. it's powerful useGSAP hook that comes with react helps you build customized and nice animations based on user scroll. Using GSAP's scrollTrigger I managed to controll multiple layers of scroll dependednt animations. also I used Lenis to get the smooth scrolling effect.

 #### Assets
 the assets i used on this projects are some poorly made svg files made by me, in figma in just a few minutes, if you want to be more creative you can make your own too look nicer, but for the sake of this project I did not spend much time on it.

 - Mask image (.svg)
 - Grid image (.svg)
 - Main background image (.jpeg) -> Must be high quality 

---
### The Idea
the idea is to use the scroll progress kindly given to us by GSAP and makes changes to multiple part of the UI in order to create an Spatial scene kind of like the old Call of Duty games. I used refs to controll these parts. the amazing thing is that all the animations except fot the type-writer effect on the heading are just controlled by a single scroll trigger. based on user progress I used refs to change the hero image **y**, the overlay opacity, the mask scale, the grid opacity and the markers animation.


also for the heading I used an array of refs to make an scroll trigger for each one and make sure the animation only happens when the text is in the viewport and only once. for the animations I used **@kokonutui/type-writer** that is based on shadcn.


 <img width="1919" height="861" alt="image" src="https://github.com/user-attachments/assets/e749ae08-1390-4604-b4ff-44a33f1a834f" />
