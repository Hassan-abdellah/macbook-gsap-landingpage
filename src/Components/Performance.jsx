import { useRef } from "react";
import { performanceImages, performanceImgPositions } from "../constants";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Performance = () => {
  const isMobile = useMediaQuery({ query: "(max-width:1024px)" });

  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".content p",
        {
          opacity: 0,
          y: 10,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".content p",
            start: "top bottom",
            end: "top center",
            invalidateOnRefresh: true,
            scrub: true,
          },
        }
      );

      if (isMobile) return;

      const tl = gsap.timeline({
        defaults: { ease: "power1.inOut", duration: 2, overwrite: true },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "center center",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      performanceImgPositions.forEach((position) => {
        if (position.id === "p5") return;
        const toVars = {};
        if (position.left !== undefined) toVars.left = `${position.left}%`;
        if (position.right !== undefined) toVars.right = `${position.right}%`;
        if (position.bottom !== undefined)
          toVars.bottom = `${position.bottom}%`;
        if (position.transform !== undefined)
          toVars.transform = position.transform;

        tl.to(`.${position.id}`, toVars, 0);
      });
    },
    { scope: sectionRef, dependencies: [isMobile] }
  );

  return (
    <section id="performance" ref={sectionRef}>
      <h2>Next-level graphics performance. Game on.</h2>
      <div className="wrapper">
        {performanceImages.map((image) => (
          <img
            key={image.id}
            src={image.src}
            alt={image.id}
            className={image.id}
          />
        ))}
      </div>

      <div className="content">
        <p>
          Run graphics-intensive workflows with a responsiveness that keeps up
          with your imagination. The M4 family of chips features a GPU with a
          second-generation hardware-accelerated ray tracing engine that renders
          images faster, so{" "}
          <span className="text-white">
            gaming feels more immersive and realistic than ever.
          </span>{" "}
          And Dynamic Caching optimizes fast on-chip memory to dramatically
          increase average GPU utilization — driving a huge performance boost
          for the most demanding pro apps and games.
        </p>
      </div>
    </section>
  );
};

export default Performance;
