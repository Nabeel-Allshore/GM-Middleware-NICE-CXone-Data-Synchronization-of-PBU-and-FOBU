import { useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { loginSuccess, logout } from "../redux/loginSlice.js";
import { SSOAuthService } from "./ssoAuthService.js";

const useSSOAuth = () => {
  const handleLogin = useCallback(async () => {
    try {
        const urlParams = new URLSearchParams(window.location.search);
        const accessToken = urlParams.get("accessToken");
        const username = urlParams.get("username");
        const storedUser = localStorage.getItem("userInfo");
        if (!storedUser && !accessToken && !username) {
            const res = await SSOAuthService.ssoLogin();
            const data = await res.data;
            window.location.href = data.url; // redirect to Microsoft login
        }
    } catch (err) {
      console.error("Login error", err);
    }
  }, []);


  return {handleLogin };
};

export default useSSOAuth;
