import React, { useEffect, useState } from "react";
import CertificateForm from "src/components/certificateform.js";

const CertificateList = () => {
  const [certificates, setCertificates] = useState([]);
  const [selectedCert, setSelectedCert] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Fetch all certifications
  const fetchCertificates = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/certifications");
      const data = await response.json();
      setCertificates(data);
    } catch (error) {
      console.error("Error fetching certifications:", error);
    }
  };

  useEffect(() => {
    fetchCertificates();
  }, []);

  // Delete certification
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this certification?")) return;
    try {
      await fetch(`http://localhost:8080/api/certifications/${id}`, {
        method: "DELETE",
      });
      fetchCertificates();
    } catch (error) {
      console.error("Error deleting certification:", error);
    }
  };

  // Edit certification
  const handleEdit = (cert) => {
    setSelectedCert(cert);
    setShowForm(true);
  };

  // Add new certification
  const handleAdd = () => {
    setSelectedCert(null);
    setShowForm(true);
  };

  // After form submit, refresh list
  const handleFormSubmit = () => {
    setShowForm(false);
    fetchCertificates();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Certification List</h2>
      <button onClick={handleAdd} style={{ marginBottom: "10px" }}>
        ➕ Add Certification
      </button>

      {showForm && (
        <CertificateForm
          existingData={selectedCert}
          onFormSubmit={handleFormSubmit}
          onCancel={() => setShowForm(false)}
        />
      )}

      <table border="1" cellPadding="8" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Certificate Name</th>
            <th>Description</th>
            <th>Issuing Authority</th>
            <th>Issue Date</th>
            <th>Expiry Date</th>
            <th>Certificate URL</th>
            <th>Student Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {certificates.length === 0 ? (
            <tr>
              <td colSpan="9" style={{ textAlign: "center" }}>
                No certifications found.
              </td>
            </tr>
          ) : (
            certificates.map((cert) => (
              <tr key={cert.id}>
                <td>{cert.id}</td>
                <td>{cert.certificateName}</td>
                <td>{cert.description}</td>
                <td>{cert.issuingAuthority}</td>
                <td>{cert.issueDate}</td>
                <td>{cert.expiryDate}</td>
                <td>
                  <a href={cert.certificateUrl} target="_blank" rel="noreferrer">
                    View
                  </a>
                </td>
                <td>{cert.studentName}</td>
                <td>
                  <button onClick={() => handleEdit(cert)}>✏️ Edit</button>{" "}
                  <button onClick={() => handleDelete(cert.id)}>🗑️ Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CertificateList;
