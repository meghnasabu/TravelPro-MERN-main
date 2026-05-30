import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const API = "http://localhost:5000";

const Activity = () => {

  const { locationId } = useParams();

  const [activities, setActivities] = useState([]);
  const [activityName, setActivityName] = useState("");
  const [activityDetails, setActivityDetails] = useState("");
  const [activityPhoto, setActivityPhoto] = useState(null);

  const [editId, setEditId] = useState(null);
  const [oldPhoto, setOldPhoto] = useState("");

  const loadActivities = async () => {

    const res = await axios.get(
      `${API}/activityByLocation/${locationId}`
    );

    setActivities(res.data.data);

  };

  useEffect(() => {
    loadActivities();
  }, []);

  const clear = () => {
    setActivityName("");
    setActivityDetails("");
    setActivityPhoto(null);
    setEditId(null);
    setOldPhoto("");
  };

  const handleSubmit = async () => {

    const formData = new FormData();

    formData.append("activityName", activityName);
    formData.append("activityDetails", activityDetails);
    formData.append("locationId", locationId);

    if (activityPhoto) {
      formData.append("activityPhoto", activityPhoto);
    }

    if (editId) {

      await axios.put(
        `${API}/activity/${editId}`,
        formData
      );

      alert("Activity Updated");

    } else {

      await axios.post(
        `${API}/activity`,
        formData
      );

      alert("Activity Created");
    }

    clear();
    loadActivities();

  };

  const handleEdit = (a) => {

    setEditId(a._id);
    setActivityName(a.activityName);
    setActivityDetails(a.activityDetails);
    setOldPhoto(a.activityPhoto);

  };

  const handleDelete = async (id) => {

    if (!window.confirm("Delete activity?")) return;

    await axios.delete(`${API}/activity/${id}`);

    loadActivities();

  };

  return (
    <div style={{ padding: 30 }}>

      <h2>Location Activities</h2>

      <div style={{ marginBottom: 20 }}>

        <input
          type="text"
          placeholder="Activity Name"
          value={activityName}
          onChange={(e) => setActivityName(e.target.value)}
        />

        <br /><br />

        <textarea
          placeholder="Activity Details"
          value={activityDetails}
          onChange={(e) => setActivityDetails(e.target.value)}
        />

        <br /><br />

        <input
          type="file"
          onChange={(e) => setActivityPhoto(e.target.files[0])}
        />

        {oldPhoto && (
          <div>
            <img
              src={`${API}${oldPhoto}`}
              width="120"
              alt=""
            />
          </div>
        )}

        <br /><br />

        <button onClick={handleSubmit}>
          {editId ? "Update Activity" : "Add Activity"}
        </button>

        {editId && (
          <button onClick={clear}>
            Cancel
          </button>
        )}

      </div>

      <hr />

      <h3>Activities List</h3>

      {activities.map((a) => (

        <div
          key={a._id}
          style={{
            border: "1px solid #ccc",
            padding: 15,
            marginBottom: 10
          }}
        >

          <h4>{a.activityName}</h4>

          <p>{a.activityDetails}</p>

          <img
            src={`${API}${a.activityPhoto}`}
            width="150"
            alt=""
          />

          <br /><br />

          <button onClick={() => handleEdit(a)}>
            Edit
          </button>

          <button
            onClick={() => handleDelete(a._id)}
            style={{ marginLeft: 10 }}
          >
            Delete
          </button>

        </div>

      ))}

    </div>
  );
};

export default Activity;