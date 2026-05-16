import { useEffect, useState } from "react";
import axios from "axios";

function Admin() {

  const [complaints, setComplaints] =
    useState([]);
    const totalComplaints =
  complaints.length;

const pendingComplaints =
  complaints.filter(
    (item) =>
      item.status === "Pending"
  ).length;

const resolvedComplaints =
  complaints.filter(
    (item) =>
      item.status === "Resolved"
  ).length;

const rejectedComplaints =
  complaints.filter(
    (item) =>
      item.status === "Rejected"
  ).length;

  const token =
    localStorage.getItem("token");



  // FETCH ALL COMPLAINTS

  const fetchComplaints = async () => {

    try {

      const response = await axios.get(

        "http://localhost:5000/api/admin/complaints",

        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }

      );

      setComplaints(response.data);

    } catch (error) {

      console.log(error);

    }

  };



  useEffect(() => {

    fetchComplaints();

  }, []);




  // UPDATE STATUS

  const updateStatus = async (
    id,
    status
  ) => {

    try {

      await axios.put(

        `http://localhost:5000/api/complaints/${id}`,

        { status },

        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }

      );

      fetchComplaints();

    } catch (error) {

      console.log(error);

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
  Admin Dashboard
</h1>



{/* ANALYTICS */}

<div
  style={{
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(220px,1fr))",

    gap: "20px",

    marginBottom: "40px",
  }}
>

  <div style={analyticsCard}>
    <h2>Total</h2>
    <h1>{totalComplaints}</h1>
  </div>

  <div style={analyticsCard}>
    <h2>Pending</h2>
    <h1>{pendingComplaints}</h1>
  </div>

  <div style={analyticsCard}>
    <h2>Resolved</h2>
    <h1>{resolvedComplaints}</h1>
  </div>

  <div style={analyticsCard}>
    <h2>Rejected</h2>
    <h1>{rejectedComplaints}</h1>
  </div>

</div>



      <div
        style={{
          display: "grid",
          gap: "20px",
        }}
      >

        {complaints.map((item) => (

          <div
            key={item._id}
            style={cardStyle}
          >

            <h2>{item.title}</h2>

            <p>
              <strong>Citizen:</strong>
              {" "}
              {item.user?.name}
            </p>

            <p>
              <strong>Email:</strong>
              {" "}
              {item.user?.email}
            </p>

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



            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "15px",
                flexWrap: "wrap",
              }}
            >

              <button
                onClick={() =>
                  updateStatus(
                    item._id,
                    "Pending"
                  )
                }
                style={buttonStyle}
              >
                Pending
              </button>

              <button
                onClick={() =>
                  updateStatus(
                    item._id,
                    "In Progress"
                  )
                }
                style={buttonStyle}
              >
                In Progress
              </button>

              <button
                onClick={() =>
                  updateStatus(
                    item._id,
                    "Resolved"
                  )
                }
                style={buttonStyle}
              >
                Resolved
              </button>

              <button
                onClick={() =>
                  updateStatus(
                    item._id,
                    "Rejected"
                  )
                }
                style={buttonStyle}
              >
                Rejected
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}



const cardStyle = {

  background:
    "rgba(255,255,255,0.05)",

  padding: "24px",

  borderRadius: "20px",

  border:
    "1px solid rgba(255,255,255,0.08)",

};



const buttonStyle = {

  padding: "10px 16px",

  border: "none",

  borderRadius: "10px",

  background: "#ffd700",

  color: "black",

  fontWeight: "bold",

  cursor: "pointer",

};

const analyticsCard = {

  background:
    "rgba(255,255,255,0.05)",

  padding: "24px",

  borderRadius: "20px",

  border:
    "1px solid rgba(255,255,255,0.08)",

  textAlign: "center",

  color: "white",

};

export default Admin;