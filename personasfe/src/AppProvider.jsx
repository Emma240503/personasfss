import { createContext, useState } from 'react';

const AppContext = createContext();

function AppProvider(props){
    const [personasState, setPersonasState] = useState({
        personas: [],
        persona:{cedula:'',nombre:'',sexo:''},
    });

    const [productosState, setProductosState] = useState({
        productos: [],
        producto:{codigo:'',descripcion:'',precio:0},
    });
    return (
    <AppContext.Provider value={{
            personasState: personasState,
            setPersonasState: setPersonasState,
            productosState: productosState,
            setProductosState: setProductosState,
        }}>
        {props.children}
    </AppContext.Provider>
    );
}

export { AppContext, AppProvider };