/*
   Copyright 2018 Łukasz 'Severiaan' Grela GrelaDesign

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
import type { ReactElement } from "react";

import Stars from "./Stars";
import type { TAnsweredQuestion } from "./types";

import "./css/GameOver.css";

export type TGameOverProps = {
  data: TAnsweredQuestion[];
};

const GameOver = ({ data }: TGameOverProps) => {
  const incorrect = data.filter((item) => {
    return !item.userAnswer.isCorrect;
  });
  let incorrectList: ReactElement[] | null = null;
  if (incorrect && incorrect.length > 0) {
    // generate list
    incorrectList = incorrect.map((item) => {
      return (
        <li key={`${item.question}-${item.userAnswer.answer ?? ""}`}>
          <span className="go-question">{item.question}</span>
          <span className="go-your-answer-label">
            Your answer:{" "}
            <span className="go-your-answer-value">
              {item.userAnswer.answer}
            </span>
            ,{" "}
          </span>
          <span className="go-correct-answer-label">
            correct:{" "}
            <span className="go-correct-answer-value">{item.correct}</span>
          </span>
        </li>
      );
    });
  }

  return (
    <div className="game-over">
      {incorrectList ? (
        [
          <div key={"go-list-title"} className="go-list-title">
            {"Incorrect answers:"}
          </div>,
          <ul key={"go-incorrect-list"} className="go-incorrect-list">
            {incorrectList}
          </ul>,
        ]
      ) : (
        <div className="congratulation">
          <Stars />
          <p>Well done, you&apos;ve answered correctly on all questions.</p>
        </div>
      )}
    </div>
  );
};

export default GameOver;
