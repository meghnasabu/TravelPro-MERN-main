import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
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
  TextField,
  Typography,
} from "@mui/material";
import { styled, keyframes } from "@mui/material/styles";
import {
  Add,
  Close,
  Collections,
  CurrencyRupee,
  Delete,
  Edit,
  ExpandLess,
  GridView,
  Hotel,
  Image,
  Inventory2,
  LocalActivity,
  Notes,
  PhotoCamera,
  Place,
  RemoveRedEye,
  Save,
  Schedule,
  Search,
  TuneRounded,
} from "@mui/icons-material";

const API = "http://localhost:5000";

/* =========================================================
   THEME
   ========================================================= */
const THEME = {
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

  warning: "#F59E0B",
  warningLight: "rgba(245,158,11,0.14)",

  shadowSm: "0 6px 14px rgba(0,0,0,0.25)",
  shadowLg: "0 12px 28px rgba(0,0,0,0.38)",
  shadowXl: "0 18px 44px rgba(0,0,0,0.52)",
};

const fadeSlideUp = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
`;

/* =========================================================
   LAYOUT
   ========================================================= */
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
  maxWidth: 1280,
  margin: "0 auto",
}));

/* =========================================================
   HEADER
   ========================================================= */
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

/* =========================================================
   BUTTONS
   ========================================================= */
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

const TinyBtn = styled(Button)(() => ({
  borderRadius: 10,
  fontWeight: 800,
  textTransform: "none",
  padding: "6px 10px",
  fontSize: "0.8rem",
  color: THEME.primary,
  border: `1px solid ${THEME.divider}`,
  background: "rgba(255,255,255,0.03)",
  minWidth: "auto",
  "&:hover": {
    background: THEME.primaryLight,
  },
}));

const ActionLink = styled(Link)(() => ({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  padding: "10px 12px",
  borderRadius: 12,
  fontWeight: 850,
  textDecoration: "none",
  background: "rgba(255,255,255,0.03)",
  border: `1px solid ${THEME.divider}`,
  color: THEME.text,
  transition: "all .16s ease",
  minHeight: 42,
  "&:hover": { background: "rgba(255,255,255,0.06)" },
}));

const ActionIconBtn = styled(IconButton)(({ variant }) => {
  const isDelete = variant === "delete";
  return {
    width: 40,
    height: 40,
    borderRadius: 12,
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

/* =========================================================
   STATS
   ========================================================= */
const StatsRow = styled(Box)(() => ({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: 14,
  marginBottom: 18,
  animation: `${fadeSlideUp} 0.4s 0.05s ease both`,
}));

const StatCard = styled(Paper)(() => ({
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

/* =========================================================
   FORM
   ========================================================= */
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
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: 12,
}));

const StyledInput = styled(TextField)(() => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: 12,
    background: THEME.surface2,
    fontSize: "0.95rem",
    fontWeight: 650,
    color: THEME.text,
    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: "rgba(255,255,255,0.22)",
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: THEME.primary,
      borderWidth: "2px",
    },
  },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: THEME.divider,
    borderWidth: "1px",
  },
  "& .MuiInputLabel-root": {
    fontWeight: 700,
    color: THEME.muted,
    "&.Mui-focused": { color: THEME.muted },
  },
  "& input, & textarea": {
    color: THEME.text,
  },
}));

const UploadBtn = styled(Button)(() => ({
  borderRadius: 12,
  fontWeight: 850,
  textTransform: "none",
  padding: "10px 14px",
  background: THEME.surface2,
  border: `1px dashed ${THEME.divider}`,
  color: THEME.text,
  justifyContent: "flex-start",
  "&:hover": { background: "rgba(255,255,255,0.05)" },
}));

/* =========================================================
   SEARCH
   ========================================================= */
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
    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: "rgba(255,255,255,0.22)",
    },
    "&.Mui-focused": {
      boxShadow: `0 0 0 3px ${THEME.primaryLight}, ${THEME.shadowSm}`,
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: THEME.primary,
      borderWidth: "2px",
    },
  },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: THEME.divider,
    borderWidth: "1px",
  },
  "& input": { color: THEME.text },
}));

/* =========================================================
   PACKAGE LIST
   ========================================================= */
const SectionWrap = styled(Paper)(() => ({
  background: THEME.surface,
  borderRadius: 18,
  boxShadow: THEME.shadowXl,
  overflow: "hidden",
  border: `1px solid ${THEME.divider}`,
  animation: `${fadeSlideUp} 0.4s 0.15s ease both`,
}));

const SectionHeader = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 12,
  padding: "14px 18px",
  borderBottom: `1px solid ${THEME.divider}`,
  background: "rgba(255,255,255,0.02)",
  flexWrap: "wrap",
}));

const CardsGrid = styled(Box)(() => ({
  padding: "18px",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
  gap: 16,
}));

const PackageCard = styled(Paper)(() => ({
  background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.02))",
  border: `1px solid ${THEME.divider}`,
  borderRadius: 18,
  overflow: "hidden",
  boxShadow: THEME.shadowSm,
}));

const CardTop = styled(Box)(() => ({
  display: "grid",
  gridTemplateColumns: "110px 1fr",
  gap: 14,
  padding: "16px",
  borderBottom: `1px solid ${THEME.divider}`,
}));

const CardImage = styled("img")(() => ({
  width: "100%",
  height: 110,
  objectFit: "cover",
  borderRadius: 14,
  border: `1px solid ${THEME.divider}`,
  cursor: "pointer",
}));

const CardTitle = styled(Typography)(() => ({
  fontWeight: 950,
  fontSize: "1.08rem",
  color: THEME.text,
  lineHeight: 1.2,
  marginBottom: 8,
}));

const MetaRow = styled(Box)(() => ({
  display: "flex",
  flexWrap: "wrap",
  gap: 8,
}));

const MetaChip = styled(Box)(() => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "7px 10px",
  borderRadius: 10,
  background: "rgba(255,255,255,0.04)",
  border: `1px solid ${THEME.divider}`,
  color: THEME.text,
  fontWeight: 800,
  fontSize: "0.82rem",
}));

const StatusChip = styled(Chip)(({ statusvalue }) => {
  const isActive =
    String(statusvalue).toLowerCase() === "1" ||
    String(statusvalue).toLowerCase() === "active";

  return {
    height: 28,
    fontWeight: 900,
    fontSize: "0.78rem",
    borderRadius: 10,
    background: isActive ? THEME.successLight : THEME.warningLight,
    color: THEME.text,
    border: `1px solid ${THEME.divider}`,
  };
});

const CardBody = styled(Box)(() => ({
  padding: "16px",
}));

const CardLabel = styled(Typography)(() => ({
  color: THEME.muted,
  fontWeight: 900,
  fontSize: "0.76rem",
  textTransform: "uppercase",
  letterSpacing: "0.8px",
  marginBottom: 8,
}));

const CardText = styled(Typography)(() => ({
  color: THEME.text,
  fontWeight: 600,
  lineHeight: 1.7,
  fontSize: "0.92rem",
}));

const CardActionsWrap = styled(Box)(() => ({
  padding: "16px",
  paddingTop: 0,
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: 10,
}));

const TopActionRow = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 10,
  marginTop: 12,
}));

const EmptyState = styled(Box)(() => ({
  padding: "60px 20px",
  textAlign: "center",
  color: THEME.muted,
  fontWeight: 800,
}));

/* =========================================================
   MODAL INFO
   ========================================================= */
const InfoCard = styled(Box)(() => ({
  padding: "14px 16px",
  borderRadius: 14,
  background: "rgba(255,255,255,0.03)",
  border: `1px solid ${THEME.divider}`,
}));

/* =========================================================
   COMPONENT
   ========================================================= */
const Package = () => {
  const [packages, setPackages] = useState([]);

  const [packageName, setPackageName] = useState("");
  const [packageDetails, setPackageDetails] = useState("");
  const [packagePricePerHead, setPackagePricePerHead] = useState("");
  const [packageDuration, setPackageDuration] = useState("");
  const [packagePhoto, setPackagePhoto] = useState(null);

  const [editId, setEditId] = useState(null);
  const [oldPhoto, setOldPhoto] = useState("");

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [packageToDelete, setPackageToDelete] = useState(null);

  const [openViewModal, setOpenViewModal] = useState(false);
  const [viewPackage, setViewPackage] = useState(null);

  const [openPhotoModal, setOpenPhotoModal] = useState(false);
  const [photoUrl, setPhotoUrl] = useState("");

  const [openDetailsModal, setOpenDetailsModal] = useState(false);
  const [detailsTitle, setDetailsTitle] = useState("");
  const [detailsText, setDetailsText] = useState("");

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const loadPackages = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/package`);
      setPackages(res.data.data || []);
    } catch (err) {
      console.error(err);
      showSnackbar("Failed to load packages", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPackages();
  }, []);

  const clearForm = () => {
    setPackageName("");
    setPackageDetails("");
    setPackagePricePerHead("");
    setPackageDuration("");
    setPackagePhoto(null);
    setEditId(null);
    setOldPhoto("");
    setShowForm(false);
  };

  const openCreateForm = () => {
    setPackageName("");
    setPackageDetails("");
    setPackagePricePerHead("");
    setPackageDuration("");
    setPackagePhoto(null);
    setEditId(null);
    setOldPhoto("");
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFilePick = (e) => {
    const file = e.target.files?.[0] || null;
    setPackagePhoto(file);
  };

  const handleEdit = (pkg) => {
    setEditId(pkg.packageId);
    setPackageName(pkg.packageName || "");
    setPackageDetails(pkg.packageDetails || "");
    setPackagePricePerHead(pkg.packagePricePerHead || "");
    setPackageDuration(pkg.packageDuration || "");
    setOldPhoto(pkg.packagePhoto || "");
    setPackagePhoto(null);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenView = (pkg) => {
    setViewPackage(pkg);
    setOpenViewModal(true);
  };

  const handleOpenDetails = (title, text) => {
    setDetailsTitle(title);
    setDetailsText(text || "No details available");
    setOpenDetailsModal(true);
  };

  const handleOpenPhoto = (url) => {
    setPhotoUrl(url);
    setOpenPhotoModal(true);
  };

  const askDelete = (pkg) => {
    setPackageToDelete(pkg);
    setOpenDeleteDialog(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!packageName.trim()) return showSnackbar("Enter package name", "error");
    if (!packageDetails.trim()) return showSnackbar("Enter package details", "error");
    if (!packagePricePerHead.trim()) return showSnackbar("Enter package price", "error");
    if (!packageDuration.trim()) return showSnackbar("Enter package duration", "error");

    try {
      const formData = new FormData();
      formData.append("packageName", packageName);
      formData.append("packageDetails", packageDetails);
      formData.append("packagePricePerHead", packagePricePerHead);
      formData.append("packageDuration", packageDuration);

      if (editId) {
        if (packagePhoto) formData.append("packagePhoto", packagePhoto);

        await axios.put(`${API}/package/${editId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        showSnackbar("Package updated successfully!");
      } else {
        if (!packagePhoto) return showSnackbar("Please select package photo", "error");

        formData.append("packagePhoto", packagePhoto);

        await axios.post(`${API}/package`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        showSnackbar("Package created successfully!");
      }

      clearForm();
      loadPackages();
    } catch (err) {
      console.error(err);
      showSnackbar(err?.response?.data?.message || "Something went wrong", "error");
    }
  };

  const confirmDelete = async () => {
    if (!packageToDelete) return;

    try {
      await axios.delete(`${API}/package/${packageToDelete.packageId}`);
      showSnackbar("Package deleted successfully!");
      loadPackages();
    } catch (err) {
      console.error(err);
      showSnackbar("Delete failed", "error");
    } finally {
      setOpenDeleteDialog(false);
      setPackageToDelete(null);
    }
  };

  const filteredPackages = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return packages;

    return packages.filter((pkg) => {
      const name = (pkg.packageName || "").toLowerCase();
      const details = (pkg.packageDetails || "").toLowerCase();
      const price = String(pkg.packagePricePerHead || "").toLowerCase();
      const duration = (pkg.packageDuration || "").toLowerCase();
      const status = String(pkg.packageStatus || "").toLowerCase();

      return (
        name.includes(term) ||
        details.includes(term) ||
        price.includes(term) ||
        duration.includes(term) ||
        status.includes(term)
      );
    });
  }, [packages, searchTerm]);

  const fileLabel = useMemo(() => {
    if (packagePhoto?.name) return packagePhoto.name;
    if (editId && oldPhoto) return "Keep existing photo (optional)";
    return "Choose photo...";
  }, [packagePhoto, editId, oldPhoto]);

  const renderShortText = (text, limit = 120) => {
    if (!text) return "—";
    if (text.length <= limit) return text;
    return `${text.slice(0, limit)}...`;
  };

  return (
    <PageWrap>
      <ContentWrap>
        <HeroSection>
          <TitleGroup>
            <TitleBadge>
              <GridView sx={{ fontSize: "1rem", color: THEME.muted }} />
              <TitleBadgeText>Administration</TitleBadgeText>
            </TitleBadge>
            <Title>Package Management</Title>
            <SubTitle>
              Manage package details, pricing, duration, photo and related modules
            </SubTitle>
          </TitleGroup>

          <PrimaryBtn
            startIcon={showForm ? <ExpandLess /> : <Add />}
            onClick={() => {
              if (showForm) setShowForm(false);
              else openCreateForm();
            }}
          >
            {showForm ? "Hide Form" : "Add Package"}
          </PrimaryBtn>
        </HeroSection>

        <StatsRow>
          <StatCard>
            <StatIconBox>
              <Inventory2 sx={{ color: THEME.text, fontSize: "1.15rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{packages.length}</StatValue>
              <StatLabel>Total Packages</StatLabel>
            </Box>
          </StatCard>

          <StatCard>
            <StatIconBox>
              <Search sx={{ color: THEME.text, fontSize: "1.15rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{filteredPackages.length}</StatValue>
              <StatLabel>Showing</StatLabel>
            </Box>
          </StatCard>
        </StatsRow>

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
                  {editId ? "Edit Package" : "Create Package"}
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
                onClick={clearForm}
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

            <FormBody component="form" onSubmit={handleSubmit}>
              <StyledInput
                size="small"
                label="Package Name"
                placeholder="Enter package name..."
                value={packageName}
                onChange={(e) => setPackageName(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Inventory2 sx={{ color: THEME.muted, fontSize: "1.05rem" }} />
                    </InputAdornment>
                  ),
                }}
              />

              <StyledInput
                size="small"
                label="Price Per Head"
                placeholder="Enter package price..."
                value={packagePricePerHead}
                onChange={(e) => setPackagePricePerHead(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CurrencyRupee sx={{ color: THEME.muted, fontSize: "1.05rem" }} />
                    </InputAdornment>
                  ),
                }}
              />

              <StyledInput
                size="small"
                label="Duration"
                placeholder="Enter package duration..."
                value={packageDuration}
                onChange={(e) => setPackageDuration(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Schedule sx={{ color: THEME.muted, fontSize: "1.05rem" }} />
                    </InputAdornment>
                  ),
                }}
              />

              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <UploadBtn component="label" startIcon={<PhotoCamera />}>
                  {fileLabel}
                  <input hidden type="file" accept="image/*" onChange={handleFilePick} />
                </UploadBtn>

                {editId && oldPhoto && (
                  <TinyBtn
                    sx={{ width: "fit-content" }}
                    onClick={() => handleOpenPhoto(`${API}${oldPhoto}`)}
                  >
                    View Current Photo
                  </TinyBtn>
                )}
              </Box>

              <Box sx={{ gridColumn: "1 / -1" }}>
                <StyledInput
                  fullWidth
                  size="small"
                  multiline
                  minRows={4}
                  label="Package Details"
                  placeholder="Enter package details..."
                  value={packageDetails}
                  onChange={(e) => setPackageDetails(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment
                        position="start"
                        sx={{ alignSelf: "flex-start", mt: 1.2 }}
                      >
                        <Notes sx={{ color: THEME.muted, fontSize: "1.05rem" }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>

              <Box
                sx={{
                  gridColumn: "1 / -1",
                  display: "flex",
                  gap: 1,
                  flexWrap: "wrap",
                }}
              >
                <PrimaryBtn
                  type="submit"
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
                    onClick={clearForm}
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

        <SearchWrap>
          <SearchField
            placeholder="Search package by name, details, price, duration or status..."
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
                  <IconButton
                    size="small"
                    onClick={() => setSearchTerm("")}
                    sx={{ color: THEME.muted }}
                  >
                    <Close fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </SearchWrap>

        <SectionWrap>
          <SectionHeader>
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
                Package Records
              </Typography>
            </Box>

            <Chip
              label={`${filteredPackages.length} of ${packages.length}`}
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
          </SectionHeader>

          {loading ? (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                py: 9,
                gap: 2,
              }}
            >
              <CircularProgress size={52} thickness={3} sx={{ color: THEME.primary }} />
              <Typography sx={{ color: THEME.muted, fontWeight: 800 }}>
                Loading packages...
              </Typography>
            </Box>
          ) : filteredPackages.length === 0 ? (
            <EmptyState>No packages found</EmptyState>
          ) : (
            <CardsGrid>
              {filteredPackages.map((pkg) => (
                <PackageCard key={pkg.packageId}>
                  <CardTop>
                    <CardImage
                      src={`${API}${pkg.packagePhoto}`}
                      alt={pkg.packageName}
                      onClick={() => handleOpenPhoto(`${API}${pkg.packagePhoto}`)}
                    />

                    <Box>
                      <CardTitle>{pkg.packageName}</CardTitle>

                      <MetaRow>
                        <MetaChip>
                          <CurrencyRupee sx={{ fontSize: 16, color: THEME.muted }} />
                          {pkg.packagePricePerHead}
                        </MetaChip>

                        <MetaChip>
                          <Schedule sx={{ fontSize: 16, color: THEME.muted }} />
                          {pkg.packageDuration}
                        </MetaChip>

                        <StatusChip
                          statusvalue={pkg.packageStatus}
                          label={
                            String(pkg.packageStatus).toLowerCase() === "1" ||
                            String(pkg.packageStatus).toLowerCase() === "active"
                              ? "Active"
                              : String(pkg.packageStatus || "Pending")
                          }
                          size="small"
                        />
                      </MetaRow>

                      <TopActionRow>
                        <TinyBtn
                          startIcon={<RemoveRedEye sx={{ fontSize: 16 }} />}
                          onClick={() => handleOpenView(pkg)}
                        >
                          View Package
                        </TinyBtn>

                        <Box sx={{ display: "flex", gap: 1 }}>
                          <ActionIconBtn variant="edit" onClick={() => handleEdit(pkg)}>
                            <Edit sx={{ fontSize: "0.95rem" }} />
                          </ActionIconBtn>
                          <ActionIconBtn variant="delete" onClick={() => askDelete(pkg)}>
                            <Delete sx={{ fontSize: "0.95rem" }} />
                          </ActionIconBtn>
                        </Box>
                      </TopActionRow>
                    </Box>
                  </CardTop>

                  <CardBody>
                    <CardLabel>Package Details</CardLabel>
                    <CardText>{renderShortText(pkg.packageDetails, 140)}</CardText>

                    {pkg.packageDetails?.length > 140 && (
                      <Box sx={{ mt: 1.5 }}>
                        <TinyBtn
                          onClick={() => handleOpenDetails(pkg.packageName, pkg.packageDetails)}
                        >
                          View More
                        </TinyBtn>
                      </Box>
                    )}
                  </CardBody>

                  <CardActionsWrap>
                    <ActionLink to={`/admin/packloc/${pkg.packageId}`}>
                      <Place sx={{ fontSize: 18 }} />
                      Add Locations
                    </ActionLink>

                    <ActionLink to={`/admin/pacgallery/${pkg.packageId}`}>
                      <Collections sx={{ fontSize: 18 }} />
                      Add Gallery
                    </ActionLink>

                    <ActionLink to={`/admin/accomadation/${pkg.packageId}`}>
                      <Hotel sx={{ fontSize: 18 }} />
                      Add Accommodation
                    </ActionLink>

                    <ActionLink to={`/admin/activity/${pkg.packageId}`}>
                      <LocalActivity sx={{ fontSize: 18 }} />
                      Add Activity
                    </ActionLink>
                  </CardActionsWrap>
                </PackageCard>
              ))}
            </CardsGrid>
          )}
        </SectionWrap>
      </ContentWrap>

      {/* DELETE MODAL */}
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
            Delete Package
          </DialogTitle>
        </Box>

        <DialogContent sx={{ pt: 2.2, pb: 1 }}>
          <DialogContentText
            sx={{
              color: THEME.muted,
              fontSize: "0.95rem",
              lineHeight: 1.7,
              fontWeight: 600,
            }}
          >
            Are you sure you want to delete{" "}
            <strong style={{ color: THEME.text, fontWeight: 950 }}>
              "{packageToDelete?.packageName}"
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

      {/* VIEW PACKAGE MODAL */}
      <Dialog
        open={openViewModal}
        onClose={() => setOpenViewModal(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            background: THEME.surface,
            borderRadius: "20px",
            border: `1px solid ${THEME.divider}`,
            color: THEME.text,
            overflow: "hidden",
          },
        }}
      >
        <Box
          sx={{
            px: 2.5,
            py: 2,
            borderBottom: `1px solid ${THEME.divider}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "rgba(255,255,255,0.02)",
          }}
        >
          <Typography sx={{ fontWeight: 900, fontSize: "1.1rem", color: THEME.text }}>
            Package Details
          </Typography>
          <IconButton onClick={() => setOpenViewModal(false)} sx={{ color: THEME.text }}>
            <Close />
          </IconButton>
        </Box>

        <DialogContent sx={{ p: 3 }}>
          {viewPackage && (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "320px 1fr" },
                gap: 2,
              }}
            >
              <InfoCard>
                <Typography sx={{ color: THEME.muted, fontWeight: 800, mb: 1 }}>
                  Package Photo
                </Typography>
                <Box
                  component="img"
                  src={`${API}${viewPackage.packagePhoto}`}
                  alt={viewPackage.packageName}
                  sx={{
                    width: "100%",
                    height: 240,
                    objectFit: "cover",
                    borderRadius: 3,
                    border: `1px solid ${THEME.divider}`,
                  }}
                />
                <Box sx={{ mt: 1.5 }}>
                  <TinyBtn onClick={() => handleOpenPhoto(`${API}${viewPackage.packagePhoto}`)}>
                    Open Full Image
                  </TinyBtn>
                </Box>
              </InfoCard>

              <InfoCard>
                <Typography sx={{ fontWeight: 950, fontSize: "1.3rem", color: THEME.text, mb: 2 }}>
                  {viewPackage.packageName}
                </Typography>

                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
                  <StatusChip
                    statusvalue={viewPackage.packageStatus}
                    label={
                      String(viewPackage.packageStatus).toLowerCase() === "1" ||
                      String(viewPackage.packageStatus).toLowerCase() === "active"
                        ? "Active"
                        : String(viewPackage.packageStatus || "Pending")
                    }
                    size="small"
                  />
                  <Chip
                    icon={<CurrencyRupee sx={{ color: `${THEME.text} !important` }} />}
                    label={`Price / Head: ${viewPackage.packagePricePerHead}`}
                    sx={{
                      background: "rgba(255,255,255,0.04)",
                      color: THEME.text,
                      border: `1px solid ${THEME.divider}`,
                      fontWeight: 800,
                    }}
                  />
                  <Chip
                    icon={<Schedule sx={{ color: `${THEME.text} !important` }} />}
                    label={`Duration: ${viewPackage.packageDuration}`}
                    sx={{
                      background: "rgba(255,255,255,0.04)",
                      color: THEME.text,
                      border: `1px solid ${THEME.divider}`,
                      fontWeight: 800,
                    }}
                  />
                </Box>

                <Typography sx={{ color: THEME.muted, fontWeight: 800, mb: 1 }}>
                  Full Details
                </Typography>
                <Typography
                  sx={{
                    color: THEME.text,
                    lineHeight: 1.8,
                    fontSize: "0.95rem",
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {viewPackage.packageDetails || "No details available"}
                </Typography>
              </InfoCard>
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 2.5, borderTop: `1px solid ${THEME.divider}` }}>
          <GhostBtn onClick={() => setOpenViewModal(false)}>Close</GhostBtn>
        </DialogActions>
      </Dialog>

      {/* DETAILS MODAL */}
      <Dialog
        open={openDetailsModal}
        onClose={() => setOpenDetailsModal(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            background: THEME.surface,
            borderRadius: "18px",
            border: `1px solid ${THEME.divider}`,
            color: THEME.text,
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 900, color: THEME.text }}>
          {detailsTitle || "Package Details"}
        </DialogTitle>
        <DialogContent>
          <Typography
            sx={{
              color: THEME.text,
              lineHeight: 1.8,
              whiteSpace: "pre-wrap",
              fontSize: "0.95rem",
            }}
          >
            {detailsText}
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <GhostBtn onClick={() => setOpenDetailsModal(false)}>Close</GhostBtn>
        </DialogActions>
      </Dialog>

      {/* PHOTO MODAL */}
      <Dialog
        open={openPhotoModal}
        onClose={() => setOpenPhotoModal(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            background: THEME.surface,
            borderRadius: "18px",
            border: `1px solid ${THEME.divider}`,
            overflow: "hidden",
          },
        }}
      >
        <Box
          sx={{
            px: 2.5,
            py: 2,
            borderBottom: `1px solid ${THEME.divider}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "rgba(255,255,255,0.02)",
          }}
        >
          <Typography sx={{ fontWeight: 900, color: THEME.text }}>
            Package Photo Preview
          </Typography>
          <IconButton onClick={() => setOpenPhotoModal(false)} sx={{ color: THEME.text }}>
            <Close />
          </IconButton>
        </Box>

        <DialogContent sx={{ p: 2.5 }}>
          <Box
            component="img"
            src={photoUrl}
            alt="Package Preview"
            sx={{
              width: "100%",
              maxHeight: "70vh",
              objectFit: "contain",
              borderRadius: 3,
              background: "#0a1020",
              border: `1px solid ${THEME.divider}`,
            }}
          />
        </DialogContent>
      </Dialog>

      {/* SNACKBAR */}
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

export default Package;