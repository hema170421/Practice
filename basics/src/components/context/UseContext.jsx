import React, { createContext } from "react";

const UserContext = createContext("data")

const   UserProvider=UserContext.Provider    
const   UserConsumer=UserContext.Consumer       

export {UserConsumer, UserProvider}