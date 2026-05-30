import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router";

const ComplaintReply = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState({});
  const [reply, setReply] = useState("");

  // Get complaint details
  const getComplaint = async () => {

    const res = await axios.get(
      `http://localhost:5000/complaint/${id}`
    );

    setComplaint(res.data.data);

  };

  useEffect(() => {
    getComplaint();
  }, []);

  // Submit reply
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.put(
        `http://localhost:5000/complaint/reply/${id}`,
        { reply }
      );

      alert("Reply Sent");

      navigate("/admin/viewcomplaint");

    } catch (err) {
      console.log(err);
    }
  };

  return (

    <div style={{ padding: "30px" }}>

      <h2>Reply Complaint</h2>

      <div style={{ marginBottom: "20px" }}>

        <h4>Title:</h4>
        <p>{complaint.complaintTitle}</p>

        <h4>Content:</h4>
        <p>{complaint.complaintContent}</p>

      </div>

      <form onSubmit={handleSubmit}>

        <textarea
          placeholder="Enter reply"
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          required
          rows="4"
          style={{ width: "300px" }}
        />

        <br /><br />

        <button type="submit">
          Send Reply
        </button>

      </form>

    </div>

  );
};

export default ComplaintReply;