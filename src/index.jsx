import React from "react"; 
import ReactDOM from "react-dom/client"; 
import { RouterProvider } from "react-router";
import { Provider } from "react-redux";
import Store from "./store/store";

import { StrictMode } from "react";
import router from "./router";


const container = document.getElementById('root')

if (container) {
   const root = ReactDOM.createRoot(container)

   const storeInstance = new Store()
      if (storeInstance.store !== undefined) {
        if (storeInstance.store !== undefined) {

          if (window === window.parent) {
            root.render(
              <StrictMode>
                <Provider store={storeInstance.store}>
                      <RouterProvider
                        router={router}
                      />
                </Provider>
              </StrictMode>
            )
          }
        }
      }
   }