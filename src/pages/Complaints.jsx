import { useEffect, useState } from "react";
import axios from "axios";

function Complaints() {

  const [complaint, setComplaint] = useState({
    title: "",
    category: "",
    location: "",
    description: "",
    image: null,
  });

  const [complaintsList, setComplaintsList] =
    useState([]);

  const [ticketId, setTicketId] =
    useState("");

  const [searchedComplaint,
    setSearchedComplaint] =
    useState(null);

  const token =
    localStorage.getItem("token");



  // FETCH USER COMPLAINTS

  const fetchComplaints = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/api/complaints",

        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      setComplaintsList(response.data);

    } catch (error) {

      console.log(error);

    }

  };



  useEffect(() => {

    fetchComplaints();

    const interval = setInterval(() => {

      fetchComplaints();

    }, 3000);

    return () => clearInterval(interval);

  }, []);




  // HANDLE INPUT

  const handleChange = (e) => {

    if (e.target.name === "image") {

      setComplaint({
        ...complaint,
        image: e.target.files[0],
      });

    } else {

      setComplaint({
        ...complaint,
        [e.target.name]:
          e.target.value,
      });

    }

  };




  // SUBMIT COMPLAINT

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const formData =
        new FormData();

      formData.append(
        "title",
        complaint.title
      );

      formData.append(
        "category",
        complaint.category
      );

      formData.append(
        "location",
        complaint.location
      );

      formData.append(
        "description",
        complaint.description
      );

      formData.append(
        "image",
        complaint.image
      );



      await axios.post(

        "http://localhost:5000/api/complaints",

        formData,

        {
          headers: {

            Authorization:
              `Bearer ${token}`,

            "Content-Type":
              "multipart/form-data",

          },
        }

      );

      fetchComplaints();

      setComplaint({
        title: "",
        category: "",
        location: "",
        description: "",
        image: null,
      });

    } catch (error) {

      console.log(error);

    }

  };




  // SEARCH COMPLAINT

  const searchComplaint = async () => {

    try {

      const response = await axios.get(

        `http://localhost:5000/api/complaints/ticket/${ticketId}`,

        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }

      );

      setSearchedComplaint(
        response.data
      );

    } catch (error) {

      console.log(error);

      alert("Complaint Not Found");

    }

  };




  return (

    <div>

      <h1
        style={{
          color: "#ffd700",
          marginBottom: "30px",
        }}
      >
        Complaints Portal
      </h1>



      {/* SEARCH SECTION */}

      <div
        style={{
          marginBottom: "40px",
          maxWidth: "700px",
          display: "grid",
          gap: "15px",
        }}
      >

        <h2 style={{ color: "white" }}>
          Search Complaint
        </h2>

        <input
          type="text"
          placeholder="Enter Ticket ID"
          value={ticketId}
          onChange={(e) =>
            setTicketId(e.target.value)
          }
          style={inputStyle}
        />

        <button
          onClick={searchComplaint}
          style={buttonStyle}
        >
          Search Complaint
        </button>

      </div>



      {/* SEARCH RESULT */}

      {searchedComplaint && (

        <div style={cardStyle}>

          <h2>
            {searchedComplaint.title}
          </h2>

          <p>
            <strong>Ticket ID:</strong>
            {" "}
            {searchedComplaint.ticketId}
          </p>

          <p>
            <strong>Category:</strong>
            {" "}
            {searchedComplaint.category}
          </p>

          <p>
            <strong>Location:</strong>
            {" "}
            {searchedComplaint.location}
          </p>

          <p>
            <strong>Description:</strong>
            {" "}
            {searchedComplaint.description}
          </p>

          {
            searchedComplaint.image && (

              <img
                src={
                  `http://localhost:5000/uploads/${searchedComplaint.image}`
                }
                alt="Complaint"
                style={{
                  width: "250px",
                  borderRadius: "14px",
                  marginTop: "15px",
                }}
              />

            )
          }

          <p
            style={{
              color: "#ffd700",
              fontWeight: "bold",
              marginTop: "15px",
            }}
          >
            Status:
            {" "}
            {searchedComplaint.status}
          </p>

        </div>

      )}




      {/* FORM */}

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gap: "20px",
          marginBottom: "40px",
          maxWidth: "700px",
          marginTop: "40px",
        }}
      >

        <input
          type="text"
          name="title"
          placeholder="Complaint Title"
          value={complaint.title}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={complaint.category}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={complaint.location}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <textarea
          name="description"
          placeholder="Describe the issue..."
          value={complaint.description}
          onChange={handleChange}
          required
          rows="5"
          style={textareaStyle}
        />

        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
          style={inputStyle}
        />

        <button
          type="submit"
          style={buttonStyle}
        >
          Submit Complaint
        </button>

      </form>




      {/* COMPLAINT LIST */}

      <div
        style={{
          display: "grid",
          gap: "20px",
        }}
      >

        {complaintsList.map((item) => (

          <div
            key={item._id}
            style={cardStyle}
          >

            <h2>{item.title}</h2>

            <p>
              <strong>Ticket ID:</strong>
              {" "}
              {item.ticketId}
            </p>

            <p>
              <strong>Category:</strong>
              {" "}
              {item.category}
            </p>

            <p>
              <strong>Location:</strong>
              {" "}
              {item.location}
            </p>

            <p>
              <strong>Description:</strong>
              {" "}
              {item.description}
            </p>

            {
              item.image && (

                <img
                  src={
                    `http://localhost:5000/uploads/${item.image}`
                  }
                  alt="Complaint"
                  style={{
                    width: "250px",
                    borderRadius: "14px",
                    marginTop: "15px",
                  }}
                />

              )
            }

            <p
              style={{
                color: "#ffd700",
                fontWeight: "bold",
                marginTop: "15px",
              }}
            >
              Status: {item.status}
            </p>

          </div>

        ))}

      </div>

    </div>

  );

}



const inputStyle = {
  padding: "16px",
  borderRadius: "12px",
  border:
    "1px solid rgba(255,255,255,0.08)",
  background: "#111",
  color: "white",
};

const textareaStyle = {
  padding: "16px",
  borderRadius: "12px",
  border:
    "1px solid rgba(255,255,255,0.08)",
  background: "#111",
  color: "white",
};

const buttonStyle = {
  padding: "16px",
  borderRadius: "14px",
  border: "none",
  background: "#ffd700",
  color: "black",
  fontWeight: "bold",
  cursor: "pointer",
};

const cardStyle = {
  background:
    "rgba(255,255,255,0.05)",
  padding: "24px",
  borderRadius: "20px",
  border:
    "1px solid rgba(255,255,255,0.08)",
};

export default Complaints;