import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../utils/api";

const ResetPassword = () => {

  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");

  const { token } = useParams();
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();

    try {

      const { data } = await api.put(
        `/v1/users/password/reset/${token}`,
        {
          password,
          passwordConfirm,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      alert("Password Reset Successfully");

      navigate("/users/login");

    } catch (error) {

      alert(
        error.response?.data?.message ||
          "Password Reset Failed"
      );
    }
  };

  return (
    <div className="row wrapper">

      <div className="col-10 col-lg-5">

        <form
          className="shadow-lg p-4"
          onSubmit={submitHandler}
        >

          <h2 className="text-center mb-4">
            Reset Password
          </h2>

          <div className="form-group mb-3">

            <label>New Password</label>

            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              required
            />

          </div>

          <div className="form-group mb-3">

            <label>Confirm Password</label>

            <input
              type="password"
              className="form-control"
              value={passwordConfirm}
              onChange={(e)=>setPasswordConfirm(e.target.value)}
              required
            />

          </div>

          <button
            className="btn btn-success w-100"
            type="submit"
          >
            Reset Password
          </button>

        </form>

      </div>

    </div>
  );
};

export default ResetPassword;