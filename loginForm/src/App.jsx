import React from "react";
import { FormProvider } from "./loginContext";
import LoginForm from "./loginForm";


function App() {
  return (
    <FormProvider>
      <LoginForm />
    </FormProvider>
  );
}

export default App;
