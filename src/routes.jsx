import { Home } from "./pages/Home";
import { AddContact } from "./pages/AddContact";
import { Layout } from "./pages/Layout";
import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";

export const router = createBrowserRouter(
    createRoutesFromElements(
        <Route path="/" element={<Layout />} errorElement={<h1>Not found!</h1>}>
            
            <Route path="/" element={<Home />} />
            
            <Route path="/add-contact" element={<AddContact />} />

            <Route path="/edit-contact/:id" element={<AddContact />} />

        </Route>
    )
);