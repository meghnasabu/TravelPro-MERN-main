import React, { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  Button,
  Chip,
  IconButton,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Tooltip,
  Divider,
} from "@mui/material";
import { styled, keyframes } from "@mui/material/styles";
import {
  ArrowBackRounded,
  CloudUploadRounded,
  Close,
  Delete,
  ImageRounded,
  VisibilityRounded,
  CollectionsRounded,
} from "@mui/icons-material";

const API = "http://localhost:5000";

/* =========================
   COMMON THEME (same style)
   ========================= */
const THEME = {
  bg: "#0A1020",
  surface: "rgba(17, 27, 46, 0.82)",
  surface2: "rgba(14, 23, 40, 0.92)",
  divider: "rgba(255,255,255,0.10)",

  text: "rgba(255,255,255,0.94)",
  muted: "rgba(255,255,255,0.64)",

  primary: "#6D5EF6",
  primaryHover: "#5B4EF0",
  primaryLight: "rgba(109,94,246,0.18)",

  danger: "#EF4444",
  dangerHover: "#DC2626",
  dangerLight: "rgba(239,68,68,0.16)",

  shadowSm: "0 10px 22px rgba(0,0,0,0.25)",
  shadowLg: "0 18px 44px rgba(0,0,0,0.42)",
  shadowXl: "0 28px 70px rgba(0,0,0,0.55)",
};

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
`;

/* ───────── Layout ───────── */
const PageWrap = styled(Box)(() => ({
  padding: "26px 22px",
  marginTop: 70,
  minHeight: "100vh",
  background: THEME.bg,
  position: "relative",
  "&::before": {
    content: '""',
    position: "fixed",
    inset: 0,
    background: `
      radial-gradient(900px 420px at 50% -10%, ${THEME.primaryLight} 0%, transparent 60%),
      radial-gradient(700px 340px at 10% 20%, rgba(45,212,191,0.10) 0%, transparent 55%)
    `,
    opacity: 0.9,
    pointerEvents: "none",
    zIndex: 0,
  },
}));

const ContentWrap = styled(Box)(() => ({
  position: "relative",
  zIndex: 1,
  maxWidth: 1180,
  margin: "0 auto",
}));

const GlassCard = styled(Paper)(() => ({
  background: THEME.surface,
  border: `1px solid ${THEME.divider}`,
  borderRadius: 18,
  boxShadow: THEME.shadowLg,
  backdropFilter: "blur(16px)",
}));

/* ───────── Header ───────── */
const Hero = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  gap: 16,
  alignItems: "flex-start",
  flexWrap: "wrap",
  animation: `${fadeUp} .35s ease both`,
  marginBottom: 16,
}));

const TitleBadge = styled(Box)(() => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  padding: "6px 12px",
  borderRadius: 999,
  background: "rgba(255,255,255,0.04)",
  border: `1px solid ${THEME.divider}`,
  width: "fit-content",
}));

const H1 = styled(Typography)(() => ({
  fontWeight: 950,
  fontSize: "2.05rem",
  letterSpacing: "-0.8px",
  color: THEME.text,
  marginTop: 6,
}));

const Sub = styled(Typography)(() => ({
  color: THEME.muted,
  fontWeight: 650,
  marginTop: 4,
}));

/* ───────── Buttons ───────── */
const PrimaryBtn = styled(Button)(() => ({
  borderRadius: 14,
  fontWeight: 900,
  textTransform: "none",
  padding: "10px 18px",
  background: `linear-gradient(135deg, ${THEME.primary} 0%, #7A6BFF 100%)`,
  boxShadow: "0 16px 34px rgba(109,94,246,0.28)",
  color: "#fff",
  "&:hover": {
    background: `linear-gradient(135deg, ${THEME.primaryHover} 0%, #6A5CFF 100%)`,
    boxShadow: "0 20px 44px rgba(109,94,246,0.34)",
  },
}));

const SoftBtn = styled(Button)(() => ({
  borderRadius: 14,
  fontWeight: 850,
  textTransform: "none",
  padding: "10px 16px",
  color: THEME.text,
  border: `1px solid ${THEME.divider}`,
  background: "rgba(255,255,255,0.03)",
  "&:hover": { background: "rgba(255,255,255,0.07)" },
}));

/* ───────── Upload Card ───────── */
const UploadRow = styled(Box)(() => ({
  display: "flex",
  gap: 12,
  flexWrap: "wrap",
  alignItems: "center",
}));

/* ───────── Gallery Grid ───────── */
const Grid = styled(Box)(() => ({
  display: "grid",
  gridTemplateColumns: "repeat(12, 1fr)",
  gap: 14,
}));

const ItemCard = styled(Box)(() => ({
  gridColumn: "span 3",
  borderRadius: 18,
  border: `1px solid ${THEME.divider}`,
  background: "rgba(255,255,255,0.03)",
  overflow: "hidden",
  boxShadow: THEME.shadowSm,
  transition: "all .16s ease",
  "&:hover": {
    transform: "translateY(-2px)",
    background: "rgba(255,255,255,0.05)",
    boxShadow: THEME.shadowLg,
  },
  "@media (max-width: 1100px)": { gridColumn: "span 4" },
  "@media (max-width: 800px)": { gridColumn: "span 6" },
  "@media (max-width: 520px)": { gridColumn: "span 12" },
}));

const Thumb = styled(Box)(() => ({
  height: 170,
  background: "rgba(255,255,255,0.02)",
  borderBottom: `1px solid ${THEME.divider}`,
  display: "grid",
  placeItems: "center",
}));

const CardActions = styled(Box)(() => ({
  padding: 12,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 10,
}));

const IconAction = styled(IconButton)(({ variant }) => {
  const isDelete = variant === "delete";
  return {
    width: 38,
    height: 38,
    borderRadius: 12,
    border: `1px solid ${THEME.divider}`,
    background: "rgba(255,255,255,0.04)",
    color: isDelete ? THEME.danger : THEME.text,
    transition: "all .15s ease",
    "&:hover": {
      transform: "translateY(-1px)",
      background: isDelete ? THEME.dangerLight : "rgba(255,255,255,0.08)",
      borderColor: isDelete ? "rgba(239,68,68,0.55)" : "rgba(255,255,255,0.18)",
    },
  };
});

const ModalShell = styled(Paper)(() => ({
  background: "linear-gradient(180deg, rgba(15,23,42,0.96) 0%, rgba(11,18,32,0.96) 100%)",
  border: `1px solid ${THEME.divider}`,
  borderRadius: 22,
  boxShadow: THEME.shadowXl,
  overflow: "hidden",
  backdropFilter: "blur(18px)",
}));

export default function PackageGallery() {
  const { packageId } = useParams();

  const [file, setFile] = useState(null);
  const [list, setList] = useState([]);

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewItem, setPreviewItem] = useState(null);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);

  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const showSnackbar = (message, severity = "success") => setSnackbar({ open: true, message, severity });

  const fileRef = useRef(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/gallery/package/${packageId}`);
      setList(res.data.data || []);
    } catch (err) {
      console.error(err);
      showSnackbar("Failed to load gallery", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [packageId]);

  const upload = async () => {
    if (!file) return showSnackbar("Select file", "error");
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("galleryFile", file);

      await axios.post(`${API}/gallery/package/${packageId}`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      showSnackbar("Uploaded");
      setFile(null);
      if (fileRef.current) fileRef.current.value = "";
      load();
    } catch (err) {
      console.error(err);
      showSnackbar(err?.response?.data?.message || "Upload failed", "error");
    } finally {
      setUploading(false);
    }
  };

  const askRemove = (item) => {
    setDeleteItem(item);
    setDeleteOpen(true);
  };

  const remove = async () => {
    if (!deleteItem) return;
    try {
      await axios.delete(`${API}/gallery/${deleteItem.galleryId}`);
      showSnackbar("Deleted");
      load();
    } catch (err) {
      console.error(err);
      showSnackbar("Delete failed", "error");
    } finally {
      setDeleteOpen(false);
      setDeleteItem(null);
    }
  };

  const isImage = (path = "") => {
    const p = path.toLowerCase();
    return p.endsWith(".png") || p.endsWith(".jpg") || p.endsWith(".jpeg") || p.endsWith(".webp") || p.endsWith(".gif");
  };

  const total = useMemo(() => list.length, [list]);

  return (
    <PageWrap>
      <ContentWrap>
        {/* HERO */}
        <Hero>
          <Box>
            <TitleBadge>
              <CollectionsRounded sx={{ color: THEME.muted, fontSize: "1.05rem" }} />
              <Typography sx={{ color: THEME.muted, fontWeight: 950, fontSize: "0.78rem", letterSpacing: "1.2px" }}>
                PACKAGE GALLERY
              </Typography>
            </TitleBadge>
            <H1>Gallery Manager</H1>
            <Sub>Upload images and manage package gallery files</Sub>

           
          </Box>

          <SoftBtn component={Link} to="/admin/pack" startIcon={<ArrowBackRounded />}>
            Back
          </SoftBtn>
        </Hero>

        {/* UPLOAD */}
        <GlassCard sx={{ p: 2, mb: 2 }}>
          <Typography sx={{ color: THEME.text, fontWeight: 950, mb: 1 }}>
            Upload new file
          </Typography>

          <UploadRow>
            <input
              ref={fileRef}
              type="file"
              style={{ display: "none" }}
              id="galleryFile"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
            <label htmlFor="galleryFile">
              <SoftBtn component="span" startIcon={<ImageRounded />}>
                Choose file
              </SoftBtn>
            </label>

            {file ? (
              <Chip
                label={file.name}
                onDelete={() => {
                  setFile(null);
                  if (fileRef.current) fileRef.current.value = "";
                }}
                sx={{
                  color: THEME.text,
                  background: "rgba(255,255,255,0.05)",
                  border: `1px solid ${THEME.divider}`,
                  fontWeight: 800,
                  maxWidth: 420,
                }}
              />
            ) : (
              <Typography sx={{ color: THEME.muted, fontWeight: 700 }}>
                No file selected
              </Typography>
            )}

            <PrimaryBtn
              onClick={upload}
              startIcon={uploading ? null : <CloudUploadRounded />}
              disabled={uploading}
            >
              {uploading ? "Uploading..." : "Upload"}
            </PrimaryBtn>

            <Chip
              label={`${total} files`}
              sx={{
                ml: "auto",
                color: THEME.muted,
                background: "rgba(255,255,255,0.04)",
                border: `1px solid ${THEME.divider}`,
                fontWeight: 900,
              }}
            />
          </UploadRow>
        </GlassCard>

        {/* LIST */}
        <GlassCard sx={{ p: 0, overflow: "hidden" }}>
          <Box
            sx={{
              px: 2,
              py: 1.6,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: `1px solid ${THEME.divider}`,
              background: "rgba(255,255,255,0.02)",
            }}
          >
            <Typography sx={{ color: THEME.text, fontWeight: 950 }}>
              Gallery Files
            </Typography>
            <Chip
              size="small"
              label={`${total} total`}
              sx={{
                height: 26,
                fontWeight: 900,
                fontSize: "0.78rem",
                color: THEME.muted,
                background: "rgba(255,255,255,0.04)",
                border: `1px solid ${THEME.divider}`,
              }}
            />
          </Box>

          {loading ? (
            <Box sx={{ py: 9, display: "grid", placeItems: "center", gap: 2 }}>
              <CircularProgress sx={{ color: THEME.primary }} />
              <Typography sx={{ color: THEME.muted, fontWeight: 850 }}>Loading gallery…</Typography>
            </Box>
          ) : list.length === 0 ? (
            <Box sx={{ py: 8, textAlign: "center" }}>
              <Typography sx={{ color: THEME.muted, fontWeight: 900 }}>
                No gallery files
              </Typography>
            </Box>
          ) : (
            <Box sx={{ p: 2 }}>
              <Grid>
                {list.map((g) => (
                  <ItemCard key={g.galleryId}>
                    <Thumb>
                      {isImage(g.galleryFile) ? (
                        <img
                          src={`${API}${g.galleryFile}`}
                          alt="gallery"
                          style={{ width: "100%", height: "170px", objectFit: "cover", display: "block" }}
                        />
                      ) : (
                        <Box sx={{ textAlign: "center", color: THEME.muted, fontWeight: 800 }}>
                          <ImageRounded sx={{ fontSize: 44, opacity: 0.9 }} />
                          <Typography sx={{ fontWeight: 800, color: THEME.muted, mt: 1 }}>
                            File
                          </Typography>
                        </Box>
                      )}
                    </Thumb>

                    <CardActions>
                      <Typography
                        sx={{
                          color: THEME.muted,
                          fontWeight: 850,
                          fontSize: "0.82rem",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          maxWidth: "70%",
                        }}
                        title={g.galleryFile}
                      >
                        {String(g.galleryFile || "").split("/").pop()}
                      </Typography>

                      <Box sx={{ display: "flex", gap: 1 }}>
                        <Tooltip title="View" arrow>
                          <IconAction
                            onClick={() => {
                              setPreviewItem(g);
                              setPreviewOpen(true);
                            }}
                          >
                            <VisibilityRounded />
                          </IconAction>
                        </Tooltip>

                        <Tooltip title="Delete" arrow>
                          <IconAction variant="delete" onClick={() => askRemove(g)}>
                            <Delete />
                          </IconAction>
                        </Tooltip>
                      </Box>
                    </CardActions>
                  </ItemCard>
                ))}
              </Grid>
            </Box>
          )}
        </GlassCard>
      </ContentWrap>

      {/* PREVIEW MODAL */}
      <Dialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        PaperComponent={ModalShell}
        PaperProps={{ sx: { minWidth: { xs: "92vw", md: 820 }, maxWidth: 900 } }}
      >
        <Box
          sx={{
            px: 2,
            py: 1.6,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: `1px solid ${THEME.divider}`,
            background: "rgba(255,255,255,0.03)",
          }}
        >
          <DialogTitle sx={{ p: 0, color: THEME.text, fontWeight: 950 }}>
            Preview
          </DialogTitle>

          <IconButton
            onClick={() => setPreviewOpen(false)}
            sx={{
              color: THEME.text,
              border: `1px solid ${THEME.divider}`,
              background: "rgba(255,255,255,0.03)",
              borderRadius: 3,
            }}
          >
            <Close />
          </IconButton>
        </Box>

        <DialogContent sx={{ py: 2 }}>
          {previewItem?.galleryFile ? (
            <Box
              sx={{
                borderRadius: 18,
                overflow: "hidden",
                border: `1px solid ${THEME.divider}`,
                background: "rgba(255,255,255,0.02)",
              }}
            >
              {isImage(previewItem.galleryFile) ? (
                <img
                  src={`${API}${previewItem.galleryFile}`}
                  alt="preview"
                  style={{ width: "100%", maxHeight: 520, objectFit: "contain", display: "block" }}
                />
              ) : (
                <Box sx={{ height: 320, display: "grid", placeItems: "center", color: THEME.muted }}>
                  Cannot preview this file type
                </Box>
              )}
            </Box>
          ) : null}

          <Divider sx={{ my: 2, borderColor: THEME.divider }} />

          <SoftBtn
            component="a"
            href={previewItem?.galleryFile ? `${API}${previewItem.galleryFile}` : "#"}
            target="_blank"
            rel="noreferrer"
            startIcon={<VisibilityRounded />}
          >
            Open in new tab
          </SoftBtn>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <SoftBtn onClick={() => setPreviewOpen(false)}>Close</SoftBtn>
        </DialogActions>
      </Dialog>

      {/* DELETE CONFIRM MODAL */}
      <Dialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        PaperComponent={ModalShell}
        PaperProps={{ sx: { minWidth: { xs: "90vw", sm: 460 } } }}
      >
        <Box
          sx={{
            px: 2,
            py: 1.6,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: `1px solid ${THEME.divider}`,
            background: "rgba(255,255,255,0.03)",
          }}
        >
          <DialogTitle sx={{ p: 0, color: THEME.text, fontWeight: 950 }}>
            Delete File
          </DialogTitle>

          <IconButton
            onClick={() => setDeleteOpen(false)}
            sx={{
              color: THEME.text,
              border: `1px solid ${THEME.divider}`,
              background: "rgba(255,255,255,0.03)",
              borderRadius: 3,
            }}
          >
            <Close />
          </IconButton>
        </Box>

        <DialogContent sx={{ py: 2 }}>
          <Typography sx={{ color: THEME.muted, fontWeight: 750, lineHeight: 1.7 }}>
            Are you sure you want to delete this file?
          </Typography>
          <Typography sx={{ mt: 1, color: THEME.text, fontWeight: 900 }}>
            {deleteItem?.galleryFile ? String(deleteItem.galleryFile).split("/").pop() : ""}
          </Typography>
        </DialogContent>

        <DialogActions sx={{ p: 2, gap: 1 }}>
          <SoftBtn onClick={() => setDeleteOpen(false)}>Cancel</SoftBtn>
          <PrimaryBtn
            onClick={remove}
            startIcon={<Delete />}
            sx={{
              background: `linear-gradient(135deg, ${THEME.danger} 0%, #B91C1C 100%)`,
              "&:hover": { background: `linear-gradient(135deg, ${THEME.dangerHover} 0%, #991B1B 100%)` },
              boxShadow: "0 18px 42px rgba(239,68,68,0.18)",
            }}
          >
            Delete
          </PrimaryBtn>
        </DialogActions>
      </Dialog>

      {/* SNACKBAR */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3200}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
          severity={snackbar.severity}
          variant="filled"
          sx={{ borderRadius: 2, fontWeight: 900, boxShadow: THEME.shadowLg }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </PageWrap>
  );
}