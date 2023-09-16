import { Routes, Route } from "react-router-dom";
import Home from "../pages/home/Home";
import Letter from "../pages/letter/Letter";
import Yes from "../pages/yes/Yes";


const AllRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/letter" element={<Letter />}/>
            <Route path="/yes" element={<Yes />}/>
        </Routes>
    )
}

export default AllRoutes;