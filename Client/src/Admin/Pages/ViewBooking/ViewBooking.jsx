import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Alert,
  Box,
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
  Button,
} from "@mui/material";
import { styled, keyframes } from "@mui/material/styles";
import {
  Search,
  GridView,
  BookOnline,
  People,
  CurrencyRupee,
  Event,
  RemoveRedEye,
  Close,
  Person,
  Email,
  Inventory2,
  PendingActions,
  CheckCircle,
  Cancel,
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

const BookingGrid = styled(Box)(() => ({
  padding: "18px",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
  gap: 16,
}));

const BookingCard = styled(Paper)(() => ({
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
  const value = String(statusvalue || "").toLowerCase();

  let bg = THEME.warningLight;
  if (
    value.includes("confirmed") ||
    value.includes("success") ||
    value.includes("completed") ||
    value.includes("approved")
  ) {
    bg = THEME.successLight;
  }
  if (
    value.includes("cancel") ||
    value.includes("failed") ||
    value.includes("reject")
  ) {
    bg = THEME.dangerLight;
  }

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

const ViewBooking = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [openViewModal, setOpenViewModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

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

  const getBookings = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/booking`);
      setBookings(res.data.data || []);
    } catch (err) {
      console.error(err);
      showSnackbar("Failed to load bookings", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getBookings();
  }, []);

  const filteredBookings = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return bookings;

    return bookings.filter((item) => {
      const userName = (item.userName || "").toLowerCase();
      const userEmail = (item.userEmail || "").toLowerCase();
      const packageName = (item.packageName || "").toLowerCase();
      const travelDate = String(item.bookingToDate || "").toLowerCase();
      const people = String(item.bookingCount || "").toLowerCase();
      const totalPrice = String(item.bookingTotalPrice || "").toLowerCase();
      const status = String(item.bookingStatus || "").toLowerCase();

      return (
        userName.includes(term) ||
        userEmail.includes(term) ||
        packageName.includes(term) ||
        travelDate.includes(term) ||
        people.includes(term) ||
        totalPrice.includes(term) ||
        status.includes(term)
      );
    });
  }, [bookings, searchTerm]);

  const totalRevenue = useMemo(() => {
    return bookings.reduce(
      (sum, item) => sum + Number(item.bookingTotalPrice || 0),
      0
    );
  }, [bookings]);

  const totalPeople = useMemo(() => {
    return bookings.reduce(
      (sum, item) => sum + Number(item.bookingCount || 0),
      0
    );
  }, [bookings]);

  const pendingCount = useMemo(() => {
    return bookings.filter((item) =>
      String(item.bookingStatus || "").toLowerCase().includes("pending")
    ).length;
  }, [bookings]);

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
            <Title>Booking Management</Title>
            <SubTitle>View all bookings, users, travel dates and booking status</SubTitle>
          </TitleGroup>
        </HeroSection>

        <StatsRow>
          <StatCard>
            <StatIconBox>
              <BookOnline sx={{ color: THEME.text, fontSize: "1.15rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{bookings.length}</StatValue>
              <StatLabel>Total Bookings</StatLabel>
            </Box>
          </StatCard>

          <StatCard>
            <StatIconBox>
              <People sx={{ color: THEME.text, fontSize: "1.15rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{totalPeople}</StatValue>
              <StatLabel>Total People</StatLabel>
            </Box>
          </StatCard>

          <StatCard>
            <StatIconBox>
              <CurrencyRupee sx={{ color: THEME.text, fontSize: "1.15rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>₹{totalRevenue}</StatValue>
              <StatLabel>Total Revenue</StatLabel>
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
        </StatsRow>

        <SearchWrap>
          <SearchField
            placeholder="Search by user, email, package, date, people, price or status..."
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
              <BookOnline sx={{ color: THEME.muted, fontSize: "1.1rem" }} />
              <Typography
                sx={{
                  fontWeight: 900,
                  fontSize: "0.86rem",
                  color: THEME.muted,
                  textTransform: "uppercase",
                  letterSpacing: "0.8px",
                }}
              >
                Booking Records
              </Typography>
            </Box>

            <Chip
              label={`${filteredBookings.length} of ${bookings.length}`}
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
                Loading bookings...
              </Typography>
            </Box>
          ) : filteredBookings.length === 0 ? (
            <EmptyState>No bookings found</EmptyState>
          ) : (
            <BookingGrid>
              {filteredBookings.map((item, index) => (
                <BookingCard key={item._id}>
                  <CardTop>
                    <Typography
                      sx={{
                        color: THEME.muted,
                        fontWeight: 800,
                        fontSize: "0.82rem",
                        mb: 1,
                      }}
                    >
                      Booking #{index + 1}
                    </Typography>

                    <CardTitle>{item.packageName || "Package Booking"}</CardTitle>

                    <MetaRow>
                      <MetaChip>
                        <People sx={{ fontSize: 16, color: THEME.muted }} />
                        {item.bookingCount || 0} People
                      </MetaChip>

                      <MetaChip>
                        <CurrencyRupee sx={{ fontSize: 16, color: THEME.muted }} />
                        ₹{item.bookingTotalPrice || 0}
                      </MetaChip>

                      <StatusChip
                        statusvalue={item.bookingStatus}
                        label={item.bookingStatus || "Pending"}
                        size="small"
                      />
                    </MetaRow>
                  </CardTop>

                  <CardBody>
                    <CardLabel>User Details</CardLabel>
                    <CardText>{item.userName || "Unknown User"}</CardText>
                    <CardText sx={{ color: THEME.muted }}>
                      {item.userEmail || "No Email"}
                    </CardText>

                    <Box sx={{ mt: 2 }}>
                      <CardLabel>Travel Date</CardLabel>
                      <CardText>{item.bookingToDate || "No Date"}</CardText>
                    </Box>

                    <ActionRow>
                      <TinyBtn
                        startIcon={<RemoveRedEye sx={{ fontSize: 16 }} />}
                        onClick={() => {
                          setSelectedBooking(item);
                          setOpenViewModal(true);
                        }}
                      >
                        View
                      </TinyBtn>
                    </ActionRow>
                  </CardBody>
                </BookingCard>
              ))}
            </BookingGrid>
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
            Booking Details
          </Typography>
          <IconButton onClick={() => setOpenViewModal(false)} sx={{ color: THEME.text }}>
            <Close />
          </IconButton>
        </Box>

        <DialogContent sx={{ p: 3 }}>
          {selectedBooking && (
            <Box sx={{ display: "grid", gap: 2 }}>
              <InfoCard>
                <Typography sx={{ fontWeight: 950, fontSize: "1.2rem", color: THEME.text, mb: 2 }}>
                  {selectedBooking.packageName || "Package Booking"}
                </Typography>

                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
                  <MetaChip>
                    <Person sx={{ fontSize: 16, color: THEME.muted }} />
                    {selectedBooking.userName || "Unknown User"}
                  </MetaChip>

                  <MetaChip>
                    <Email sx={{ fontSize: 16, color: THEME.muted }} />
                    {selectedBooking.userEmail || "No Email"}
                  </MetaChip>

                  <StatusChip
                    statusvalue={selectedBooking.bookingStatus}
                    label={selectedBooking.bookingStatus || "Pending"}
                    size="small"
                  />
                </Box>

                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 3 }}>
                  <MetaChip>
                    <Event sx={{ fontSize: 16, color: THEME.muted }} />
                    Travel Date: {selectedBooking.bookingToDate || "No Date"}
                  </MetaChip>

                  <MetaChip>
                    <People sx={{ fontSize: 16, color: THEME.muted }} />
                    People: {selectedBooking.bookingCount || 0}
                  </MetaChip>

                  <MetaChip>
                    <CurrencyRupee sx={{ fontSize: 16, color: THEME.muted }} />
                    Total Price: ₹{selectedBooking.bookingTotalPrice || 0}
                  </MetaChip>
                </Box>

                <Typography sx={{ color: THEME.muted, fontWeight: 800, mb: 1 }}>
                  Booking Summary
                </Typography>
                <Typography
                  sx={{
                    color: THEME.text,
                    lineHeight: 1.8,
                    fontSize: "0.95rem",
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {renderShortText(
                    `User ${selectedBooking.userName || "Unknown User"} booked ${
                      selectedBooking.packageName || "a package"
                    } for ${selectedBooking.bookingCount || 0} people on ${
                      selectedBooking.bookingToDate || "N/A"
                    }. Total amount is ₹${selectedBooking.bookingTotalPrice || 0}. Current booking status is ${
                      selectedBooking.bookingStatus || "Pending"
                    }.`,
                    500
                  )}
                </Typography>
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

export default ViewBooking;