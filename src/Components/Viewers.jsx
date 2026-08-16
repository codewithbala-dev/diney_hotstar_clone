import styled from "styled-components";
import view from "../img/viewers-disney.png";
import v1 from "../videos/1564674844-disney.mp4";
import pixar from "../img/viewers-pixar.png";
import v2 from "../videos/1564676714-pixar.mp4";
import marvel from "../img/viewers-marvel.png";
import v3 from "../videos/1564676115-marvel.mp4";
import starwar from "../img/viewers-starwars.png";
import v4 from "../videos/1608229455-star-wars.mp4";
import national from "../img/viewers-national.png";
import v5 from "../videos/1564676296-national-geographic.mp4";

const Viewers = () => {
  return (
    <Container>
      <Wrap>
        <img
          src={view}
          alt="Disney"
        />

        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        >
          <source
            src={v1}
            type="video/mp4"
          />
        </video>
      </Wrap>

      <Wrap>
        <img
          src={pixar}
          alt="Pixar"
        />

        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        >
          <source
            src={v2}
            type="video/mp4"
          />
        </video>
      </Wrap>

      <Wrap>
        <img
          src={marvel}
          alt="Marvel"
        />

        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        >
          <source
            src={v3}
            type="video/mp4"
          />
        </video>
      </Wrap>

      <Wrap>
        <img
          src={starwar}
          alt="Star Wars"
        />

        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        >
          <source
            src={v4}
            type="video/mp4"
          />
        </video>
      </Wrap>

      <Wrap>
        <img
          src={national}
          alt="National Geographic"
        />

        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        >
          <source
            src={v5}
            type="video/mp4"
          />
        </video>
      </Wrap>
    </Container>
  );
};

const Container = styled.div`
  margin-top: 30px;

  padding: 30px 0 26px;

  display: grid;

  grid-gap: 25px;
  gap: 25px;

  grid-template-columns: repeat(5, minmax(0, 1fr));

  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(1, minmax(0, 1fr));
  }
`;

const Wrap = styled.div`
  padding-top: 56.25%;

  border-radius: 10px;

  box-shadow:
    rgb(0 0 0 / 69%) 0px 26px 30px -10px,
    rgb(0 0 0 / 73%) 0px 16px 10px -10px;

  cursor: pointer;

  overflow: hidden;

  position: relative;

  transition: all 250ms cubic-bezier(0.25, 0.46, 0.45, 0.94);

  border: 3px solid rgba(249, 249, 249, 0.1);

  img {
    inset: 0;

    display: block;

    width: 100%;
    height: 100%;

    object-fit: cover;

    position: absolute;

    top: 0;
    left: 0;

    z-index: 1;

    transition: opacity 500ms ease-in-out;
  }

  video {
    width: 100%;
    height: 100%;

    position: absolute;

    top: 0;
    left: 0;

    object-fit: cover;

    opacity: 0;

    z-index: 0;

    transition: opacity 500ms ease-in-out;
  }

  &:hover {
    box-shadow:
      rgb(0 0 0 / 80%) 0px 40px 58px -16px,
      rgb(0 0 0 / 72%) 0px 30px 22px -10px;

    transform: scale(1.05);

    border-color: rgba(249, 249, 249, 0.8);

    video {
      opacity: 1;
    }
  }
`;

export default Viewers;