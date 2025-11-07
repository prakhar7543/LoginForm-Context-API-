import React, { createContext, useState } from "react";

export let FormContext = createContext();

export function FormProvider({ children }) {
  let [name, setName] = useState("");
  let [password, setPassword] = useState("");

  return <FormContext.Provider value={{name, setName, password, setPassword}}>{children}</FormContext.Provider>;
}
