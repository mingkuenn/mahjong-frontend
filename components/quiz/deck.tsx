import { Button } from "../ui/button";
import { Tile } from "./tile";

export default function Deck({
  sortedIndecies,
  selectedIndex,
  onSelect,
}: {
  sortedIndecies: number[];
  selectedIndex: number;
  onSelect: CallableFunction;
}) {
  return (
    <div className=" overflow-scroll top-5 flex flex-row gap-0.5 w-full justify-center items-center h-40">
      {sortedIndecies.map((index: number, i) => {
        return (
          <Button
            key={i}
            className="
              border-t-8
              aspect-80/129
              shrink
              max-w-20
              w-full
              h-full
              p-0  
              fit
              duration-150 
              hover:-translate-y-1.5
              items-end
              flex flex-col
              data-[selectedIndex == index]: border-yellow-100 border-[1]
              "
            onClick={() => onSelect(index)}
          >
            <Tile index={index}></Tile>
          </Button>
        );
      })}
    </div>
  );
}
