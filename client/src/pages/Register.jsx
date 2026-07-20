import { useState } from "react";
import axios from "axios";
import registerimg from "../assets/imgs/registerimg.png";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      return setMessage("Please fill all fields.");
    }

    if (formData.password !== formData.confirmPassword) {
      return setMessage("Passwords do not match.");
    }

    try {
      setLoading(true);
      setMessage("");

      const res = await axios.post(
        "http://localhost:5000/api/users/register",
        {
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }
      );

      setMessage(res.data.message);

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    } catch (err) {
      setMessage(err.response?.data?.message || "Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="container-fluid d-flex align-items-center justify-content-center"
      style={{
        minHeight: "100vh",
        background: "#f1f3f6",
      }}
    >
      <div
        className="row bg-white shadow-lg rounded-4 overflow-hidden"
        style={{ maxWidth: "1000px", width: "100%" }}
      >
        {/* Left Side */}
        <div className="col-md-5 bg-primary text-white p-5 d-flex flex-column justify-content-between">
          <div>
            <h2 className="fw-bold">
              Looks like you're new here!
            </h2>

            <p className="mt-3">
              Sign up with your email to get started.
            </p>
          </div>

          <div className="text-center">
            <img
              src={registerimg}
              alt=""
              className="img-fluid"
              style={{ maxWidth: "250px" }}
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="col-md-7 p-5">

          <h2 className="fw-bold mb-4">
            Create Account
          </h2>

          {message && (
            <div className="alert alert-info">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <input
                type="email"
                className="form-control"
                placeholder="Email Address"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div className="mb-4">
              <input
                type="password"
                className="form-control"
                placeholder="Confirm Password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>

            <button
              className="btn w-100 text-white"
              style={{
                background: "#fb641b",
                height: "48px",
              }}
              disabled={loading}
            >
              {loading ? "Registering..." : "Create Account"}
            </button>

          </form>

          <p className="text-center mt-4">
            Already have an account?
            <a
              href="/login"
              className="text-decoration-none ms-2"
            >
              Login
            </a>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Register;