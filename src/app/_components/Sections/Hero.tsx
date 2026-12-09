import { Fade } from "@animations/Fade";

export default function Hero() {
  return (
    <section>
      <Fade as="article" trigger="mount" direction="up" duration={0.6}>
        <h1>Hero</h1>
      </Fade>
    </section>
  );
}
