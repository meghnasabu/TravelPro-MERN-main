// Gallery.jsx (FULL) ✅ Same UI + SAME COLORS as your Country/City/Location (purple/blue theme)
// - Upload gallery file for a location
// - List gallery files
// - Delete gallery file
// - Shows thumbnails (image) + View link
// Route: /admin/gallery/:locationId

import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Chip,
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
  GridView,
  TuneRounded,
  PhotoCamera,
  Collections,
  ArrowBack,
  Search,
} from "@mui/icons-material";

const API = "http://localhost:5000";

/* ===== SAME THEME AS YOUR Country.jsx ===== */
const THEME = {
  bg: "#0B1220",
  surface: "#0F1B2D",
  surface2: "#0C1626",
  divider: "rgba(255,255,255,0.10)",
  text: "#EAF0FF",
  muted: "rgba(234,240,255,0.72)",
  primary: "#7C5CFC",
  primary2: "#5B8CFF",
  primaryLight: "rgba(124,92,252,0.18)",
  danger: "#FF4D6D",
  dangerLight: "rgba(255,77,109,0.16)",
  success: "#2DD4BF",
  successLight: "rgba(45,212,191,0.14)",
  shadowSm: "0 8px 18px rgba(0,0,0,0.25)",
  shadowLg: "0 18px 44px rgba(0,0,0,0.42)",
  shadowXl: "0 24px 70px rgba(0,0,0,0.55)",
};

/* ── Animations ── */
const fadeSlideUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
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
    background: `radial-gradient(ellipse 80% 50% at 50% -10%, ${THEME.primaryLight} 0%, transparent 70%)`,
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

/* ── Hero Header ── */
const HeroSection = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 16,
  flexWrap: "wrap",
  marginBottom: 18,
  animation: `${fadeSlideUp} 0.5s ease both`,
}));

const TitleGroup = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: 6,
}));

const TitleBadge = styled(Box)(() => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  background: THEME.primaryLight,
  border: `1.5px solid ${THEME.primary}`,
  borderRadius: "100px",
  padding: "3px 12px",
  width: "fit-content",
  marginBottom: 4,
}));

const TitleBadgeText = styled(Typography)(() => ({
  fontSize: "0.72rem",
  fontWeight: 900,
  letterSpacing: "1.5px",
  textTransform: "uppercase",
  color: THEME.text,
}));

const Title = styled(Typography)(() => ({
  fontWeight: 950,
  letterSpacing: "-1px",
  fontSize: "2.1rem",
  lineHeight: 1.1,
  background: `linear-gradient(135deg, ${THEME.primary} 0%, ${THEME.primary2} 100%)`,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
}));

const SubTitle = styled(Typography)(() => ({
  color: THEME.muted,
  fontWeight: 600,
  fontSize: "0.9rem",
}));

const HeaderActions = styled(Box)(() => ({
  display: "flex",
  gap: 10,
  alignItems: "center",
  flexWrap: "wrap",
}));

/* ── Buttons ── */
const PrimaryBtn = styled(Button)(() => ({
  borderRadius: "14px",
  fontWeight: 900,
  textTransform: "none",
  padding: "9px 18px",
  fontSize: "0.92rem",
  background: `linear-gradient(135deg, ${THEME.primary} 0%, ${THEME.primary2} 100%)`,
  color: "#fff",
  boxShadow: "0 14px 32px rgba(124,92,252,0.25)",
  transition: "all 0.22s ease",
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: "0 18px 40px rgba(124,92,252,0.32)",
  },
  "&:active": { transform: "translateY(0)" },
}));

const GhostBtn = styled(Button)(() => ({
  borderRadius: "14px",
  fontWeight: 900,
  textTransform: "none",
  padding: "9px 18px",
  fontSize: "0.92rem",
  color: THEME.text,
  border: `1.5px solid ${THEME.divider}`,
}));

/* ── Panels ── */
const Panel = styled(Paper)(() => ({
  borderRadius: "20px",
  background: THEME.surface,
  border: `1.5px solid ${THEME.divider}`,
  boxShadow: THEME.shadowLg,
  overflow: "hidden",
  marginBottom: 16,
  animation: `${fadeSlideUp} 0.35s ease both`,
}));

const PanelHeader = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "16px 20px",
  background: `linear-gradient(135deg, rgba(124,92,252,0.22) 0%, rgba(91,140,255,0.18) 100%)`,
  borderBottom: `1px solid ${THEME.divider}`,
}));

const PanelBody = styled(Box)(() => ({
  padding: "18px 20px",
  display: "flex",
  gap: 12,
  alignItems: "center",
  flexWrap: "wrap",
}));

const UploadBtn = styled(Button)(() => ({
  borderRadius: 14,
  fontWeight: 900,
  textTransform: "none",
  padding: "11px 14px",
  background: THEME.surface2,
  border: `1.5px dashed rgba(124,92,252,0.65)`,
  color: THEME.text,
  minWidth: 320,
  justifyContent: "flex-start",
  "&:hover": { background: "rgba(124,92,252,0.10)" },
}));

/* ── Search ── */
const SearchWrap = styled(Box)(() => ({
  display: "flex",
  gap: 10,
  marginBottom: 16,
  animation: `${fadeSlideUp} 0.5s 0.2s ease both`,
}));

const SearchField = styled(TextField)(() => ({
  flex: 1,
  "& .MuiOutlinedInput-root": {
    borderRadius: "16px",
    background: THEME.surface,
    fontSize: "0.95rem",
    fontWeight: 700,
    minHeight: 46,
    boxShadow: THEME.shadowSm,
    color: THEME.text,
    "&:hover": { boxShadow: THEME.shadowLg },
    "&.Mui-focused": { boxShadow: `0 0 0 3px ${THEME.primaryLight}, ${THEME.shadowSm}` },
    "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: THEME.primary },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: THEME.primary2, borderWidth: "2px" },
  },
  "& .MuiOutlinedInput-notchedOutline": { borderColor: THEME.divider, borderWidth: "1.5px" },
  "& input": { color: THEME.text },
}));

/* ── Table ── */
const TableWrap = styled(Paper)(() => ({
  background: THEME.surface,
  borderRadius: "20px",
  boxShadow: THEME.shadowXl,
  overflow: "hidden",
  border: `1px solid ${THEME.divider}`,
  animation: `${fadeSlideUp} 0.5s 0.3s ease both`,
}));

const TableToolbar = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "14px 18px",
  borderBottom: `1px solid ${THEME.divider}`,
}));

const StyledTableHead = styled(TableHead)(() => ({
  "& tr": { background: `linear-gradient(135deg, ${THEME.primary} 0%, ${THEME.primary2} 100%)` },
  "& th": {
    color: "#fff",
    fontWeight: 900,
    fontSize: "0.78rem",
    letterSpacing: "1px",
    textTransform: "uppercase",
    padding: "14px 18px",
    borderBottom: "none",
  },
}));

const StyledRow = styled(TableRow)(({ idx }) => ({
  background: idx % 2 === 0 ? "transparent" : "rgba(255,255,255,0.03)",
  transition: "all 0.2s ease",
  "&:hover": { background: THEME.primaryLight, "& td": { borderColor: "transparent" } },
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
  borderRadius: "8px",
  background: `linear-gradient(135deg, ${THEME.primary} 0%, ${THEME.primary2} 100%)`,
  color: "#fff",
  fontWeight: 900,
  fontSize: "0.78rem",
  padding: "0 10px",
}));

const ActionBtn = styled(IconButton)(({ variant }) => {
  const isDelete = variant === "delete";
  return {
    width: 36,
    height: 36,
    borderRadius: "10px",
    background: isDelete ? THEME.dangerLight : THEME.successLight,
    color: isDelete ? THEME.danger : THEME.success,
    border: `1.5px solid ${isDelete ? THEME.danger : THEME.success}`,
    opacity: 0.9,
    transition: "all 0.2s ease",
    "&:hover": {
      opacity: 1,
      transform: "translateY(-2px)",
      boxShadow: isDelete
        ? "0 10px 18px rgba(255,77,109,0.20)"
        : "0 10px 18px rgba(45,212,191,0.18)",
    },
  };
});

const ImgThumb = styled("img")(() => ({
  width: 54,
  height: 54,
  borderRadius: 14,
  objectFit: "cover",
  border: `1px solid ${THEME.divider}`,
  boxShadow: THEME.shadowSm,
}));

/* ───────────────────────── Gallery Component ───────────────────────── */
const Gallery = () => {
  const { locationId } = useParams();
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [list, setList] = useState([]);

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [fileToDelete, setFileToDelete] = useState(null);

  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const showSnackbar = (message, severity = "success") => setSnackbar({ open: true, message, severity });
  const handleCloseSnackbar = () => setSnackbar((s) => ({ ...s, open: false }));

  const load = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/gallery/location/${locationId}`);
      setList(res.data.data || []);
    } catch (err) {
      console.error(err);
      showSnackbar("Failed to load gallery files", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locationId]);

  useEffect(() => setPage(0), [searchTerm]);

  const onPickFile = (e) => {
    const f = e.target.files?.[0] || null;
    setFile(f);
  };

  const upload = async () => {
    if (!file) return showSnackbar("Please select file", "error");
    try {
      const fd = new FormData();
      fd.append("galleryFile", file);

      await axios.post(`${API}/gallery/location/${locationId}`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      showSnackbar("Uploaded successfully!");
      setFile(null);

      // ✅ clear file input value (optional) by re-render trick
      load();
    } catch (err) {
      console.error(err);
      showSnackbar(err?.response?.data?.message || "Upload failed", "error");
    }
  };

  const askDelete = (g) => {
    setFileToDelete(g);
    setOpenDeleteDialog(true);
  };

  const confirmDelete = async () => {
    if (!fileToDelete) return;
    try {
      await axios.delete(`${API}/gallery/${fileToDelete.galleryId}`);
      showSnackbar("Deleted successfully!");
      load();
    } catch (err) {
      console.error(err);
      showSnackbar("Delete failed", "error");
    } finally {
      setOpenDeleteDialog(false);
      setFileToDelete(null);
    }
  };

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return list;
    return list.filter((g) => (g.galleryFile || "").toLowerCase().includes(term));
  }, [list, searchTerm]);

  const paginated = useMemo(
    () => filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [filtered, page, rowsPerPage]
  );

  const fileLabel = useMemo(() => (file?.name ? file.name : "Choose gallery file..."), [file]);

  return (
    <PageWrap>
      <ContentWrap>
        {/* Hero Header */}
        <HeroSection>
          <TitleGroup>
            <TitleBadge>
              <GridView sx={{ fontSize: "0.75rem", color: THEME.primary }} />
              <TitleBadgeText>Administration</TitleBadgeText>
            </TitleBadge>
            <Title>Gallery Management</Title>
            <SubTitle>Upload gallery files for Location ID: {locationId}</SubTitle>
          </TitleGroup>

          <HeaderActions>
            <GhostBtn startIcon={<ArrowBack />} onClick={() => navigate(-1)}>
              Back
            </GhostBtn>
          </HeaderActions>
        </HeroSection>

        {/* Upload Panel */}
        <Panel>
          <PanelHeader>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: "10px",
                  background: `linear-gradient(135deg, ${THEME.primary} 0%, ${THEME.primary2} 100%)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Collections sx={{ color: "#fff", fontSize: "1rem" }} />
              </Box>
              <Typography sx={{ fontWeight: 900, color: THEME.text, fontSize: "1rem" }}>
                Upload Gallery File
              </Typography>
              <Chip
                size="small"
                label="New"
                sx={{
                  height: 22,
                  fontSize: "0.7rem",
                  fontWeight: 900,
                  background: THEME.primaryLight,
                  color: THEME.text,
                  border: `1px solid ${THEME.primary}`,
                }}
              />
            </Box>

            <IconButton
              size="small"
              onClick={() => setFile(null)}
              sx={{
                background: THEME.surface2,
                border: `1px solid ${THEME.divider}`,
                color: THEME.text,
                "&:hover": { background: THEME.dangerLight, color: THEME.danger },
              }}
            >
              <Close fontSize="small" />
            </IconButton>
          </PanelHeader>

          <PanelBody>
            <UploadBtn component="label" startIcon={<PhotoCamera />}>
              {fileLabel}
              <input hidden type="file" onChange={onPickFile} />
            </UploadBtn>

            <PrimaryBtn onClick={upload} startIcon={<Add />} sx={{ minWidth: 160 }}>
              Upload
            </PrimaryBtn>
          </PanelBody>
        </Panel>

        {/* Search */}
        <SearchWrap>
          <SearchField
            placeholder="Search by file path..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: THEME.primary, fontSize: "1.2rem" }} />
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
              <TuneRounded sx={{ color: THEME.primary, fontSize: "1.1rem" }} />
              <Typography
                sx={{
                  fontWeight: 900,
                  fontSize: "0.88rem",
                  color: THEME.muted,
                  textTransform: "uppercase",
                  letterSpacing: "0.8px",
                }}
              >
                Gallery Files
              </Typography>
            </Box>

            <Chip
              label={`${filtered.length} of ${list.length}`}
              size="small"
              sx={{
                height: 26,
                fontWeight: 900,
                fontSize: "0.78rem",
                background: THEME.primaryLight,
                color: THEME.text,
                border: `1.5px solid ${THEME.primary}`,
              }}
            />
          </TableToolbar>

          {loading ? (
            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", py: 9, gap: 2 }}>
              <CircularProgress
                size={56}
                thickness={3}
                sx={{ color: THEME.primary, "& .MuiCircularProgress-circle": { strokeLinecap: "round" } }}
              />
              <Typography sx={{ color: THEME.muted, fontWeight: 800 }}>Loading gallery...</Typography>
            </Box>
          ) : (
            <>
              <TableContainer>
                <Table sx={{ width: "100%", tableLayout: "fixed" }}>
                  <StyledTableHead>
                    <TableRow>
                      <TableCell width="90" align="center">
                        #
                      </TableCell>
                      <TableCell width="120">Preview</TableCell>
                      <TableCell>File</TableCell>
                      <TableCell width="140" align="center">
                        Actions
                      </TableCell>
                    </TableRow>
                  </StyledTableHead>

                  <TableBody>
                    {paginated.length === 0 ? (
                      <TableRow>
                        <Cell colSpan={4} align="center">
                          <Box sx={{ py: 6, color: THEME.muted, fontWeight: 800 }}>No gallery files</Box>
                        </Cell>
                      </TableRow>
                    ) : (
                      paginated.map((g, index) => {
                        const url = `${API}${g.galleryFile}`;
                        const isImage = /\.(png|jpg|jpeg|gif|webp|bmp|svg)$/i.test(g.galleryFile || "");

                        return (
                          <StyledRow key={g.galleryId} idx={index}>
                            <Cell align="center">
                              <IDPill>{page * rowsPerPage + index + 1}</IDPill>
                            </Cell>

                            <Cell>
                              {isImage ? (
                                <ImgThumb src={url} alt="gallery" />
                              ) : (
                                <Box
                                  sx={{
                                    width: 54,
                                    height: 54,
                                    borderRadius: 14,
                                    background: THEME.surface2,
                                    border: `1px solid ${THEME.divider}`,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: THEME.muted,
                                    fontWeight: 900,
                                  }}
                                >
                                  FILE
                                </Box>
                              )}
                            </Cell>

                            <Cell>
                              <Box sx={{ display: "flex", flexDirection: "column", gap: 6 }}>
                                <Typography sx={{ color: THEME.text, fontWeight: 900 }}>Gallery File</Typography>

                                <a
                                  href={url}
                                  target="_blank"
                                  rel="noreferrer"
                                  style={{ color: THEME.primary2, fontWeight: 900, textDecoration: "none" }}
                                >
                                  View
                                </a>

                                <Typography sx={{ color: THEME.muted, fontSize: ".82rem", wordBreak: "break-all" }}>
                                  {g.galleryFile}
                                </Typography>
                              </Box>
                            </Cell>

                            <Cell align="center">
                              <Box sx={{ display: "flex", gap: 8, justifyContent: "center" }}>
                                <Tooltip title="Delete File" arrow>
                                  <ActionBtn variant="delete" onClick={() => askDelete(g)}>
                                    <Delete sx={{ fontSize: "0.95rem" }} />
                                  </ActionBtn>
                                </Tooltip>
                              </Box>
                            </Cell>
                          </StyledRow>
                        );
                      })
                    )}
                  </TableBody>
                </Table>
              </TableContainer>

              <Box sx={{ borderTop: `1px solid ${THEME.divider}`, background: THEME.surface2 }}>
                <TablePagination
                  rowsPerPageOptions={[5, 10, 25, 50]}
                  component="div"
                  count={filtered.length}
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
                      fontWeight: 800,
                      color: THEME.muted,
                      fontSize: "0.85rem",
                    },
                    "& .MuiTablePagination-select": {
                      fontWeight: 900,
                      color: THEME.text,
                      borderRadius: "10px",
                      background: THEME.primaryLight,
                      padding: "4px 8px",
                    },
                    "& .MuiIconButton-root": {
                      color: THEME.text,
                      borderRadius: "10px",
                      "&:hover": { background: THEME.primaryLight },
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
            borderRadius: "20px",
            minWidth: { xs: "90vw", sm: "420px" },
            boxShadow: THEME.shadowXl,
            border: `1.5px solid ${THEME.dangerLight}`,
            overflow: "hidden",
          },
        }}
      >
        <Box
          sx={{
            background: THEME.dangerLight,
            padding: "20px 24px 16px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            borderBottom: `1px solid ${THEME.danger}`,
          }}
        >
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: "12px",
              background: THEME.danger,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Delete sx={{ color: "#fff", fontSize: "1.2rem" }} />
          </Box>
          <DialogTitle sx={{ p: 0, fontWeight: 950, fontSize: "1.15rem", color: THEME.danger }}>
            Delete File
          </DialogTitle>
        </Box>

        <DialogContent sx={{ pt: 2.5, pb: 1 }}>
          <DialogContentText sx={{ color: THEME.muted, fontSize: "0.95rem", lineHeight: 1.7, fontWeight: 600 }}>
            Are you sure you want to delete this gallery file? This action is permanent.
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ p: 2, gap: 1 }}>
          <GhostBtn onClick={() => setOpenDeleteDialog(false)} sx={{ "&:hover": { background: "rgba(255,255,255,0.06)" } }}>
            Cancel
          </GhostBtn>
          <PrimaryBtn
            onClick={confirmDelete}
            startIcon={<Delete />}
            sx={{
              background: `linear-gradient(135deg, ${THEME.danger} 0%, #b61f3a 100%)`,
              boxShadow: "0 14px 32px rgba(255,77,109,0.18)",
              "&:hover": { boxShadow: "0 18px 44px rgba(255,77,109,0.25)" },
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
            fontWeight: 900,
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

export default Gallery;