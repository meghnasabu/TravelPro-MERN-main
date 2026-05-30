// Country.jsx (FULL) — Standard, Natural Admin Look
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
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
} from "@mui/material";
import { styled, keyframes } from "@mui/material/styles";
import {
  Add,
  Close,
  Delete,
  Edit,
  ExpandLess,
  Public,
  Save,
  Search,
  GridView,
  TuneRounded,
} from "@mui/icons-material";

const API = "http://localhost:5000";

/* =========================================================
   COMMON THEME (single source of truth for colors)
   ✅ You can copy this THEME object to all pages
   ========================================================= */
const THEME = {
  bg: "#0B1220", // page background
  surface: "#111B2E", // cards
  surface2: "#0E1728", // toolbars / pagination bg
  divider: "rgba(255,255,255,0.10)",

  text: "rgba(255,255,255,0.92)",
  muted: "rgba(255,255,255,0.65)",

  // 1 calm accent (professional)
  primary: "#6D5EF6",
  primaryHover: "#5B4EF0",
  primaryLight: "rgba(109,94,246,0.16)",

  danger: "#EF4444",
  dangerHover: "#DC2626",
  dangerLight: "rgba(239,68,68,0.14)",

  success: "#22C55E",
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

/* ───────────────────────── Layout ───────────────────────── */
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

/* ───────────────────────── Header ───────────────────────── */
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

const HeaderActions = styled(Box)(() => ({
  display: "flex",
  gap: 10,
  alignItems: "center",
  flexWrap: "wrap",
}));

/* ───────────────────────── Stats ───────────────────────── */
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

/* ───────────────────────── Buttons ───────────────────────── */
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

/* ───────────────────────── Form Panel ───────────────────────── */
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
  "& input": { color: THEME.text },
}));

/* ───────────────────────── Search ───────────────────────── */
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

/* ───────────────────────── Table ───────────────────────── */
const TableWrap = styled(Paper)(() => ({
  background: THEME.surface,
  borderRadius: 18,
  boxShadow: THEME.shadowXl,
  overflow: "hidden",
  border: `1px solid ${THEME.divider}`,
  animation: `${fadeSlideUp} 0.4s 0.15s ease both`,
}));

const StyledTableHead = styled(TableHead)(() => ({
  "& tr": {
    background: THEME.surface2,
  },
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
  "&:hover": {
    background: "rgba(109,94,246,0.10)",
  },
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

/* ───────────────────────── Component ───────────────────────── */
const Country = () => {
  const [countryName, setCountryName] = useState("");
  const [countries, setCountries] = useState([]);
  const [editId, setEditId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [countryToDelete, setCountryToDelete] = useState(null);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnackbar = (message, severity = "success") =>
    setSnackbar({ open: true, message, severity });

  const handleCloseSnackbar = () =>
    setSnackbar((s) => ({ ...s, open: false }));

  const loadCountries = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/country`);
      setCountries(res.data.data || []);
    } catch (err) {
      console.error(err);
      showSnackbar("Failed to load countries", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCountries();
  }, []);

  useEffect(() => setPage(0), [searchTerm]);

  const clear = () => {
    setCountryName("");
    setEditId(null);
    setShowForm(false);
  };

  const handleSubmit = async () => {
    if (!countryName.trim()) {
      showSnackbar("Please enter a country name", "error");
      return;
    }

    try {
      if (editId) {
        await axios.put(`${API}/country/${editId}`, { countryName });
        showSnackbar("Country updated successfully!");
      } else {
        await axios.post(`${API}/country`, { countryName });
        showSnackbar("Country created successfully!");
      }
      setCountryName("");
      setEditId(null);
      setShowForm(false);
      loadCountries();
    } catch (err) {
      console.error(err);
      showSnackbar("Something went wrong", "error");
    }
  };

  const handleEdit = (c) => {
    setEditId(c.countryId);
    setCountryName(c.countryName);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const askDelete = (c) => {
    setCountryToDelete(c);
    setOpenDeleteDialog(true);
  };

  const confirmDelete = async () => {
    if (!countryToDelete) return;
    try {
      await axios.delete(`${API}/country/${countryToDelete.countryId}`);
      showSnackbar("Country deleted successfully!");
      loadCountries();
    } catch (err) {
      console.error(err);
      showSnackbar("Failed to delete country", "error");
    } finally {
      setOpenDeleteDialog(false);
      setCountryToDelete(null);
    }
  };

  const filteredCountries = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return term
      ? countries.filter((c) => (c.countryName || "").toLowerCase().includes(term))
      : countries;
  }, [countries, searchTerm]);

  const paginatedCountries = useMemo(
    () =>
      filteredCountries.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [filteredCountries, page, rowsPerPage]
  );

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
            <Title>Country Management</Title>
            <SubTitle>Organize, manage and monitor your country data</SubTitle>
          </TitleGroup>

          <HeaderActions>
            <PrimaryBtn
              startIcon={showForm ? <ExpandLess /> : <Add />}
              onClick={() => {
                setShowForm(!showForm);
                if (!showForm) {
                  setEditId(null);
                  setCountryName("");
                }
              }}
            >
              {showForm ? "Hide Form" : "Add Country"}
            </PrimaryBtn>
          </HeaderActions>
        </HeroSection>

        {/* Stats */}
        <StatsRow>
          <StatCard>
            <StatIconBox>
              <Public sx={{ color: THEME.text, fontSize: "1.15rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{countries.length}</StatValue>
              <StatLabel>Total Countries</StatLabel>
            </Box>
          </StatCard>

          <StatCard>
            <StatIconBox>
              <Search sx={{ color: THEME.text, fontSize: "1.15rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{filteredCountries.length}</StatValue>
              <StatLabel>Showing</StatLabel>
            </Box>
          </StatCard>
        </StatsRow>

        {/* Form Panel */}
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
                  {editId ? "Edit Country" : "Create New Country"}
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
              <StyledInput
                size="small"
                label="Country Name"
                placeholder="Enter country name..."
                value={countryName}
                onChange={(e) => setCountryName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Public sx={{ color: THEME.muted, fontSize: "1.05rem" }} />
                    </InputAdornment>
                  ),
                }}
              />

              <Box sx={{ display: "flex", gap: 8 }}>
                <PrimaryBtn
                  onClick={handleSubmit}
                  startIcon={editId ? <Save /> : <Add />}
                  sx={{
                    minWidth: 120,
                    ...(editId && {
                      background: THEME.success,
                      boxShadow: "0 10px 22px rgba(34,197,94,0.20)",
                      "&:hover": { background: "#16A34A" },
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
            placeholder="Search countries by name..."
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
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "14px 18px",
              borderBottom: `1px solid ${THEME.divider}`,
              background: "rgba(255,255,255,0.02)",
            }}
          >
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
                Country Records
              </Typography>
            </Box>

            <Chip
              label={`${filteredCountries.length} of ${countries.length}`}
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
          </Box>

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
              <CircularProgress
                size={52}
                thickness={3}
                sx={{ color: THEME.primary, "& .MuiCircularProgress-circle": { strokeLinecap: "round" } }}
              />
              <Typography sx={{ color: THEME.muted, fontWeight: 800 }}>
                Loading countries...
              </Typography>
            </Box>
          ) : (
            <>
              <TableContainer>
                <Table sx={{ width: "100%", tableLayout: "fixed" }}>
                  <StyledTableHead>
                    <TableRow>
                      <TableCell width="90" align="center">#</TableCell>
                      <TableCell>Country Name</TableCell>
                      <TableCell width="140" align="center">Actions</TableCell>
                    </TableRow>
                  </StyledTableHead>

                  <TableBody>
                    {paginatedCountries.length === 0 ? (
                      <TableRow>
                        <Cell colSpan={3} align="center">
                          <Box sx={{ py: 6, color: THEME.muted, fontWeight: 800 }}>
                            No countries found
                          </Box>
                        </Cell>
                      </TableRow>
                    ) : (
                      paginatedCountries.map((c, index) => (
                        <StyledRow key={c.countryId} idx={index}>
                          <Cell align="center">
                            <IDPill>{page * rowsPerPage + index + 1}</IDPill>
                          </Cell>

                          <Cell>
                            <NameBadge>
                              <Public sx={{ fontSize: "1rem", color: THEME.muted }} />
                              {c.countryName}
                            </NameBadge>
                          </Cell>

                          <Cell align="center">
                            <Box sx={{ display: "flex", gap: 8, justifyContent: "center" }}>
                              <Tooltip title="Edit Country" arrow>
                                <ActionBtn variant="edit" onClick={() => handleEdit(c)}>
                                  <Edit sx={{ fontSize: "0.95rem" }} />
                                </ActionBtn>
                              </Tooltip>
                              <Tooltip title="Delete Country" arrow>
                                <ActionBtn variant="delete" onClick={() => askDelete(c)}>
                                  <Delete sx={{ fontSize: "0.95rem" }} />
                                </ActionBtn>
                              </Tooltip>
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
                  count={filteredCountries.length}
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
            Delete Country
          </DialogTitle>
        </Box>

        <DialogContent sx={{ pt: 2.2, pb: 1 }}>
          <DialogContentText sx={{ color: THEME.muted, fontSize: "0.95rem", lineHeight: 1.7, fontWeight: 600 }}>
            Are you sure you want to delete{" "}
            <strong style={{ color: THEME.text, fontWeight: 950 }}>
              "{countryToDelete?.countryName}"
            </strong>
            ? This action cannot be undone.
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ p: 2, gap: 1 }}>
          <GhostBtn onClick={() => setOpenDeleteDialog(false)}>
            Cancel
          </GhostBtn>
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

export default Country;