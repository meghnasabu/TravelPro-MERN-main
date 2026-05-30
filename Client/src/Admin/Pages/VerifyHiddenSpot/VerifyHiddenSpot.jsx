import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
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
  Search,
  GridView,
  TravelExplore,
  PendingActions,
  CheckCircle,
  Cancel,
  Place,
  Map,
  RemoveRedEye,
  Close,
  Notes,
  LocationOn,
  PinDrop,
  Explore,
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

const SuccessBtn = styled(Button)(() => ({
  borderRadius: 12,
  fontWeight: 850,
  textTransform: "none",
  padding: "9px 14px",
  fontSize: "0.88rem",
  background: THEME.success,
  color: "#fff",
  "&:hover": {
    background: THEME.successHover,
  },
}));

const DangerBtn = styled(Button)(() => ({
  borderRadius: 12,
  fontWeight: 850,
  textTransform: "none",
  padding: "9px 14px",
  fontSize: "0.88rem",
  background: THEME.danger,
  color: "#fff",
  "&:hover": {
    background: THEME.dangerHover,
  },
}));

/* =========================================================
   SECTION + CARDS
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

const SpotGrid = styled(Box)(() => ({
  padding: "18px",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
  gap: 16,
}));

const SpotCard = styled(Paper)(() => ({
  background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.02))",
  border: `1px solid ${THEME.divider}`,
  borderRadius: 18,
  overflow: "hidden",
  boxShadow: THEME.shadowSm,
}));

const CardTop = styled(Box)(() => ({
  padding: "16px",
  borderBottom: `1px solid ${THEME.divider}`,
}));

const CardBody = styled(Box)(() => ({
  padding: "16px",
}));

const CardTitle = styled(Typography)(() => ({
  fontWeight: 950,
  fontSize: "1.05rem",
  color: THEME.text,
  lineHeight: 1.2,
  marginBottom: 10,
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

const MetaRow = styled(Box)(() => ({
  display: "flex",
  flexWrap: "wrap",
  gap: 8,
  marginBottom: 12,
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
  const value = Number(statusvalue);

  let bg = THEME.warningLight;
  if (value === 1) bg = THEME.successLight;
  if (value === 2) bg = THEME.dangerLight;

  return {
    height: 28,
    fontWeight: 900,
    fontSize: "0.78rem",
    borderRadius: 10,
    background: bg,
    color: THEME.text,
    border: `1px solid ${THEME.divider}`,
  };
});

const ActionRow = styled(Box)(() => ({
  display: "flex",
  gap: 10,
  flexWrap: "wrap",
  marginTop: 14,
}));

const EmptyState = styled(Box)(() => ({
  padding: "60px 20px",
  textAlign: "center",
  color: THEME.muted,
  fontWeight: 800,
}));

const InfoCard = styled(Box)(() => ({
  padding: "14px 16px",
  borderRadius: 14,
  background: "rgba(255,255,255,0.03)",
  border: `1px solid ${THEME.divider}`,
}));

const VerifyHiddenSpot = () => {
  const [spots, setSpots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [openViewModal, setOpenViewModal] = useState(false);
  const [selectedSpot, setSelectedSpot] = useState(null);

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

  const loadSpots = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/adminHiddenSpots`);
      setSpots(res.data.data || []);
    } catch (err) {
      console.log(err);
      showSnackbar("Failed to load hidden spots", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSpots();
  }, []);

  const handleAccept = async (id) => {
    try {
      await axios.put(`${API}/acceptHiddenSpot/${id}`);
      showSnackbar("Hidden spot accepted successfully!");
      loadSpots();
    } catch (err) {
      console.log(err);
      showSnackbar("Failed to accept hidden spot", "error");
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.put(`${API}/rejectHiddenSpot/${id}`);
      showSnackbar("Hidden spot rejected successfully!");
      loadSpots();
    } catch (err) {
      console.log(err);
      showSnackbar("Failed to reject hidden spot", "error");
    }
  };

  const filteredSpots = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return spots;

    return spots.filter((item) => {
      const title = (item.hiddenspotTitle || "").toLowerCase();
      const description = (item.hiddenspotDescription || "").toLowerCase();
      const address = (item.hiddenspotAddress || "").toLowerCase();
      const pin = String(item.hiddenspotPin || "").toLowerCase();
      const lat = String(item.hiddenspotLatitude || "").toLowerCase();
      const lng = String(item.hiddenspotLongitude || "").toLowerCase();
      return (
        title.includes(term) ||
        description.includes(term) ||
        address.includes(term) ||
        pin.includes(term) ||
        lat.includes(term) ||
        lng.includes(term)
      );
    });
  }, [spots, searchTerm]);

  const pendingCount = useMemo(() => {
    return spots.filter((item) => item.hiddenspotStatus === 0).length;
  }, [spots]);

  const acceptedCount = useMemo(() => {
    return spots.filter((item) => item.hiddenspotStatus === 1).length;
  }, [spots]);

  const rejectedCount = useMemo(() => {
    return spots.filter((item) => item.hiddenspotStatus === 2).length;
  }, [spots]);

  const getStatusLabel = (status) => {
    if (status === 0) return "Pending";
    if (status === 1) return "Accepted";
    if (status === 2) return "Rejected";
    return "Unknown";
  };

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
            <Title>Verify Hidden Spots</Title>
            <SubTitle>Review submitted hidden spots and accept or reject them</SubTitle>
          </TitleGroup>
        </HeroSection>

        <StatsRow>
          <StatCard>
            <StatIconBox>
              <TravelExplore sx={{ color: THEME.text, fontSize: "1.15rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{spots.length}</StatValue>
              <StatLabel>Total Spots</StatLabel>
            </Box>
          </StatCard>

          <StatCard>
            <StatIconBox>
              <PendingActions sx={{ color: THEME.text, fontSize: "1.15rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{pendingCount}</StatValue>
              <StatLabel>Pending</StatLabel>
            </Box>
          </StatCard>

          <StatCard>
            <StatIconBox>
              <CheckCircle sx={{ color: THEME.text, fontSize: "1.15rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{acceptedCount}</StatValue>
              <StatLabel>Accepted</StatLabel>
            </Box>
          </StatCard>

          <StatCard>
            <StatIconBox>
              <Cancel sx={{ color: THEME.text, fontSize: "1.15rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{rejectedCount}</StatValue>
              <StatLabel>Rejected</StatLabel>
            </Box>
          </StatCard>
        </StatsRow>

        <SearchWrap>
          <SearchField
            placeholder="Search by title, description, address, pin, latitude or longitude..."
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
              <TravelExplore sx={{ color: THEME.muted, fontSize: "1.1rem" }} />
              <Typography
                sx={{
                  fontWeight: 900,
                  fontSize: "0.86rem",
                  color: THEME.muted,
                  textTransform: "uppercase",
                  letterSpacing: "0.8px",
                }}
              >
                Hidden Spot Records
              </Typography>
            </Box>

            <Chip
              label={`${filteredSpots.length} of ${spots.length}`}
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
                Loading hidden spots...
              </Typography>
            </Box>
          ) : filteredSpots.length === 0 ? (
            <EmptyState>No hidden spots found</EmptyState>
          ) : (
            <SpotGrid>
              {filteredSpots.map((item) => (
                <SpotCard key={item._id}>
                  <CardTop>
                    <CardTitle>{item.hiddenspotTitle}</CardTitle>

                    <MetaRow>
                      <MetaChip>
                        <PinDrop sx={{ fontSize: 16, color: THEME.muted }} />
                        {item.hiddenspotPin || "No Pin"}
                      </MetaChip>

                      <StatusChip
                        statusvalue={item.hiddenspotStatus}
                        label={getStatusLabel(item.hiddenspotStatus)}
                        size="small"
                      />
                    </MetaRow>
                  </CardTop>

                  <CardBody>
                    <CardLabel>Description</CardLabel>
                    <CardText>{renderShortText(item.hiddenspotDescription, 130)}</CardText>

                    <Box sx={{ mt: 2 }}>
                      <CardLabel>Address</CardLabel>
                      <CardText>{renderShortText(item.hiddenspotAddress, 100)}</CardText>
                    </Box>

                    <Box sx={{ mt: 2, display: "flex", flexWrap: "wrap", gap: 1 }}>
                      <MetaChip>
                        <Explore sx={{ fontSize: 16, color: THEME.muted }} />
                        Lat: {item.hiddenspotLatitude}
                      </MetaChip>

                      <MetaChip>
                        <Explore sx={{ fontSize: 16, color: THEME.muted }} />
                        Lng: {item.hiddenspotLongitude}
                      </MetaChip>
                    </Box>

                    <ActionRow>
                      <TinyBtn
                        startIcon={<RemoveRedEye sx={{ fontSize: 16 }} />}
                        onClick={() => {
                          setSelectedSpot(item);
                          setOpenViewModal(true);
                        }}
                      >
                        View
                      </TinyBtn>

                      <TinyBtn
                        component="a"
                        href={item.hiddenspotLink}
                        target="_blank"
                        rel="noreferrer"
                        startIcon={<Map sx={{ fontSize: 16 }} />}
                      >
                        View Map
                      </TinyBtn>

                      {item.hiddenspotStatus === 0 && (
                        <>
                          <SuccessBtn
                            startIcon={<CheckCircle />}
                            onClick={() => handleAccept(item._id)}
                          >
                            Accept
                          </SuccessBtn>

                          <DangerBtn
                            startIcon={<Cancel />}
                            onClick={() => handleReject(item._id)}
                          >
                            Reject
                          </DangerBtn>
                        </>
                      )}
                    </ActionRow>
                  </CardBody>
                </SpotCard>
              ))}
            </SpotGrid>
          )}
        </SectionWrap>
      </ContentWrap>

      {/* VIEW MODAL */}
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
            Hidden Spot Details
          </Typography>
          <IconButton onClick={() => setOpenViewModal(false)} sx={{ color: THEME.text }}>
            <Close />
          </IconButton>
        </Box>

        <DialogContent sx={{ p: 3 }}>
          {selectedSpot && (
            <Box sx={{ display: "grid", gap: 2 }}>
              <InfoCard>
                <Typography sx={{ fontWeight: 950, fontSize: "1.2rem", color: THEME.text, mb: 2 }}>
                  {selectedSpot.hiddenspotTitle}
                </Typography>

                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
                  <MetaChip>
                    <PinDrop sx={{ fontSize: 16, color: THEME.muted }} />
                    {selectedSpot.hiddenspotPin || "No Pin"}
                  </MetaChip>

                  <StatusChip
                    statusvalue={selectedSpot.hiddenspotStatus}
                    label={getStatusLabel(selectedSpot.hiddenspotStatus)}
                    size="small"
                  />
                </Box>

                <Typography sx={{ color: THEME.muted, fontWeight: 800, mb: 1 }}>
                  Description
                </Typography>
                <Typography
                  sx={{
                    color: THEME.text,
                    lineHeight: 1.8,
                    fontSize: "0.95rem",
                    whiteSpace: "pre-wrap",
                    mb: 3,
                  }}
                >
                  {selectedSpot.hiddenspotDescription || "No description available"}
                </Typography>

                <Typography sx={{ color: THEME.muted, fontWeight: 800, mb: 1 }}>
                  Address
                </Typography>
                <Typography
                  sx={{
                    color: THEME.text,
                    lineHeight: 1.8,
                    fontSize: "0.95rem",
                    whiteSpace: "pre-wrap",
                    mb: 3,
                  }}
                >
                  {selectedSpot.hiddenspotAddress || "No address available"}
                </Typography>

                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
                  <MetaChip>
                    <LocationOn sx={{ fontSize: 16, color: THEME.muted }} />
                    Latitude: {selectedSpot.hiddenspotLatitude}
                  </MetaChip>

                  <MetaChip>
                    <LocationOn sx={{ fontSize: 16, color: THEME.muted }} />
                    Longitude: {selectedSpot.hiddenspotLongitude}
                  </MetaChip>
                </Box>

                <Box sx={{ mt: 1 }}>
                  <PrimaryBtn
                    component="a"
                    href={selectedSpot.hiddenspotLink}
                    target="_blank"
                    rel="noreferrer"
                    startIcon={<Map />}
                  >
                    Open Map
                  </PrimaryBtn>
                </Box>
              </InfoCard>
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 2.5, borderTop: `1px solid ${THEME.divider}` }}>
          <GhostBtn onClick={() => setOpenViewModal(false)}>Close</GhostBtn>
        </DialogActions>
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

export default VerifyHiddenSpot;