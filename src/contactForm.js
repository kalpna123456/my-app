import { useState } from "react";

export function useContactForm() {

  const [formData, setFormData] = useState({
    name: "",
    fullName: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    alert("Form Submitted Successfully ✅");

    setFormData({
      name: "",
      fullName: "",
      message: ""
    });
  };

  return { formData, handleChange, handleSubmit };
}
