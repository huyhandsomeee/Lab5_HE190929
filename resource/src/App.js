import { BrowserRouter, Route, Routes } from "react-router-dom";
import EditEmployee from "./components/EditEmployee";
import EmployeeDetail from "./components/EmployeeDetail";
import Header from "./components/Header";
import Home from "./components/Home";
import AppProvider from "./provider/AppProvider";

function App() {
    return (
        <BrowserRouter>
            <AppProvider>
                <Header />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/employees/:id" element={<EmployeeDetail />} />
                    <Route path="/employees/:id/edit" element={<EditEmployee />} />
                </Routes>
            </AppProvider>
        </BrowserRouter>
        
    )
}

export default App;