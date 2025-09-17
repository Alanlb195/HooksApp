import { useCallback, useState } from 'react';
import { MyTitle } from './ui/MyTitle';
import { MySubtitle } from './ui/MySubtitle';

// const handleApiCall = (myValue: string) => {
//     console.log('Api Call - ' + myValue);
// };
const handleApiCall = () => {
    console.log('Api Call - ');
};

export const MemoHook = () => {

    const [title, setTitle] = useState('Hello')
    const [subtitle, setSubtitle] = useState('Mundo')

    // const handleApiCall = useCallback(() => {
    //     console.log('Api Call - ', subtitle);
    // }, [subtitle]);

    return (

        <div className='bg-gradient flex flex-col gap-4'>
            <h1 className='text-2xl font-thin text-white'>MemoApp</h1>

            <MyTitle title={title} />
            <MySubtitle
                subtitle={subtitle}
                // callApi={handleApiCall}
                callApi={handleApiCall}
            />

            <button
                className='bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer'
                onClick={() => setTitle('Hello :)' + new Date().getTime())}
            >
                Cambiar titulo
            </button>

            <button
                className='bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer'
                onClick={() => setSubtitle('World')}
            >
                Cambiar subtitulo
            </button>

        </div>
    )
}
