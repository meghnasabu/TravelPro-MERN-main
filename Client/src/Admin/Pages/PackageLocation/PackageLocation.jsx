import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router";

const API = "http://localhost:5000";

const PackageLocation = () => {
  const { packageId } = useParams();

  const [countries, setCountries] = useState([]);
  const [cities, setCities] = useState([]);
  const [locations, setLocations] = useState([]);

  const [list, setList] = useState([]);

  const [countryId, setCountryId] = useState("");
  const [cityId, setCityId] = useState("");
  const [locationId, setLocationId] = useState("");

  const [details, setDetails] = useState("");
  const [photo, setPhoto] = useState(null);

  const [editId, setEditId] = useState(null);
  const [oldPhoto, setOldPhoto] = useState("");

  const loadCountries = async () => {
    const res = await axios.get(`${API}/country`);
    setCountries(res.data.data || []);
  };

  const loadCitiesByCountry = async (cid) => {
    if (!cid) return setCities([]);
    const res = await axios.get(`${API}/cityByCountry/${cid}`);
    setCities(res.data.data || []);
  };

  const loadLocationsByCity = async (cid) => {
    if (!cid) return setLocations([]);
    const res = await axios.get(`${API}/locationByCity/${cid}`);
    setLocations(res.data.data || []);
  };

  const loadPackLocations = async () => {
    const res = await axios.get(`${API}/packageLocationByPackage/${packageId}`);
    setList(res.data.data || []);
  };

  useEffect(() => {
    loadCountries();
    loadPackLocations();
  }, [packageId]);

  useEffect(() => {
    setCityId("");
    setLocationId("");
    setCities([]);
    setLocations([]);
    if (countryId) loadCitiesByCountry(countryId);
  }, [countryId]);

  useEffect(() => {
    setLocationId("");
    setLocations([]);
    if (cityId) loadLocationsByCity(cityId);
  }, [cityId]);

  const clear = () => {
    setCountryId("");
    setCityId("");
    setLocationId("");
    setDetails("");
    setPhoto(null);
    setEditId(null);
    setOldPhoto("");
    setCities([]);
    setLocations([]);
  };

  const save = async (e) => {
    e.preventDefault();

    if (!countryId) return alert("Select country");
    if (!cityId) return alert("Select city");
    if (!locationId) return alert("Select location");
    if (!details.trim()) return alert("Enter details");

    try {
      const fd = new FormData();
      fd.append("packageLocationDetails", details);
      fd.append("locationId", locationId);
      fd.append("packageId", packageId);

      if (editId) {
        if (photo) fd.append("packageLocationPhoto", photo);

        await axios.put(`${API}/packageLocation/${editId}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("Updated");
      } else {
        if (!photo) return alert("Select photo");
        fd.append("packageLocationPhoto", photo);

        await axios.post(`${API}/packageLocation`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("Inserted");
      }

      clear();
      loadPackLocations(); // refresh by GET
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || "Error");
    }
  };

  const startEdit = async (x) => {
    setEditId(x.packageLocationId);
    setDetails(x.packageLocationDetails);
    setOldPhoto(x.packageLocationPhoto);
    setPhoto(null);

    setCountryId(x.countryId);
    await loadCitiesByCountry(x.countryId);
    setCityId(x.cityId);

    await loadLocationsByCity(x.cityId);
    setLocationId(x.locationId);
  };

  const remove = async (id) => {
    try {
      await axios.delete(`${API}/packageLocation/${id}`);
      alert("Deleted");
      loadPackLocations(); // refresh by GET
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <div>
      <h2>Package Locations</h2>
      <p>PackageId: {packageId}</p>

      <form onSubmit={save}>
        <div>
          <label>Country</label><br />
          <select value={countryId} onChange={(e) => setCountryId(e.target.value)}>
            <option value="">-- Select Country --</option>
            {countries.map((c) => (
              <option key={c.countryId} value={c.countryId}>
                {c.countryName}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>City</label><br />
          <select value={cityId} onChange={(e) => setCityId(e.target.value)} disabled={!countryId}>
            <option value="">-- Select City --</option>
            {cities.map((c) => (
              <option key={c.cityId} value={c.cityId}>
                {c.cityName}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Location</label><br />
          <select value={locationId} onChange={(e) => setLocationId(e.target.value)} disabled={!cityId}>
            <option value="">-- Select Location --</option>
            {locations.map((l) => (
              <option key={l.locationId} value={l.locationId}>
                {l.locationName}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Details</label><br />
          <input value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Details" />
        </div>

        <div>
          <label>Photo</label><br />
          <input type="file" onChange={(e) => setPhoto(e.target.files[0])} />
          {editId && oldPhoto && (
            <div>
              Old Photo:{" "}
              <a href={`${API}${oldPhoto}`} target="_blank" rel="noreferrer">
                View
              </a>
            </div>
          )}
        </div>

        <button type="submit">{editId ? "Update" : "Save"}</button>
        {editId && (
          <button type="button" onClick={clear}>
            Cancel
          </button>
        )}
      </form>

      <hr />

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Country</th>
            <th>City</th>
            <th>Location</th>
            <th>Details</th>
            <th>Photo</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {list.map((x) => (
            <tr key={x.packageLocationId}>
              <td>{x.countryName}</td>
              <td>{x.cityName}</td>
              <td>{x.locationName}</td>
              <td>{x.packageLocationDetails}</td>
              <td>
                <a href={`${API}${x.packageLocationPhoto}`} target="_blank" rel="noreferrer">
                  View
                </a>
              </td>
              <td>
                <button onClick={() => startEdit(x)}>Edit</button>
                <button onClick={() => remove(x.packageLocationId)}>Delete</button>
              </td>
            </tr>
          ))}

          {list.length === 0 && (
            <tr>
              <td colSpan="6">No package locations</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PackageLocation;