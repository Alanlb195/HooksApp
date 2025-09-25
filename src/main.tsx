import {
  StrictMode,
  // Suspense
} from 'react'
import { createRoot } from 'react-dom/client'

import { Toaster } from 'sonner';

import './index.css'
import { ProfessionalApp } from './ProfessionalApp';
// import { InstagromApp } from './07-useOptimistic/InstagromApp'
// import { HooksApp } from './HooksApp.tsx';
// import { TrafficLight } from './01-useState/TrafficLight';
// import { TrafficLightWithEffect } from './02-useEffect/TrafficLightWithEffect';
// import { PokemonPage } from './03-examples/PokemonPage';
// import { FocusScreen } from './04-useRef/FocusScreen';
// import { TasksApp } from './04-useReducer/TaskApp';
// import { TasksAppWithReducer } from './04-useReducer/TaskAppWithReducer';
// import { ScrambleWords } from './04-useReducer/ScrambleWords'
// import { MemoHook } from './06-useMemo/MemoHook'
// import { MemoCounter } from './06-useMemo/MemoCounter';
// import { ClientInformation } from './08-use-suspense/ClientInformation';
// import { getUserAction } from './08-use-suspense/api/get-user.actions';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Toaster />
    {/* <HooksApp /> */}
    {/* <TrafficLight /> */}
    {/* <TrafficLightWithEffect /> */}
    {/* <PokemonPage /> */}
    {/* <FocusScreen /> */}
    {/* <TasksApp /> */}
    {/* <TasksAppWithReducer /> */}
    {/* <ScrambleWords /> */}
    {/* <MemoHook /> */}
    {/* <MemoCounter /> */}
    {/* <InstagromApp /> */}
    {/* <Suspense fallback={(
      <div className='bg-gradient flex flex-col'>
        <h1 className='text-2xl'>Cargando</h1>
      </div>
    )}>
      <ClientInformation getUser={getUserAction(1004)} />
    </Suspense> */}
    <ProfessionalApp />
  </StrictMode>,
)
