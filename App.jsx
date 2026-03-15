import React from "react";
import { FormProvider } from "./Context/FormContext";
import Form from "./Context/Form";
import Display from "./Context/Display";
import "./App.css";

function App() {
  return (
    <FormProvider>

      <div className="app">

        <Form />

        <Display />

      </div>

    </FormProvider>
  );
}

export default App;
