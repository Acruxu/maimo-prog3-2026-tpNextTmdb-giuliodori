'use client'

import {useState, useContext, createContext} from 'react'
import axios from 'axios';

const AppContext = createContext();

export const AppContextProvider = ({children}) => {


const favoritesQty = () => favorites.length

const handleAddFavorite = (data) => {
    setFavorites([...favorites, data])
}

return (
    <AppContext.Provider value={{favoritesQty, handleAddFavorite}}>
    {children}
    </AppContext.Provider>
)
}

export const useAppContext = () => {
    const context = useContext(AppContext)

    if(!context){
        throw new Error('useAppContext solo puede ser usado dentro del provider')
    }
    
    return context
}

export default AppContext