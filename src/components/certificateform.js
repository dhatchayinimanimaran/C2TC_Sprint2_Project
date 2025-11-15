import React, { useState } from "react";

const CertificateForm = ({ existingData, onFormSubmit, onCancel }) => {
  const [formData, setFormData] = useState(
    existingData || {
      certificateName: "",
      description: "",
      issuingAuthority: "",
      issueDate: "",
      expiryDate: "",
      certificateUrl: "",
      studentName: "",
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle submit (POST for new, PUT for update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = existingData ? "PUT" : "POST";
    const url = existingData
      ? `http://localhost:8080/api/certifications/${existingData.id}`
      : "http://localhost:8080/api/certifications";

    try {
      await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      alert(existingData ? "Certification updated!" : "Certification added!");
      onFormSubmit();
    } catch (error) {
      console.error("Error saving certification:", error);
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>{existingData ? "Edit Certification" : "Add Certification"}</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="certificateName"
          placeholder="Certificate Name"
          value={formData.certificateName}
          onChange={handleChange}
          required
        />{" "}
        <br />
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        />{" "}
        <br />
        <input
          type="text"
          name="issuingAuthority"
          placeholder="Issuing Authority"
          value={formData.issuingAuthority}
          onChange={handleChange}
        />{" "}
        <br />
        <label>Issue Date: </label>
        <input
          type="date"
          name="issueDate"
          value={formData.issueDate}
          onChange={handleChange}
        />{" "}
        <br />
        <label>Expiry Date: </label>
        <input
          type="date"
          name="expiryDate"
          value={formData.expiryDate}
          onChange={handleChange}
        />{" "}
        <br />
        <input
          type="text"
          name="certificateUrl"
          placeholder="Certificate URL"
          value={formData.certificateUrl}
          onChange={handleChange}
        />{" "}
        <br />
        <input
          type="text"
          name="studentName"
          placeholder="Student Name"
          value={formData.studentName}
          onChange={handleChange}
        />{" "}
        <br />
        <button type="submit">💾 {existingData ? "Update" : "Add"}</button>{" "}
        <button type="button" onClick={onCancel}>
          ❌ Cancel
        </button>
      </form>
    </div>
  );
};

export default CertificateForm;
