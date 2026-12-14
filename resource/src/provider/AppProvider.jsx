import { createContext, useContext, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { apiClient } from "../lib/axios";

const AppContext = createContext();

const AppProvider = ({ children }) => {
    const [departments, setDepartments] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [projects, setProjects] = useState([]);
    const [workons, setWorkons] = useState([]);
    const [connectionError, setConnectionError] = useState("");
    const [searchParams, setSearchParams] = useSearchParams();

    const activeDepartments = searchParams.getAll("dep");
    const queryText = searchParams.get("search") || "";

    const setQueryParam = (key, value) => {
        setSearchParams((prev) => {
            if (value) {
                prev.set(key, value);
            } else {
                prev.delete(key);
            }
            return prev;
        });
    };

    const toggleDepartmentFilter = (deptId) => {
        setSearchParams((prev) => {
            const idText = String(deptId);
            const currentList = prev.getAll("dep");
            const updatedList = currentList.includes(idText)
                ? currentList.filter((item) => item !== idText)
                : [...currentList, idText];
            prev.delete("dep");
            updatedList.forEach((item) => prev.append("dep", item));
            return prev;
        });
    };

    useEffect(() => {
        const loadInitialData = async () => {
            try {
                setConnectionError("");
                const [deptRes, empRes, projRes, workRes] = await Promise.all([
                    apiClient.get("/departments"),
                    apiClient.get("/employees"),
                    apiClient.get("/projects"),
                    apiClient.get("/workons"),
                ]);
                setDepartments(deptRes.data);
                setEmployees(empRes.data);
                setProjects(projRes.data);
                setWorkons(workRes.data);
            } catch (err) {
                console.log(err);
                if (!err.response || err.code === "ERR_NETWORK") {
                    setConnectionError("Connection error: Unable to reach server (http://localhost:9999).");
                } else {
                    setConnectionError(`Server error: ${err.response.status}`);
                }
            }
        };
        loadInitialData();
    }, []);

    return (
        <AppContext.Provider
            value={{
                departments,
                setDepartments,
                employees,
                setEmployees,
                projects,
                setProjects,
                workons,
                setWorkons,
                connectionError,
                searchParams,
                setSearchParams,
                activeDepartments,
                queryText,
                toggleDepartmentFilter,
                setQueryParam,
            }}
        >
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    return useContext(AppContext);
};

export default AppProvider;
