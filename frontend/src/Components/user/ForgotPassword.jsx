import React, { useState } from "react";
import api from "../../utils/api";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const { data } = await api.post(
        "/v1/users/password/forgot",
        { email },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      alert(data.message || "Reset link sent successfully.");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to send reset link."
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

          <h2 className="mb-4 text-center">
            Forgot Password
          </h2>

          <div className="form-group mb-3">
            <label>Email Address</label>

            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />
          </div>

          <button
            className="btn btn-success w-100"
            type="submit"
          >
            Send Reset Link
          </button>

        </form>

      </div>
    </div>
  );
};

export default ForgotPassword;