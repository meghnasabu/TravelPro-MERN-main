// Location.jsx (FULL) — Standard, Natural Admin Look + COMMON THEME
// ✅ Country -> City dropdown
// ✅ Location name + Photo upload (create required, edit optional)
// ✅ Edit / Delete
// ✅ Gallery link
// ✅ Same UI style as the “normal” City.jsx I gave (clean, not too neon)

import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  Box,
  Button,
  Chip,
  Collapse,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  InputAdornment,
  Paper,
  Snackbar,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  Tooltip,
  Typography,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { styled, keyframes } from "@mui/material/styles";
import {
  Add,
  Close,
  Delete,
  Edit,
  ExpandLess,
  LocationCity,
  Save,
  Search,
  GridView,
  TuneRounded,
  Public,
  Place,
  PhotoCamera,
  Collections,
} from "@mui/icons-material";

const API = "http://localhost:5000";

/* =========================================================
   COMMON THEME (use same for Country/City/Location/etc.)
   ========================================================= */
export const THEME = {
  bg: "#0B1220",
  surface: "#111B2E",
  surface2: "#0E1728",
  divider: "rgba(255,255,255,0.10)",

  text: "rgba(255,255,255,0.92)",
  muted: "rgba(255,255,255,0.65)",

  primary: "#6D5EF6",
  primaryHover: "#5B4EF0",
  primaryLight: "rgba(109,94,246,0.16)",

  danger: "#EF4444",
  dangerHover: "#DC2626",
  dangerLight: "rgba(239,68,68,0.14)",

  success: "#22C55E",
  successHover: "#16A34A",
  successLight: "rgba(34,197,94,0.14)",

  shadowSm: "0 6px 14px rgba(0,0,0,0.25)",
  shadowLg: "0 12px 28px rgba(0,0,0,0.38)",
  shadowXl: "0 18px 44px rgba(0,0,0,0.52)",
};

/* ── Animation ── */
const fadeSlideUp = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
`;

/* ── Layout ── */
const PageWrap = styled(Box)(() => ({
  padding: "28px 24px",
  marginTop: 70,
  minHeight: "100vh",
  background: THEME.bg,
  position: "relative",
  "&::before": {
    content: '""',
    position: "fixed",
    inset: 0,
    background: `radial-gradient(900px 380px at 50% -10%, ${THEME.primaryLight} 0%, transparent 60%)`,
    opacity: 0.7,
    pointerEvents: "none",
    zIndex: 0,
  },
}));

const ContentWrap = styled(Box)(() => ({
  position: "relative",
  zIndex: 1,
  maxWidth: 1100,
  margin: "0 auto",
}));

/* ── Header ── */
const HeroSection = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 16,
  flexWrap: "wrap",
  marginBottom: 22,
  animation: `${fadeSlideUp} 0.4s ease both`,
}));

const TitleGroup = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: 6,
}));

const TitleBadge = styled(Box)(() => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  background: "rgba(255,255,255,0.03)",
  border: `1px solid ${THEME.divider}`,
  borderRadius: 999,
  padding: "6px 12px",
  width: "fit-content",
}));

const TitleBadgeText = styled(Typography)(() => ({
  fontSize: "0.74rem",
  fontWeight: 900,
  letterSpacing: "1.2px",
  textTransform: "uppercase",
  color: THEME.muted,
}));

const Title = styled(Typography)(() => ({
  fontWeight: 950,
  letterSpacing: "-0.6px",
  fontSize: "2rem",
  lineHeight: 1.1,
  color: THEME.text,
}));

const SubTitle = styled(Typography)(() => ({
  color: THEME.muted,
  fontWeight: 600,
  fontSize: "0.92rem",
}));

/* ── Buttons ── */
const PrimaryBtn = styled(Button)(() => ({
  borderRadius: 12,
  fontWeight: 850,
  textTransform: "none",
  padding: "9px 16px",
  fontSize: "0.92rem",
  background: THEME.primary,
  color: "#fff",
  boxShadow: "0 10px 22px rgba(109,94,246,0.22)",
  transition: "all 0.18s ease",
  "&:hover": {
    background: THEME.primaryHover,
    boxShadow: "0 12px 26px rgba(109,94,246,0.28)",
  },
}));

const GhostBtn = styled(Button)(() => ({
  borderRadius: 12,
  fontWeight: 850,
  textTransform: "none",
  padding: "9px 16px",
  fontSize: "0.92rem",
  color: THEME.text,
  border: `1px solid ${THEME.divider}`,
  background: "rgba(255,255,255,0.02)",
  "&:hover": { background: "rgba(255,255,255,0.05)" },
}));

/* ── Stat Cards ── */
const StatsRow = styled(Box)(() => ({
  display: "flex",
  gap: 14,
  marginBottom: 18,
  flexWrap: "wrap",
  animation: `${fadeSlideUp} 0.4s 0.05s ease both`,
}));

const StatCard = styled(Paper)(() => ({
  flex: "1 1 180px",
  minWidth: 160,
  padding: "14px 16px",
  borderRadius: 16,
  background: THEME.surface,
  border: `1px solid ${THEME.divider}`,
  boxShadow: THEME.shadowSm,
  display: "flex",
  alignItems: "center",
  gap: 12,
}));

const StatIconBox = styled(Box)(() => ({
  width: 40,
  height: 40,
  borderRadius: 12,
  background: THEME.primaryLight,
  border: `1px solid ${THEME.divider}`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
}));

const StatValue = styled(Typography)(() => ({
  fontWeight: 950,
  fontSize: "1.5rem",
  lineHeight: 1,
  color: THEME.text,
}));

const StatLabel = styled(Typography)(() => ({
  fontWeight: 800,
  fontSize: "0.75rem",
  color: THEME.muted,
  textTransform: "uppercase",
  letterSpacing: "0.8px",
}));

/* ── Form Panel ── */
const FormPanel = styled(Paper)(() => ({
  borderRadius: 18,
  background: THEME.surface,
  border: `1px solid ${THEME.divider}`,
  boxShadow: THEME.shadowLg,
  overflow: "hidden",
  marginBottom: 18,
  animation: `${fadeSlideUp} 0.25s ease both`,
}));

const FormHeader = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "14px 16px",
  background: "rgba(255,255,255,0.02)",
  borderBottom: `1px solid ${THEME.divider}`,
}));

const FormBody = styled(Box)(() => ({
  padding: "16px",
  display: "flex",
  gap: 12,
  alignItems: "flex-start",
  flexWrap: "wrap",
}));

const StyledInput = styled(TextField)(() => ({
  flex: 1,
  minWidth: 240,
  "& .MuiOutlinedInput-root": {
    borderRadius: 12,
    background: THEME.surface2,
    fontSize: "0.95rem",
    fontWeight: 650,
    color: THEME.text,
    "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(255,255,255,0.22)" },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: THEME.primary, borderWidth: "2px" },
  },
  "& .MuiOutlinedInput-notchedOutline": { borderColor: THEME.divider, borderWidth: "1px" },
  "& .MuiInputLabel-root": { fontWeight: 700, color: THEME.muted, "&.Mui-focused": { color: THEME.muted } },
  "& input": { color: THEME.text },
}));

const StyledSelect = styled(FormControl)(() => ({
  minWidth: 260,
  flex: "0 0 260px",
  "& .MuiOutlinedInput-root": {
    borderRadius: 12,
    background: THEME.surface2,
    color: THEME.text,
    fontWeight: 650,
    "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(255,255,255,0.22)" },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: THEME.primary, borderWidth: "2px" },
  },
  "& .MuiOutlinedInput-notchedOutline": { borderColor: THEME.divider, borderWidth: "1px" },
  "& .MuiInputLabel-root": { fontWeight: 700, color: THEME.muted, "&.Mui-focused": { color: THEME.muted } },
}));

const UploadBtn = styled(Button)(() => ({
  borderRadius: 12,
  fontWeight: 850,
  textTransform: "none",
  padding: "10px 14px",
  background: THEME.surface2,
  border: `1px dashed ${THEME.divider}`,
  color: THEME.text,
  minWidth: 280,
  justifyContent: "flex-start",
  "&:hover": { background: "rgba(255,255,255,0.05)" },
}));

/* ── Search ── */
const SearchWrap = styled(Box)(() => ({
  display: "flex",
  gap: 10,
  marginBottom: 14,
  animation: `${fadeSlideUp} 0.4s 0.1s ease both`,
}));

const SearchField = styled(TextField)(() => ({
  flex: 1,
  "& .MuiOutlinedInput-root": {
    borderRadius: 14,
    background: THEME.surface,
    fontSize: "0.95rem",
    fontWeight: 650,
    minHeight: 46,
    boxShadow: THEME.shadowSm,
    color: THEME.text,
    "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(255,255,255,0.22)" },
    "&.Mui-focused": { boxShadow: `0 0 0 3px ${THEME.primaryLight}, ${THEME.shadowSm}` },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: THEME.primary, borderWidth: "2px" },
  },
  "& .MuiOutlinedInput-notchedOutline": { borderColor: THEME.divider, borderWidth: "1px" },
  "& input": { color: THEME.text },
}));

/* ── Table ── */
const TableWrap = styled(Paper)(() => ({
  background: THEME.surface,
  borderRadius: 18,
  boxShadow: THEME.shadowXl,
  overflow: "hidden",
  border: `1px solid ${THEME.divider}`,
  animation: `${fadeSlideUp} 0.4s 0.15s ease both`,
}));

const TableToolbar = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "14px 18px",
  borderBottom: `1px solid ${THEME.divider}`,
  background: "rgba(255,255,255,0.02)",
}));

const StyledTableHead = styled(TableHead)(() => ({
  "& tr": { background: THEME.surface2 },
  "& th": {
    color: THEME.muted,
    fontWeight: 900,
    fontSize: "0.78rem",
    letterSpacing: "0.9px",
    textTransform: "uppercase",
    padding: "14px 18px",
    borderBottom: `1px solid ${THEME.divider}`,
  },
}));

const StyledRow = styled(TableRow)(({ idx }) => ({
  background: idx % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)",
  transition: "background 0.15s ease",
  "&:hover": { background: "rgba(109,94,246,0.10)" },
  "&:last-child td": { borderBottom: "none" },
}));

const Cell = styled(TableCell)(() => ({
  padding: "12px 18px",
  fontSize: "0.92rem",
  color: THEME.text,
  borderBottom: `1px solid ${THEME.divider}`,
  verticalAlign: "middle",
}));

const IDPill = styled(Box)(() => ({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: 36,
  height: 28,
  borderRadius: 8,
  background: "rgba(255,255,255,0.05)",
  border: `1px solid ${THEME.divider}`,
  color: THEME.text,
  fontWeight: 900,
  fontSize: "0.78rem",
  padding: "0 10px",
}));

const NameBadge = styled(Box)(() => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  background: "rgba(255,255,255,0.04)",
  border: `1px solid ${THEME.divider}`,
  borderRadius: 12,
  padding: "6px 12px",
  fontWeight: 800,
  fontSize: "0.92rem",
  color: THEME.text,
}));

const ActionBtn = styled(IconButton)(({ variant }) => {
  const isDelete = variant === "delete";
  return {
    width: 36,
    height: 36,
    borderRadius: 10,
    background: "rgba(255,255,255,0.04)",
    color: isDelete ? THEME.danger : THEME.primary,
    border: `1px solid ${THEME.divider}`,
    transition: "all 0.16s ease",
    "&:hover": {
      background: isDelete ? THEME.dangerLight : THEME.primaryLight,
      borderColor: isDelete ? THEME.danger : THEME.primary,
      transform: "translateY(-1px)",
    },
  };
});

const ImgThumb = styled("img")(() => ({
  width: 46,
  height: 46,
  borderRadius: 12,
  objectFit: "cover",
  border: `1px solid ${THEME.divider}`,
  boxShadow: THEME.shadowSm,
}));

const GalleryLink = styled(Link)(() => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  padding: "8px 12px",
  borderRadius: 12,
  fontWeight: 900,
  textDecoration: "none",
  background: "rgba(255,255,255,0.03)",
  border: `1px solid ${THEME.divider}`,
  color: THEME.text,
  transition: "all .16s ease",
  "&:hover": { background: "rgba(255,255,255,0.06)" },
}));

/* ───────────────────────── Location Component ───────────────────────── */
const Location = () => {
  const [countries, setCountries] = useState([]);
  const [cities, setCities] = useState([]);
  const [locations, setLocations] = useState([]);

  const [countryId, setCountryId] = useState("");
  const [cityId, setCityId] = useState("");
  const [locationName, setLocationName] = useState("");
  const [locationPhoto, setLocationPhoto] = useState(null);

  const [editId, setEditId] = useState(null);
  const [oldPhoto, setOldPhoto] = useState("");

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [locToDelete, setLocToDelete] = useState(null);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const showSnackbar = (message, severity = "success") => setSnackbar({ open: true, message, severity });
  const handleCloseSnackbar = () => setSnackbar((s) => ({ ...s, open: false }));

  const loadCountries = async () => {
    try {
      const res = await axios.get(`${API}/country`);
      setCountries(res.data.data || []);
    } catch (err) {
      console.error(err);
      showSnackbar("Failed to load countries", "error");
    }
  };

  const loadCitiesByCountry = async (cid) => {
    if (!cid) {
      setCities([]);
      return;
    }
    try {
      const res = await axios.get(`${API}/cityByCountry/${cid}`);
      setCities(res.data.data || []);
    } catch (err) {
      console.error(err);
      showSnackbar("Failed to load cities", "error");
    }
  };

  const loadLocations = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/location`);
      setLocations(res.data.data || []);
    } catch (err) {
      console.error(err);
      showSnackbar("Failed to load locations", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCountries();
    loadLocations();
  }, []);

  useEffect(() => {
    setCityId("");
    loadCitiesByCountry(countryId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countryId]);

  useEffect(() => setPage(0), [searchTerm]);

  const clear = () => {
    setCountryId("");
    setCityId("");
    setLocationName("");
    setLocationPhoto(null);
    setEditId(null);
    setOldPhoto("");
    setCities([]);
    setShowForm(false);
  };

  const openCreate = () => {
    setEditId(null);
    setOldPhoto("");
    setLocationPhoto(null);
    setLocationName("");
    setCountryId("");
    setCityId("");
    setCities([]);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onPickFile = (e) => {
    const f = e.target.files?.[0] || null;
    setLocationPhoto(f);
  };

  const handleSubmit = async () => {
    if (!countryId) return showSnackbar("Please select country", "error");
    if (!cityId) return showSnackbar("Please select city", "error");
    if (!locationName.trim()) return showSnackbar("Please enter location name", "error");

    try {
      const fd = new FormData();
      fd.append("locationName", locationName);
      fd.append("cityId", cityId);

      if (editId) {
        if (locationPhoto) fd.append("locationPhoto", locationPhoto);
        await axios.put(`${API}/location/${editId}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        showSnackbar("Location updated successfully!");
      } else {
        if (!locationPhoto) return showSnackbar("Please select photo", "error");
        fd.append("locationPhoto", locationPhoto);
        await axios.post(`${API}/location`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        showSnackbar("Location created successfully!");
      }

      clear();
      loadLocations();
    } catch (err) {
      console.error(err);
      showSnackbar(err?.response?.data?.message || "Something went wrong", "error");
    }
  };

  const handleEdit = async (l) => {
    setEditId(l.locationId);
    setLocationName(l.locationName);
    setOldPhoto(l.locationPhoto);
    setLocationPhoto(null);

    setCountryId(l.countryId);
    await loadCitiesByCountry(l.countryId);
    setCityId(l.cityId);

    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const askDelete = (l) => {
    setLocToDelete(l);
    setOpenDeleteDialog(true);
  };

  const confirmDelete = async () => {
    if (!locToDelete) return;
    try {
      await axios.delete(`${API}/location/${locToDelete.locationId}`);
      showSnackbar("Location deleted successfully!");
      loadLocations();
    } catch (err) {
      console.error(err);
      showSnackbar("Failed to delete location", "error");
    } finally {
      setOpenDeleteDialog(false);
      setLocToDelete(null);
    }
  };

  const filteredLocations = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return locations;
    return locations.filter((l) => {
      const a = (l.locationName || "").toLowerCase();
      const b = (l.cityName || "").toLowerCase();
      const c = (l.countryName || "").toLowerCase();
      return a.includes(term) || b.includes(term) || c.includes(term);
    });
  }, [locations, searchTerm]);

  const paginatedLocations = useMemo(
    () => filteredLocations.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [filteredLocations, page, rowsPerPage]
  );

  const fileLabel = useMemo(() => {
    if (locationPhoto?.name) return locationPhoto.name;
    if (editId && oldPhoto) return "Keep existing photo (optional)";
    return "Choose photo...";
  }, [locationPhoto, editId, oldPhoto]);

  return (
    <PageWrap>
      <ContentWrap>
        {/* Header */}
        <HeroSection>
          <TitleGroup>
            <TitleBadge>
              <GridView sx={{ fontSize: "1rem", color: THEME.muted }} />
              <TitleBadgeText>Administration</TitleBadgeText>
            </TitleBadge>
            <Title>Location Management</Title>
            <SubTitle>Country → City → Location with photo and gallery</SubTitle>
          </TitleGroup>

          <PrimaryBtn
            startIcon={showForm ? <ExpandLess /> : <Add />}
            onClick={() => {
              if (showForm) setShowForm(false);
              else openCreate();
            }}
          >
            {showForm ? "Hide Form" : "Add Location"}
          </PrimaryBtn>
        </HeroSection>

        {/* Stats */}
        <StatsRow>
          <StatCard>
            <StatIconBox>
              <Place sx={{ color: THEME.text, fontSize: "1.15rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{locations.length}</StatValue>
              <StatLabel>Total Locations</StatLabel>
            </Box>
          </StatCard>

          <StatCard>
            <StatIconBox>
              <Search sx={{ color: THEME.text, fontSize: "1.15rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{filteredLocations.length}</StatValue>
              <StatLabel>Showing</StatLabel>
            </Box>
          </StatCard>
        </StatsRow>

        {/* Form */}
        <Collapse in={showForm} timeout={250}>
          <FormPanel>
            <FormHeader>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box
                  sx={{
                    width: 34,
                    height: 34,
                    borderRadius: "12px",
                    background: editId ? THEME.successLight : THEME.primaryLight,
                    border: `1px solid ${THEME.divider}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {editId ? (
                    <Edit sx={{ color: THEME.text, fontSize: "1rem" }} />
                  ) : (
                    <Add sx={{ color: THEME.text, fontSize: "1rem" }} />
                  )}
                </Box>

                <Typography sx={{ fontWeight: 900, color: THEME.text, fontSize: "1rem" }}>
                  {editId ? "Edit Location" : "Create Location"}
                </Typography>

                <Chip
                  label={editId ? "Editing" : "New"}
                  size="small"
                  sx={{
                    height: 22,
                    fontSize: "0.7rem",
                    fontWeight: 900,
                    background: editId ? THEME.successLight : THEME.primaryLight,
                    color: THEME.text,
                    border: `1px solid ${THEME.divider}`,
                  }}
                />
              </Box>

              <IconButton
                size="small"
                onClick={clear}
                sx={{
                  background: "rgba(255,255,255,0.03)",
                  border: `1px solid ${THEME.divider}`,
                  color: THEME.text,
                  "&:hover": { background: THEME.dangerLight, color: THEME.danger },
                }}
              >
                <Close fontSize="small" />
              </IconButton>
            </FormHeader>

            <FormBody>
              {/* Country */}
              <StyledSelect size="small">
                <InputLabel>Country</InputLabel>
                <Select
                  value={countryId}
                  label="Country"
                  onChange={(e) => setCountryId(e.target.value)}
                  MenuProps={{
                    PaperProps: { sx: { background: THEME.surface, color: THEME.text, border: `1px solid ${THEME.divider}` } },
                  }}
                >
                  <MenuItem value="">
                    <em>-- Select Country --</em>
                  </MenuItem>
                  {countries.map((c) => (
                    <MenuItem key={c.countryId} value={c.countryId}>
                      {c.countryName}
                    </MenuItem>
                  ))}
                </Select>
              </StyledSelect>

              {/* City */}
              <StyledSelect size="small" disabled={!countryId}>
                <InputLabel>City</InputLabel>
                <Select
                  value={cityId}
                  label="City"
                  onChange={(e) => setCityId(e.target.value)}
                  MenuProps={{
                    PaperProps: { sx: { background: THEME.surface, color: THEME.text, border: `1px solid ${THEME.divider}` } },
                  }}
                >
                  <MenuItem value="">
                    <em>{countryId ? "-- Select City --" : "Select country first"}</em>
                  </MenuItem>
                  {cities.map((c) => (
                    <MenuItem key={c.cityId} value={c.cityId}>
                      {c.cityName}
                    </MenuItem>
                  ))}
                </Select>
              </StyledSelect>

              {/* Location name */}
              <StyledInput
                size="small"
                label="Location Name"
                placeholder="Enter location name..."
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Place sx={{ color: THEME.muted, fontSize: "1.05rem" }} />
                    </InputAdornment>
                  ),
                }}
              />

              {/* Upload */}
              <Box sx={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <UploadBtn component="label" startIcon={<PhotoCamera />}>
                  {fileLabel}
                  <input hidden type="file" accept="image/*" onChange={onPickFile} />
                </UploadBtn>

                {editId && oldPhoto && (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Typography sx={{ color: THEME.muted, fontWeight: 700, fontSize: ".85rem" }}>
                      Current Photo:
                    </Typography>
                    <a
                      href={`${API}${oldPhoto}`}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: THEME.text, opacity: 0.9, fontWeight: 800, textDecoration: "none" }}
                    >
                      View
                    </a>
                  </Box>
                )}
              </Box>

              {/* Actions */}
              <Box sx={{ display: "flex", gap: 8 }}>
                <PrimaryBtn
                  onClick={handleSubmit}
                  startIcon={editId ? <Save /> : <Add />}
                  sx={{
                    minWidth: 140,
                    ...(editId && {
                      background: THEME.success,
                      boxShadow: "0 10px 22px rgba(34,197,94,0.20)",
                      "&:hover": { background: THEME.successHover },
                    }),
                  }}
                >
                  {editId ? "Update" : "Create"}
                </PrimaryBtn>

                {editId && (
                  <GhostBtn
                    onClick={clear}
                    startIcon={<Close />}
                    sx={{
                      borderColor: "rgba(239,68,68,0.55)",
                      color: THEME.danger,
                      "&:hover": { background: THEME.dangerLight },
                    }}
                  >
                    Cancel
                  </GhostBtn>
                )}
              </Box>
            </FormBody>
          </FormPanel>
        </Collapse>

        {/* Search */}
        <SearchWrap>
          <SearchField
            placeholder="Search location / city / country..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: THEME.muted, fontSize: "1.15rem" }} />
                </InputAdornment>
              ),
              endAdornment: searchTerm && (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setSearchTerm("")} sx={{ color: THEME.muted }}>
                    <Close fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </SearchWrap>

        {/* Table */}
        <TableWrap>
          <TableToolbar>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <TuneRounded sx={{ color: THEME.muted, fontSize: "1.1rem" }} />
              <Typography
                sx={{
                  fontWeight: 900,
                  fontSize: "0.86rem",
                  color: THEME.muted,
                  textTransform: "uppercase",
                  letterSpacing: "0.8px",
                }}
              >
                Location Records
              </Typography>
            </Box>

            <Chip
              label={`${filteredLocations.length} of ${locations.length}`}
              size="small"
              sx={{
                height: 26,
                fontWeight: 900,
                fontSize: "0.78rem",
                background: "rgba(255,255,255,0.03)",
                color: THEME.muted,
                border: `1px solid ${THEME.divider}`,
              }}
            />
          </TableToolbar>

          {loading ? (
            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", py: 9, gap: 2 }}>
              <CircularProgress size={52} thickness={3} sx={{ color: THEME.primary }} />
              <Typography sx={{ color: THEME.muted, fontWeight: 800 }}>Loading locations...</Typography>
            </Box>
          ) : (
            <>
              <TableContainer>
                <Table sx={{ width: "100%", tableLayout: "fixed" }}>
                  <StyledTableHead>
                    <TableRow>
                      <TableCell width="90" align="center">#</TableCell>
                      <TableCell>Location</TableCell>
                      <TableCell>City</TableCell>
                      <TableCell>Country</TableCell>
                      <TableCell width="190" align="center">Photo</TableCell>
                      <TableCell width="280" align="center">Actions</TableCell>
                    </TableRow>
                  </StyledTableHead>

                  <TableBody>
                    {paginatedLocations.length === 0 ? (
                      <TableRow>
                        <Cell colSpan={6} align="center">
                          <Box sx={{ py: 6, color: THEME.muted, fontWeight: 800 }}>No locations found</Box>
                        </Cell>
                      </TableRow>
                    ) : (
                      paginatedLocations.map((l, index) => (
                        <StyledRow key={l.locationId} idx={index}>
                          <Cell align="center">
                            <IDPill>{page * rowsPerPage + index + 1}</IDPill>
                          </Cell>

                          <Cell>
                            <NameBadge>
                              <Place sx={{ fontSize: "1rem", color: THEME.muted }} />
                              {l.locationName}
                            </NameBadge>
                          </Cell>

                          <Cell>
                            <NameBadge>
                              <LocationCity sx={{ fontSize: "1rem", color: THEME.muted }} />
                              {l.cityName}
                            </NameBadge>
                          </Cell>

                          <Cell>
                            <NameBadge>
                              <Public sx={{ fontSize: "1rem", color: THEME.muted }} />
                              {l.countryName}
                            </NameBadge>
                          </Cell>

                          <Cell align="center">
                            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                              <ImgThumb src={`${API}${l.locationPhoto}`} alt={l.locationName} />
                              <a
                                href={`${API}${l.locationPhoto}`}
                                target="_blank"
                                rel="noreferrer"
                                style={{ color: THEME.muted, fontWeight: 800, textDecoration: "none" }}
                              >
                                View
                              </a>
                            </Box>
                          </Cell>

                          <Cell align="center">
                            <Box sx={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
                              <Tooltip title="Edit Location" arrow>
                                <ActionBtn variant="edit" onClick={() => handleEdit(l)}>
                                  <Edit sx={{ fontSize: "0.95rem" }} />
                                </ActionBtn>
                              </Tooltip>

                              <Tooltip title="Delete Location" arrow>
                                <ActionBtn variant="delete" onClick={() => askDelete(l)}>
                                  <Delete sx={{ fontSize: "0.95rem" }} />
                                </ActionBtn>
                              </Tooltip>

                              <GalleryLink to={`/admin/gallery/${l.locationId}`}>
                                <Collections sx={{ fontSize: 18 }} />
                                Add Gallery
                              </GalleryLink>
                            
                            </Box>
                          </Cell>
                        </StyledRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>

              <Box sx={{ borderTop: `1px solid ${THEME.divider}`, background: THEME.surface2 }}>
                <TablePagination
                  rowsPerPageOptions={[5, 10, 25, 50]}
                  component="div"
                  count={filteredLocations.length}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={(e, newPage) => setPage(newPage)}
                  onRowsPerPageChange={(e) => {
                    setRowsPerPage(parseInt(e.target.value, 10));
                    setPage(0);
                  }}
                  sx={{
                    color: THEME.text,
                    "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows": {
                      fontWeight: 700,
                      color: THEME.muted,
                      fontSize: "0.85rem",
                    },
                    "& .MuiTablePagination-select": {
                      fontWeight: 800,
                      color: THEME.text,
                      borderRadius: "10px",
                      background: "rgba(255,255,255,0.03)",
                      padding: "4px 8px",
                    },
                    "& .MuiIconButton-root": {
                      color: THEME.text,
                      borderRadius: "10px",
                      "&:hover": { background: "rgba(255,255,255,0.06)" },
                    },
                  }}
                />
              </Box>
            </>
          )}
        </TableWrap>
      </ContentWrap>

      {/* Delete Dialog */}
      <Dialog
        open={openDeleteDialog}
        onClose={() => setOpenDeleteDialog(false)}
        PaperProps={{
          sx: {
            background: THEME.surface,
            borderRadius: "18px",
            minWidth: { xs: "90vw", sm: "420px" },
            boxShadow: THEME.shadowXl,
            border: `1px solid ${THEME.divider}`,
            overflow: "hidden",
          },
        }}
      >
        <Box
          sx={{
            padding: "18px 20px 14px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            borderBottom: `1px solid ${THEME.divider}`,
            background: "rgba(255,255,255,0.02)",
          }}
        >
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: "12px",
              background: THEME.dangerLight,
              border: `1px solid rgba(239,68,68,0.35)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Delete sx={{ color: THEME.danger, fontSize: "1.2rem" }} />
          </Box>
          <DialogTitle sx={{ p: 0, fontWeight: 950, fontSize: "1.1rem", color: THEME.text }}>
            Delete Location
          </DialogTitle>
        </Box>

        <DialogContent sx={{ pt: 2.2, pb: 1 }}>
          <DialogContentText sx={{ color: THEME.muted, fontSize: "0.95rem", lineHeight: 1.7, fontWeight: 600 }}>
            Are you sure you want to delete{" "}
            <strong style={{ color: THEME.text, fontWeight: 950 }}>
              "{locToDelete?.locationName}"
            </strong>
            ? This action cannot be undone.
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ p: 2, gap: 1 }}>
          <GhostBtn onClick={() => setOpenDeleteDialog(false)}>Cancel</GhostBtn>
          <PrimaryBtn
            onClick={confirmDelete}
            startIcon={<Delete />}
            sx={{
              background: THEME.danger,
              "&:hover": { background: THEME.dangerHover },
              boxShadow: "0 10px 22px rgba(239,68,68,0.18)",
            }}
          >
            Delete
          </PrimaryBtn>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3500}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{
            borderRadius: "14px",
            fontWeight: 800,
            fontSize: "0.92rem",
            boxShadow: THEME.shadowLg,
            minWidth: "280px",
            padding: "10px 16px",
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </PageWrap>
  );
};

export default Location;