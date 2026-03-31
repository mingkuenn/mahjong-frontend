import Deck from "@/components/quiz/deck";
import QuizSection, { QuizProp } from "@/components/quiz/section";
import { Tile } from "@/components/quiz/tile";

const question = "Pick the next card to throw";
const deck = [1, 1, 1, 5, 5, 5, 9, 10, 11, 12, 21];

export default function PostPage() {
  return (
    <QuizSection
      question={question}
      dora={1}
      deck={deck}
      answer={9}
    ></QuizSection>
  );
}
