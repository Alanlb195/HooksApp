import { useCounter } from "@/hooks/useCounter";
import { useMemo } from "react";

const heavyStuff = (iterationNumber: number = 100): string => {
    console.time('Heavy_stuff_started');

    for (let index = 0; index < iterationNumber; index++) {
        console.log('ahi vamos...');
    }

    console.timeEnd('Heavy_stuff_started');

    return `${iterationNumber} iteraciones realizadas`
}

export const MemoCounter = () => {

    const { counter, increment } = useCounter(40_000);
    const { counter: counter2, increment: increment2 } = useCounter(10);

    const myHeavyValue = useMemo(() => heavyStuff(counter), [counter]); // with useMemo all the component is optimized in memory and dont call re-render
    // const myHeavyValue = heavyStuff(counter); // without use memo to store the value, all the component is re-rendered

    return (
        <div className='bg-gradient flex flex-col gap-4'>
            <h1 className="text-2xl font-bold">Memo - useMemo - {myHeavyValue}</h1>
            <hr />

            <h4>Counter: {counter}</h4>
            <h4>Counter 2: {counter2}</h4>

            <button
                className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"
                onClick={increment}
            >
                +1
            </button>

            <button
                className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"
                onClick={increment2}
            >
                +1 - counter 2
            </button>
        </div>
    )
}
