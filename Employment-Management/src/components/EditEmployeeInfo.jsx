import React, { useState } from "react";

export const EditEmployeeInfo = ({ employee, onSave, onCancel }) => {
  const [userName, setUserName] = useState(employee.username || "");
  const [password, setPassword] = useState(employee.password || "");
  const [firstName, setFirstName] = useState(employee.name?.firstname || "");
  const [lastName, setLastName] = useState(employee.name?.lastname || "");
  const [email, setEmail] = useState(employee.email || "");
  const [phone, setPhone] = useState(employee.phone || "");
  const [street, setStreet] = useState(employee.address?.street || "");
  const [number, setNumber] = useState(employee.address?.number || "");
  const [city, setCity] = useState(employee.address?.city || "");
  const [zipcode, setZipcode] = useState(employee.address?.zipcode || "");
  const [lat, setLat] = useState(employee.address?.geolocation?.lat || "");
  const [long, setLong] = useState(employee.address?.geolocation?.long || "");

  const inputStyle = {
    padding: "8px",
    width: "100%",
    boxSizing: "border-box",
    borderRadius: "4px",
    border: "1px solid #ccc",
    marginBottom: "10px",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "8px",
    fontWeight: "bold",
  };

  const handleUpdate = () => {
    const updatedEmployee = {
      ...employee,
      username: userName,
      password,
      name: {
        firstname: firstName,
        lastname: lastName,
      },
      email,
      phone,
      address: {
        street,
        number: number ? Number(number) : null,
        city,
        zipcode,
        geolocation: {
          lat,
          long,
        },
      },
    };
    onSave(updatedEmployee);
  };

  return (
    <div style={{ maxWidth: "480px", margin: "auto" }}>
      <h3>Edit Employee</h3>
      <div>
        <label style={labelStyle}>Username:</label>
        <input
          type="text"
          value={userName}
          onChange={e => setUserName(e.target.value)}
          style={inputStyle}
        />

        <label style={labelStyle}>Password:</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={inputStyle}
        />

        <label style={labelStyle}>First Name:</label>
        <input
          type="text"
          value={firstName}
          onChange={e => setFirstName(e.target.value)}
          style={inputStyle}
        />

        <label style={labelStyle}>Last Name:</label>
        <input
          type="text"
          value={lastName}
          onChange={e => setLastName(e.target.value)}
          style={inputStyle}
        />

        <label style={labelStyle}>Email:</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={inputStyle}
        />

        <label style={labelStyle}>Phone:</label>
        <input
          type="text"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          style={inputStyle}
        />

        <label style={labelStyle}>Street:</label>
        <input
          type="text"
          value={street}
          onChange={e => setStreet(e.target.value)}
          style={inputStyle}
        />

        <label style={labelStyle}>Number:</label>
        <input
          type="number"
          value={number}
          onChange={e => setNumber(e.target.value)}
          style={inputStyle}
        />

        <label style={labelStyle}>City:</label>
        <input
          type="text"
          value={city}
          onChange={e => setCity(e.target.value)}
          style={inputStyle}
        />

        <label style={labelStyle}>Zipcode:</label>
        <input
          type="text"
          value={zipcode}
          onChange={e => setZipcode(e.target.value)}
          style={inputStyle}
        />

        <label style={labelStyle}>Latitude:</label>
        <input
          type="text"
          value={lat}
          onChange={e => setLat(e.target.value)}
          style={inputStyle}
        />

        <label style={labelStyle}>Longitude:</label>
        <input
          type="text"
          value={long}
          onChange={e => setLong(e.target.value)}
          style={inputStyle}
        />

        <div style={{ marginTop: "20px" }}>
          <button
            onClick={handleUpdate}
            style={{
              backgroundColor: "#38a169",
              color: "white",
              padding: "10px 20px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              marginRight: "10px",
            }}
          >
            Save
          </button>
          <button
            onClick={onCancel}
            style={{
              backgroundColor: "#e53e3e",
              color: "white",
              padding: "10px 20px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
