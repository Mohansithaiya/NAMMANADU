function Schemes() {

  const schemes = [

    {
      title: "Kalaignar Health Insurance",
      benefit: "Free medical treatment for eligible citizens.",
      eligibility: "Tamil Nadu Families",
    },

    {
      title: "Women Rights Scheme",
      benefit: "Monthly financial assistance for women.",
      eligibility: "Eligible Women Citizens",
    },

    {
      title: "Free Bus Travel",
      benefit: "Free public bus transportation for women.",
      eligibility: "Women Citizens",
    },

    {
      title: "Farmer Support Scheme",
      benefit: "Financial support and agricultural benefits.",
      eligibility: "Farmers",
    },

  ];

  return (

    <div>

      <h1
        style={{
          color: "#ffd700",
          marginBottom: "30px",
        }}
      >
        Government Schemes
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(300px,1fr))",
          gap: "24px",
        }}
      >

        {schemes.map((scheme, index) => (

          <div
            key={index}
            style={{
              background: "rgba(255,255,255,0.04)",
              border:
                "1px solid rgba(255,255,255,0.08)",
              borderRadius: "20px",
              padding: "24px",
            }}
          >

            <h2
              style={{
                color: "#ffd700",
                marginBottom: "14px",
              }}
            >
              {scheme.title}
            </h2>

            <p
              style={{
                marginBottom: "10px",
              }}
            >
              <strong>Benefits:</strong>
              {" "}
              {scheme.benefit}
            </p>

            <p
              style={{
                marginBottom: "20px",
              }}
            >
              <strong>Eligibility:</strong>
              {" "}
              {scheme.eligibility}
            </p>

            <button
              style={{
                padding: "14px 22px",
                borderRadius: "12px",
                border: "none",
                background: "#ffd700",
                color: "black",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Apply Now
            </button>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Schemes;