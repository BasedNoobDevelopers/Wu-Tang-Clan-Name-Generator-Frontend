"use client";

import { Bebas_Neue, Oswald, Special_Elite } from "next/font/google";
import { useMemo, useState } from "react";
import  Image  from "next/image"

const bebas = Bebas_Neue({ subsets: ["latin"], weight: "400" });
const oswald = Oswald({ subsets: ["latin"], weight: ["400", "700"] });
const specialElite = Special_Elite({ subsets: ["latin"], weight: "400" });

// Paste your existing data URL from the original HTML here.
const BACKGROUND_IMAGE = "";

export default function Page() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState("M");
  const [genderError, setGenderError] = useState(false)
  const [showResult, setShowResult] = useState(false);
  const [resultName, setResultName] = useState("");
  const [resultTitle, setResultTitle] = useState("");
  const [resultImg, setResultImg] = useState(" ")
  const [firstNameError, setFirstNameError] = useState(false);
  const [lastNameError, setLastNameError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const resultKey = useMemo(
    () => `${resultName}-${resultTitle}`,
    [resultName, resultTitle]
  );

  const generateName = async () => {
    const trimmedFirst = firstName.trim();
    const trimmedLast = lastName.trim();

    const missingFirst = !trimmedFirst;
    const missingLast = !trimmedLast;

    setFirstNameError(missingFirst);
    setLastNameError(missingLast);
    setApiError("");

    if (missingFirst || missingLast) return;

    try {
      setLoading(true);

      const response = await fetch("http://localhost:8080/v1/generator/random", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: trimmedFirst,
          lastName: trimmedLast,
          gender
        }),
      });

      const data = await response.json();
      console.log(data);

      if (!response.ok) {

        throw new Error(data?.message || "Failed to generate Wu-Tang name");
      }

      setShowResult(false);

      window.setTimeout(() => {
        setResultName(data.firstName + " " + data.secondName);
        setResultTitle(data.titleName);
        setResultImg(data.imageUrl);
        setShowResult(true);
      }, 100);
    } catch (error) {
      setApiError(
        error instanceof Error
          ? error.message
          : "Something went wrong while generating your Wu-Tang name"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      void generateName();
    }
  };

  return (
    <main className={`${oswald.className} mainWrapper`}>
      <div
        className="bgBackdrop"
        style={
          BACKGROUND_IMAGE
            ? { backgroundImage: `url(${BACKGROUND_IMAGE})` }
            : undefined
        }
      />
      <div className="grain" />
      <div className="vignette" />

      <div className="main">
        <h1 className={bebas.className}>Wu-Tang Name Generator</h1>
        <p className={`${specialElite.className} subtitle`}>
          Enter the 36 Chambers
        </p>

        <div className="card">
          <label htmlFor="firstName">First Name</label>
          <input
            id="firstName"
            type="text"
            value={firstName}
            onChange={(event) => {
              setFirstName(event.target.value);
              if (firstNameError) setFirstNameError(false);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Your first name"
            autoComplete="off"
            className={firstNameError ? "error" : ""}
          />

          <label htmlFor="lastName">Last Name</label>
          <input
            id="lastName"
            type="text"
            value={lastName}
            onChange={(event) => {
              setLastName(event.target.value);
              if (lastNameError) setLastNameError(false);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Your last name"
            autoComplete="off"
            className={lastNameError ? "error" : ""}
          />

           <label htmlFor="gender">Gender</label>
           <select
              id="gender"
              value={gender}
              onChange={(event) => {
                 setGender(event.target.value as "M" | "F" | "");
                 if (genderError) setGenderError(false);
              }}
              className={genderError ? "error" : ""}>
              <option value="">Select gender</option>
              <option value="M">Male</option>
              <option value="F">Female</option>
            </select>
      

          <button
            type="button"
            className={`${bebas.className} btnGenerate`}
            onClick={() => void generateName()}
            disabled={loading}
          >
            {loading ? "GENERATING..." : "GENERATE YOUR WU-TANG NAME"}
          </button>

          {apiError ? <p className="errorMessage">{apiError}</p> : null}

          <div className={`resultArea ${showResult ? "visible" : ""}`}>
            <div className={`${specialElite.className} resultLabel`}>
              Your Wu-Tang Name Is
            </div>
            <div className={`${specialElite.className} resultLabel`}>
              <img src={resultImg} alt="wutang-image" />
            </div>
            <div key={resultKey} className={`${bebas.className} resultName`}>
              {resultName}
            </div>
            <div className={`${specialElite.className} resultTitle`}>
              {resultTitle}
            </div>
          </div>
        </div>

        <p className={`${specialElite.className} tagline`}>
          Wu-Tang is forever
        </p>
      </div>

      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --wu-yellow: #f5c518;
          --wu-gold: #d4a017;
          --wu-dark: #0a0a0a;
          --wu-red: #8b0000;
        }

        html,
        body {
          min-height: 100%;
          background: var(--wu-dark);
          color: #fff;
          overflow-x: hidden;
        }

        body {
          position: relative;
        }

        .mainWrapper {
          min-height: 100vh;
          position: relative;
          background: var(--wu-dark);
          color: #fff;
        }

        .bgBackdrop {
          position: fixed;
          inset: 0;
          z-index: 0;
          background-color: #464646;
          background-repeat: repeat;
          background-size: 600px auto;
          filter: brightness(0.7) saturate(0.85);
        }

        .grain {
          position: fixed;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E");
          opacity: 0.12;
        }

        .vignette {
          position: fixed;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background: radial-gradient(
            ellipse at center,
            transparent 50%,
            rgba(0, 0, 0, 0.5) 100%
          );
        }

        .main {
          position: relative;
          z-index: 2;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        h1 {
          font-size: clamp(2.8rem, 8vw, 6rem);
          letter-spacing: 0.08em;
          color: var(--wu-yellow);
          text-shadow: 3px 3px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000,
            -2px 2px 0 #000, 0 0 20px rgba(0, 0, 0, 0.9),
            0 0 60px rgba(0, 0, 0, 0.7);
          text-align: center;
          line-height: 1;
          margin-bottom: 0.25rem;
          background: rgba(0, 0, 0, 0.6);
          padding: 0.3rem 1.2rem;
          border-radius: 4px;
        }

        .subtitle {
          font-size: clamp(0.85rem, 2.5vw, 1.1rem);
          color: rgba(255, 255, 255, 0.5);
          letter-spacing: 0.3em;
          text-transform: uppercase;
          margin-bottom: 2.5rem;
          text-align: center;
        }

        .card {
          background: rgba(10, 10, 10, 0.85);
          border: 1px solid rgba(245, 197, 24, 0.15);
          border-radius: 2px;
          padding: 2.5rem 3rem;
          width: 100%;
          max-width: 520px;
          backdrop-filter: blur(20px);
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.7),
            inset 0 1px 0 rgba(245, 197, 24, 0.08);
        }

        .card label {
          display: block;
          font-size: 0.75rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--wu-yellow);
          margin-bottom: 0.5rem;
          opacity: 0.8;
        }

        .card input {
          width: 100%;
          padding: 0.9rem 1rem;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(245, 197, 24, 0.2);
          border-radius: 2px;
          color: #fff;
          font-size: 1.1rem;
          letter-spacing: 0.05em;
          outline: none;
          transition: border-color 0.3s, box-shadow 0.3s;
          margin-bottom: 1.5rem;
        }

        .card input:focus {
          border-color: var(--wu-yellow);
          box-shadow: 0 0 15px rgba(245, 197, 24, 0.15);
        }

        .card input::placeholder {
          color: rgba(255, 255, 255, 0.2);
        }

        .card input.error {
          border-color: var(--wu-red);
        }

        .btnGenerate {
          width: 100%;
          padding: 1rem;
          background: var(--wu-yellow);
          color: var(--wu-dark);
          font-size: 1.6rem;
          letter-spacing: 0.15em;
          border: none;
          border-radius: 2px;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: transform 0.15s, box-shadow 0.3s, opacity 0.3s;
        }

        .btnGenerate:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(245, 197, 24, 0.35);
        }

        .btnGenerate:active {
          transform: translateY(0);
        }

        .btnGenerate:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .btnGenerate::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.25),
            transparent
          );
          transform: translateX(-100%);
          transition: none;
        }

        .btnGenerate:hover::after {
          animation: shimmer 0.6s ease forwards;
        }

        @keyframes shimmer {
          to {
            transform: translateX(100%);
          }
        }

        .errorMessage {
          margin-top: 1rem;
          color: #ff8d8d;
          font-size: 0.95rem;
          text-align: center;
        }

        .resultArea {
          margin-top: 2rem;
          text-align: center;
          min-height: 100px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s, transform 0.6s;
        }

        .resultArea.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .resultLabel {
          font-size: 0.8rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.4);
          margin-bottom: 0.75rem;
        }

        .resultName {
          font-size: clamp(1.8rem, 5vw, 3rem);
          color: var(--wu-yellow);
          text-shadow: 0 0 40px rgba(245, 197, 24, 0.4);
          line-height: 1.15;
          animation: nameReveal 0.5s ease-out;
        }

        .resultTitle {
          font-size: clamp(0.9rem, 2.5vw, 1.15rem);
          color: rgba(255, 255, 255, 0.6);
          margin-top: 0.4rem;
          letter-spacing: 0.12em;
        }

        @keyframes nameReveal {
          from {
            opacity: 0;
            transform: scale(0.85);
            filter: blur(6px);
          }
          to {
            opacity: 1;
            transform: scale(1);
            filter: blur(0);
          }
        }

        .tagline {
          margin-top: 3rem;
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.2);
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        @media (max-width: 560px) {
          .card {
            padding: 1.8rem 1.5rem;
          }
        }
      `}</style>
    </main>
  );
}