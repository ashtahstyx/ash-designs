import styles from "./About.module.scss";
import { images } from "../../assets/images";

const About = () => {
  const heading = "Developer. Designer. Wrangler of Dogs.";

  return (
    <div className={styles.about}>
      <div className={styles.aboutBGText}>
        <span>Meet</span>
        <span>Ash</span>
      </div>
      <div className={styles.aboutImage}>
        <img src={images.HeadshotPng} alt="Ashley headshot" />
      </div>

      <div className={styles.aboutContent}>
        <h2>
          {heading.split(".").map(
            (part, index) =>
              part.trim() && (
                <span key={index}>
                  {part.trim()}
                  <br />
                </span>
              ),
          )}
        </h2>

        <p>
          Hi, I’m Ashley! I’m a front-end developer with a background in graphic
          design, passionate about creating clean, accessible, user-centered
          digital experiences. With 8 years of experience across corporate,
          freelance, and non-profit work, I bring creative vision and technical
          precision to every project.
        </p>

        <p>
          I’m known for my creative instinct, quick uptake of new tools and
          technologies, resourceful problem-solving, and sharp attention to
          detail. I specialize in building responsive, ADA-compliant,
          brand-consistent websites that don’t just look great—they work
          beautifully. From fresh ideas to fine-tuning what exists, I bring
          empathy and a commitment to better solutions. I love tracking down the
          right answer when a hard question comes up, solving tough problems
          with code, and celebrating the little wins that make it all
          worthwhile.
        </p>

        <p>
          Outside of work, life revolves around my corgi and cattle dog, Appa
          and Commander Sheppard. They excel at late-night barking concerts,
          snoring through Zoom calls, and producing impressive fur tumbleweeds.
          I’m also in the early stages of building out a home lab—still deciding
          on the setup, but the planning phase is half the fun.
        </p>
      </div>
    </div>
  );
};

export default About;
