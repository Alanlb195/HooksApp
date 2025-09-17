import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'
// import { HooksApp } from './HooksApp.tsx';
// import { TrafficLight } from './01-useState/TrafficLight';
// import { TrafficLightWithEffect } from './02-useEffect/TrafficLightWithEffect';
// import { PokemonPage } from './03-examples/PokemonPage';
// import { FocusScreen } from './04-useRef/FocusScreen';
// import { TasksApp } from './04-useReducer/TaskApp';
// import { TasksAppWithReducer } from './04-useReducer/TaskAppWithReducer';
// import { ScrambleWords } from './04-useReducer/ScrambleWords'
import { MemoHook } from './06-useMemo/MemoHook'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <HooksApp /> */}
    {/* <TrafficLight /> */}
    {/* <TrafficLightWithEffect /> */}
    {/* <PokemonPage /> */}
    {/* <FocusScreen /> */}
    {/* <TasksApp /> */}
    {/* <TasksAppWithReducer /> */}
    {/* <ScrambleWords /> */}
    <MemoHook />
  </StrictMode>,
)
