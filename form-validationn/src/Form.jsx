import { useState } from "react";

function Form() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    dob: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const validate = () => {
    let temp = {};

    if (!formData.firstName) temp.firstName = "First name is required";
    if (!formData.lastName) temp.lastName = "Last name is required";
    if (!formData.email) temp.email = "Email is required";
    if (!formData.phone) temp.phone = "Phone is required";
    if (!formData.country) temp.country = "Select a country";
    if (!formData.dob) temp.dob = "Date of birth required";
    if (!formData.password || formData.password.length < 8)
      temp.password = "Password must be at least 8 characters";
    if (formData.password !== formData.confirmPassword)
      temp.confirmPassword = "Passwords do not match";
    if (!formData.terms) temp.terms = "Accept terms to proceed";

    setErrors(temp);

    return Object.keys(temp).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Form submitted successfully!");
      console.log(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Account</h2>

      <input
        type="text"
        name="firstName"
        placeholder="First Name"
        value={formData.firstName}
        onChange={handleChange}
      />
      <p>{errors.firstName}</p>

      <input
        type="text"
        name="lastName"
        placeholder="Last Name"
        value={formData.lastName}
        onChange={handleChange}
      />
      <p>{errors.lastName}</p>

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />
      <p>{errors.email}</p>

      <input
        type="text"
        name="phone"
        placeholder="Phone"
        value={formData.phone}
        onChange={handleChange}
      />
      <p>{errors.phone}</p>

      <select
        name="country"
        value={formData.country}
        onChange={handleChange}
      >
        <option value="">Select Country</option>
        <option value="India">India</option>
        <option value="USA">USA</option>
      </select>
      <p>{errors.country}</p>

      <input
        type="date"
        name="dob"
        value={formData.dob}
        onChange={handleChange}
      />
      <p>{errors.dob}</p>

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
      />
      <p>{errors.password}</p>

      <input
        type="password"
        name="confirmPassword"
        placeholder="Confirm Password"
        value={formData.confirmPassword}
        onChange={handleChange}
      />
      <p>{errors.confirmPassword}</p>

      <label>
        <input
          type="checkbox"
          name="terms"
          checked={formData.terms}
          onChange={handleChange}
        />{" "}
        I agree to Terms & Conditions
      </label>
      <p>{errors.terms}</p>

      <button type="submit">Register</button>
    </form>
  );
}

export default Form;
