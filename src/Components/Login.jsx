import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { signInWithPopup } from "firebase/auth";
import { useDispatch } from "react-redux";

import background from "../img/background.jpg";
import background1 from "../img/disney-vs-hulu.jpg";
import background2 from "../img/Adobe Express - file.png";

import { auth, provider } from "../firebase";
import { setUserLoginDetails } from "../features/user/userSlice";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);

      const user = result.user;

      // Store user information in Redux
      dispatch(
        setUserLoginDetails({
          name: user.displayName,
          email: user.email,
          photo: user.photoURL,
        })
      );

      // Go to Home page
      navigate("/home");
    } catch (error) {
      console.error("Login Error:", error);
    }
  };

  return (
    <Container>
      <Content>
        <BgImage />

        <CTA>
          <CTAlogoOne
            src={background1}
            alt="Disney Plus and Hulu"
          />

          <SignUp onClick={handleLogin}>
            GET DISNEY+
          </SignUp>

          <Description>
            Disney+ brings together unforgettable stories, blockbuster movies,
            exclusive originals, and world-class entertainment from Disney,
            Pixar, Marvel, Star Wars, and National Geographic — all in one place.
          </Description>

          <CTAlogoTwo
            src={background2}
            alt="Disney Plus entertainment"
          />
        </CTA>
      </Content>
    </Container>
  );
}
/* =========================
   Main Container
========================= */

const Container = styled.section`
  width: 100%;
  min-height: 100vh;
`;

/* =========================
   Content
========================= */

const Content = styled.div`
  position: relative;

  width: 100%;
  min-height: 100vh;

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 40px 20px;

  box-sizing: border-box;

  overflow: hidden;
`;

/* =========================
   Background Image
========================= */

const BgImage = styled.div`
  position: absolute;
  inset: 0;

  width: 100%;
  height: 100%;

  background-image: url(${background});
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;

  z-index: 1;

  &::after {
    content: "";

    position: absolute;
    inset: 0;

    background: rgba(0, 0, 0, 0.55);
  }
`;

/* =========================
   CTA Container
========================= */

const CTA = styled.div`
  position: relative;

  width: 100%;
  max-width: 650px;

  display: flex;
  flex-direction: column;

  justify-content: center;
  align-items: center;

  text-align: center;

  z-index: 2;

  margin: 0 auto;

  transition: opacity 0.2s ease-out;

  @media (max-width: 768px) {
    max-width: 90%;
  }

  @media (max-width: 480px) {
    max-width: 95%;
  }
`;

/* =========================
   First Image
========================= */

const CTAlogoOne = styled.img`
  width: 100%;
  max-width: 600px;

  height: auto;

  display: block;

  margin-bottom: 18px;

  object-fit: contain;
`;

/* =========================
   Sign Up Button
========================= */

const SignUp = styled.button`
  width: 100%;

  display: block;

  box-sizing: border-box;

  padding: 16px 0;

  margin-bottom: 18px;

  background-color: #0063e5;

  border: 1px solid transparent;
  border-radius: 4px;

  color: #f9f9f9;

  font-size: 18px;
  font-weight: bold;

  letter-spacing: 1.5px;

  text-decoration: none;

  transition: background-color 0.3s ease, transform 0.2s ease;

  &:hover {
    background-color: #0483ee;
    transform: scale(1.02);
  }

  &:active {
    transform: scale(0.98);
  }

  @media (max-width: 480px) {
    font-size: 15px;
    padding: 14px 0;
  }
`;

/* =========================
   Description
========================= */

const Description = styled.p`
  width: 100%;

  margin: 0 0 24px;

  color: rgba(255, 255, 255, 0.9);

  font-size: 12px;

  line-height: 1.6;

  letter-spacing: 0.5px;

  text-align: center;

  @media (max-width: 768px) {
    font-size: 11px;
  }

  @media (max-width: 480px) {
    font-size: 10px;
    line-height: 1.5;
  }
`;

/* =========================
   Second Image
========================= */

const CTAlogoTwo = styled.img`
  width: 100%;
  max-width: 600px;
  height: auto;

  display: block;

  margin-top: 10px;
  margin-bottom: 10px;

  position: relative;
  z-index: 3;

  object-fit: contain;

  background:  #e8e1e1;
`;

export default Login;