import React from "react";
import UserDataPage from "./Pages/UserDataPage";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import UserCard from "./component/UserCard";
import UserDetailPage from "./Pages/UserDetailPage";
import WrongUrl from "./UI/WrongUrl";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<UserDataPage />} />
          <Route path="/user/:id" element={<UserDetailPage />} />
          <Route path="*" element={<WrongUrl />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
