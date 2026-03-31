"use client";

import { useState } from "react";
import Deck from "./deck";
import { Tile } from "./tile";

export interface QuizProp {
  question: String;
  dora: number;
  deck: number[];
  answer: number;
}

export default function QuizSection({
  question,
  dora,
  deck,
  answer,
}: QuizProp) {
  // Save the Idx
  const [selectedIdx, setSelectedIdx] = useState<number>();

  return (
    <div className="bg-green-50 flex flex-col gap-0.5 m-2">
      <h1 className="">{question}</h1>
      <div className="flex flex-row justify-between gap-0.5 min-h-20">
        {/* Top content */}
        <div className="flex flex-row gap-1">
          <h1>dora: </h1>
          <div className="aspect-80/129">
            <Tile index={dora}></Tile>
          </div>
        </div>
        <div>
          <h1>Selected: </h1>
          <div className="aspect-80/129">
            {selectedIdx ? <Tile index={selectedIdx}></Tile> : null}
          </div>
        </div>
        <div>
          <h1>east 10 round</h1>
        </div>
      </div>
      <Deck
        sortedIndecies={deck}
        selectedIndex={selectedIdx}
        onSelect={(idx: number) => {
          setSelectedIdx(idx);
        }}
      ></Deck>
    </div>
  );
}
