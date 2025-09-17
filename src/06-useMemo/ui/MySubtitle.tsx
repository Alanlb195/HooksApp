import React from "react";

interface Props {
    subtitle: string;
    // callApi: (myValue: string) => void;
    callApi: () => void;
}

export const MySubtitle = React.memo(({ subtitle, callApi }: Props) => {
    console.log('My Subtitle re-render');

    return (
        <>
            <h6 className="text-2xl font-bold">{subtitle}</h6>
            <button
                className="bg-indigo-500 px-2 py-1 rounded-md cursor-pointer"
                // onClick={() => callApi(subtitle)}
                onClick={callApi}
            >
                Llamar a funcion
            </button>
        </>
    )
});