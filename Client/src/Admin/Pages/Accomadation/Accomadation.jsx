import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router";

const API = "http://localhost:5000";

const Accomadation = () => {
  const { packageId } = useParams();

  const [countries, setCountries] = useState([]);
  const [cities, setCities] = useState([]);
  const [locations, setLocations] = useState([]);

  const [list, setList] = useState([]);

  const [countryId, setCountryId] = useState("");
  const [cityId, setCityId] = useState("");
  const [locationId, setLocationId] = useState("");

  const [accomadationAddress, setAccomadationAddress] = useState("");
  const [editId, setEditId] = useState(null);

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

  const loadAccomadations = async () => {
    const res = await axios.get(`${API}/accomadationByPackage/${packageId}`);
    setList(res.data.data || []);
  };

  useEffect(() => {
    loadCountries();
    loadAccomadations();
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
    setAccomadationAddress("");
    setEditId(null);
    setCities([]);
    setLocations([]);
  };

  const save = async (e) => {
    e.preventDefault();

    if (!countryId) return alert("Select country");
    if (!cityId) return alert("Select city");
    if (!locationId) return alert("Select location");
    if (!accomadationAddress.trim()) return alert("Enter address");

    try {
      if (editId) {
        await axios.put(`${API}/accomadation/${editId}`, {
          accomadationAddress,
          locationId,
        });
        alert("Updated");
      } else {
        await axios.post(`${API}/accomadation`, {
          accomadationAddress,
          locationId,
          packageId,
        });
        alert("Inserted");
      }

      clear();
      loadAccomadations(); // refresh using GET only
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || "Error");
    }
  };

  const startEdit = async (x) => {
    setEditId(x.accomadationId);
    setAccomadationAddress(x.accomadationAddress);

    setCountryId(x.countryId);
    await loadCitiesByCountry(x.countryId);

    setCityId(x.cityId);
    await loadLocationsByCity(x.cityId);

    setLocationId(x.locationId);
  };

  const remove = async (id) => {
    try {
      await axios.delete(`${API}/accomadation/${id}`);
      alert("Deleted");
      loadAccomadations(); // refresh using GET only
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <div>
      <h2>Accomadation CRUD</h2>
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
          <label>Address</label><br />
          <input
            value={accomadationAddress}
            onChange={(e) => setAccomadationAddress(e.target.value)}
            placeholder="Accommodation address"
          />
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
            <th>Address</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {list.map((x) => (
            <tr key={x.accomadationId}>
              <td>{x.countryName}</td>
              <td>{x.cityName}</td>
              <td>{x.locationName}</td>
              <td>{x.accomadationAddress}</td>
              <td>
                <button onClick={() => startEdit(x)}>Edit</button>
                <button onClick={() => remove(x.accomadationId)}>Delete</button>
              </td>
            </tr>
          ))}

          {list.length === 0 && (
            <tr>
              <td colSpan="5">No accomadations</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Accomadation;