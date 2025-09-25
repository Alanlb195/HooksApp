export interface User {
    id: number;
    name: string;
    location: string;
    role: string;
}

export const getUserAction = async (id: number): Promise<User> => {

    console.log('funcion llamada');

    await new Promise((res) => setTimeout(res, 2000));

    console.log('funcion resolvio');


    return {
        id: id,
        name: 'Alan Lopez',
        location: 'Cancun, Quintana Roo',
        role: 'Fullstack Developer'
    }
}