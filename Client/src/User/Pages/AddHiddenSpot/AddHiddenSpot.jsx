import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./AddHiddenSpot.module.css";

const AddHiddenSpot = () => {
  const [spots, setSpots] = useState([]);

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [address, setAddress] = useState("");
  const [pin, setPin] = useState("");
  const [lat, setLat] = useState("");
  const [long, setLong] = useState("");
  const [link, setLink] = useState("");

  const uid = sessionStorage.getItem("uid");

  useEffect(() => {
    loadSpots();
  }, []);

  const loadSpots = () => {
    axios
      .get("http://localhost:5000/hiddenSpot")
      .then((res) => {
        setSpots(res.data.data || []);
      })
      .catch((err) => console.log(err));
  };

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLat(position.coords.latitude);
        setLong(position.coords.longitude);
      },
      () => {
        alert("Location access denied");
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      hiddenspotTitle: title,
      hiddenspotDescription: desc,
      hiddenspotAddress: address,
      hiddenspotPin: pin,
      hiddenspotLatitude: lat,
      hiddenspotLongitude: long,
      hiddenspotUser: uid,
      hiddenspotLink: link,
    };

    try {
      await axios.post("http://localhost:5000/addHiddenSpot", data);

      alert("Hidden Spot Added");

      setTitle("");
      setDesc("");
      setAddress("");
      setPin("");
      setLat("");
      setLong("");
      setLink("");

      loadSpots();
    } catch (err) {
      console.log(err);
      alert("Failed to add hidden spot");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this spot?")) return;

    try {
      await axios.delete(`http://localhost:5000/deleteHiddenSpot/${id}`);
      loadSpots();
    } catch (err) {
      console.log(err);
      alert("Failed to delete hidden spot");
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.overlay}></div>

      <div className={styles.wrapper}>
        <div className={styles.hero}>
          <div className={styles.badge}>Horizons Secret Places</div>
          <h1 className={styles.title}>Add Hidden Spot</h1>
          <p className={styles.subtitle}>
            Share unique and lesser-known travel places with exact location,
            description, and map details for other explorers.
          </p>
        </div>

        <div className={styles.mainGrid}>
          <div className={styles.formCard}>
            <div className={styles.formHeader}>
              <h2 className={styles.cardTitle}>Create New Spot</h2>
              <p className={styles.cardText}>
                Fill in the place details below and save your hidden destination.
              </p>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputGroup}>
                <label>Spot Title</label>
                <input
                  type="text"
                  placeholder="Enter hidden spot title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className={styles.inputGroup}>
                <label>Description</label>
                <textarea
                  placeholder="Enter hidden spot description"
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  required
                  rows="4"
                />
              </div>

              <div className={styles.inputGroup}>
                <label>Address</label>
                <input
                  type="text"
                  placeholder="Enter full address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>

              <div className={styles.twoCol}>
                <div className={styles.inputGroup}>
                  <label>Pin Code</label>
                  <input
                    type="text"
                    placeholder="Enter pin code"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    required
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label>Google Map Link</label>
                  <input
                    type="text"
                    placeholder="Paste map link"
                    value={link}
                    onChange={(e) => setLink(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className={styles.locationBox}>
                <div className={styles.locationHeader}>
                  <h3>Location Coordinates</h3>
                  <button
                    type="button"
                    className={styles.locationBtn}
                    onClick={getLocation}
                  >
                    Get Current Location
                  </button>
                </div>

                <div className={styles.twoCol}>
                  <div className={styles.inputGroup}>
                    <label>Latitude</label>
                    <input
                      type="text"
                      placeholder="Latitude"
                      value={lat}
                      readOnly
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label>Longitude</label>
                    <input
                      type="text"
                      placeholder="Longitude"
                      value={long}
                      readOnly
                    />
                  </div>
                </div>
              </div>

              <button type="submit" className={styles.submitBtn}>
                <span>Add Spot</span>
                <span className={styles.arrow}>→</span>
              </button>
            </form>
          </div>

          <div className={styles.listCard}>
            <div className={styles.formHeader}>
              <h2 className={styles.cardTitle}>Hidden Spots List</h2>
              <p className={styles.cardText}>
                Manage all the secret places already added by users.
              </p>
            </div>

            <div className={styles.tableWrapper}>
              {spots.length === 0 ? (
                <div className={styles.emptyState}>
                  <h3>No hidden spots found</h3>
                  <p>Add your first hidden spot to see it here.</p>
                </div>
              ) : (
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Address</th>
                      <th>Pin</th>
                      <th>Latitude</th>
                      <th>Longitude</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {spots.map((item) => (
                      <tr key={item._id}>
                        <td>{item.hiddenspotTitle}</td>
                        <td>{item.hiddenspotAddress}</td>
                        <td>{item.hiddenspotPin}</td>
                        <td>{item.hiddenspotLatitude}</td>
                        <td>{item.hiddenspotLongitude}</td>
                        <td>
                          <button
                            className={styles.deleteBtn}
                            onClick={() => handleDelete(item._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddHiddenSpot;