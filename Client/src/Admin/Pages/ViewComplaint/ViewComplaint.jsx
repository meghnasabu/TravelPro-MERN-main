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
  Feedback,
  MarkEmailRead,
  PendingActions,
  Reply,
  Close,
  RemoveRedEye,
  Send,
  Person,
  Email,
  Notes,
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

const ComplaintGrid = styled(Box)(() => ({
  padding: "18px",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
  gap: 16,
}));

const ComplaintCard = styled(Paper)(() => ({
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
  const isReplied = value === "replied" || value === "resolved";

  return {
    height: 28,
    fontWeight: 900,
    fontSize: "0.78rem",
    borderRadius: 10,
    background: isReplied ? THEME.successLight : THEME.warningLight,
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

const InfoCard = styled(Box)(() => ({
  padding: "14px 16px",
  borderRadius: 14,
  background: "rgba(255,255,255,0.03)",
  border: `1px solid ${THEME.divider}`,
}));

const ViewComplaint = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [openViewModal, setOpenViewModal] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const [openReplyModal, setOpenReplyModal] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [replyComplaintId, setReplyComplaintId] = useState(null);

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

  const getComplaints = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/complaint`);
      setComplaints(res.data.data || []);
    } catch (err) {
      console.error(err);
      showSnackbar("Failed to load complaints", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getComplaints();
  }, []);

  const filteredComplaints = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return complaints;

    return complaints.filter((item) => {
      const userName = (item.userName || "").toLowerCase();
      const userEmail = (item.userEmail || "").toLowerCase();
      const title = (item.complaintTitle || "").toLowerCase();
      const content = (item.complaintContent || "").toLowerCase();
      const status = (item.complaintStatus || "").toLowerCase();
      const reply = (item.complaintReply || "").toLowerCase();

      return (
        userName.includes(term) ||
        userEmail.includes(term) ||
        title.includes(term) ||
        content.includes(term) ||
        status.includes(term) ||
        reply.includes(term)
      );
    });
  }, [complaints, searchTerm]);

  const pendingCount = useMemo(() => {
    return complaints.filter((item) =>
      String(item.complaintStatus || "").toLowerCase().includes("pending")
    ).length;
  }, [complaints]);

  const repliedCount = useMemo(() => {
    return complaints.filter((item) => {
      const value = String(item.complaintStatus || "").toLowerCase();
      return value === "replied" || value === "resolved";
    }).length;
  }, [complaints]);

  const handleOpenView = (item) => {
    setSelectedComplaint(item);
    setOpenViewModal(true);
  };

  const handleOpenReply = (item) => {
    setReplyComplaintId(item._id);
    setReplyText(item.complaintReply && item.complaintReply !== "Pending" ? item.complaintReply : "");
    setOpenReplyModal(true);
  };

  const submitReply = async () => {
    if (!replyText.trim()) {
      showSnackbar("Please enter reply", "error");
      return;
    }

    try {
      await axios.put(`${API}/complaint/reply/${replyComplaintId}`, {
        reply: replyText,
      });

      showSnackbar("Reply sent successfully!");
      setOpenReplyModal(false);
      setReplyText("");
      setReplyComplaintId(null);
      getComplaints();
    } catch (err) {
      console.error(err);
      showSnackbar("Failed to send reply", "error");
    }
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
            <Title>Complaint Management</Title>
            <SubTitle>View user complaints, monitor status and send replies</SubTitle>
          </TitleGroup>
        </HeroSection>

        <StatsRow>
          <StatCard>
            <StatIconBox>
              <Feedback sx={{ color: THEME.text, fontSize: "1.15rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{complaints.length}</StatValue>
              <StatLabel>Total Complaints</StatLabel>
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
              <MarkEmailRead sx={{ color: THEME.text, fontSize: "1.15rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{repliedCount}</StatValue>
              <StatLabel>Replied</StatLabel>
            </Box>
          </StatCard>

          <StatCard>
            <StatIconBox>
              <Search sx={{ color: THEME.text, fontSize: "1.15rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{filteredComplaints.length}</StatValue>
              <StatLabel>Showing</StatLabel>
            </Box>
          </StatCard>
        </StatsRow>

        <SearchWrap>
          <SearchField
            placeholder="Search by user, email, title, content, status or reply..."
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
              <Feedback sx={{ color: THEME.muted, fontSize: "1.1rem" }} />
              <Typography
                sx={{
                  fontWeight: 900,
                  fontSize: "0.86rem",
                  color: THEME.muted,
                  textTransform: "uppercase",
                  letterSpacing: "0.8px",
                }}
              >
                Complaint Records
              </Typography>
            </Box>

            <Chip
              label={`${filteredComplaints.length} of ${complaints.length}`}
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
                Loading complaints...
              </Typography>
            </Box>
          ) : filteredComplaints.length === 0 ? (
            <EmptyState>No complaints found</EmptyState>
          ) : (
            <ComplaintGrid>
              {filteredComplaints.map((item, index) => (
                <ComplaintCard key={item._id}>
                  <CardTop>
                    <Typography
                      sx={{
                        color: THEME.muted,
                        fontWeight: 800,
                        fontSize: "0.82rem",
                        mb: 1,
                      }}
                    >
                      Complaint #{index + 1}
                    </Typography>

                    <CardTitle>{item.complaintTitle}</CardTitle>

                    <MetaRow>
                      <MetaChip>
                        <Person sx={{ fontSize: 16, color: THEME.muted }} />
                        {item.userName || "Unknown User"}
                      </MetaChip>

                      <MetaChip>
                        <Email sx={{ fontSize: 16, color: THEME.muted }} />
                        {item.userEmail || "No Email"}
                      </MetaChip>

                      <StatusChip
                        statusvalue={item.complaintStatus}
                        label={item.complaintStatus || "Pending"}
                        size="small"
                      />
                    </MetaRow>
                  </CardTop>

                  <CardBody>
                    <CardLabel>Complaint Content</CardLabel>
                    <CardText>{renderShortText(item.complaintContent, 130)}</CardText>

                    <Box sx={{ mt: 2 }}>
                      <CardLabel>Reply</CardLabel>
                      <CardText>
                        {item.complaintReply && item.complaintReply !== "Pending"
                          ? renderShortText(item.complaintReply, 120)
                          : "No reply sent yet"}
                      </CardText>
                    </Box>

                    <ActionRow>
                      <TinyBtn
                        startIcon={<RemoveRedEye sx={{ fontSize: 16 }} />}
                        onClick={() => handleOpenView(item)}
                      >
                        View
                      </TinyBtn>

                      <PrimaryBtn
                        startIcon={<Reply />}
                        onClick={() => handleOpenReply(item)}
                        sx={{ minWidth: 120 }}
                      >
                        Reply
                      </PrimaryBtn>
                    </ActionRow>
                  </CardBody>
                </ComplaintCard>
              ))}
            </ComplaintGrid>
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
            Complaint Details
          </Typography>
          <IconButton onClick={() => setOpenViewModal(false)} sx={{ color: THEME.text }}>
            <Close />
          </IconButton>
        </Box>

        <DialogContent sx={{ p: 3 }}>
          {selectedComplaint && (
            <Box sx={{ display: "grid", gap: 2 }}>
              <InfoCard>
                <Typography sx={{ fontWeight: 950, fontSize: "1.2rem", color: THEME.text, mb: 2 }}>
                  {selectedComplaint.complaintTitle}
                </Typography>

                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
                  <MetaChip>
                    <Person sx={{ fontSize: 16, color: THEME.muted }} />
                    {selectedComplaint.userName || "Unknown User"}
                  </MetaChip>

                  <MetaChip>
                    <Email sx={{ fontSize: 16, color: THEME.muted }} />
                    {selectedComplaint.userEmail || "No Email"}
                  </MetaChip>

                  <StatusChip
                    statusvalue={selectedComplaint.complaintStatus}
                    label={selectedComplaint.complaintStatus || "Pending"}
                    size="small"
                  />
                </Box>

                <Typography sx={{ color: THEME.muted, fontWeight: 800, mb: 1 }}>
                  Complaint Content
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
                  {selectedComplaint.complaintContent || "No content available"}
                </Typography>

                <Typography sx={{ color: THEME.muted, fontWeight: 800, mb: 1 }}>
                  Complaint Reply
                </Typography>
                <Typography
                  sx={{
                    color: THEME.text,
                    lineHeight: 1.8,
                    fontSize: "0.95rem",
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {selectedComplaint.complaintReply || "No reply available"}
                </Typography>
              </InfoCard>
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 2.5, borderTop: `1px solid ${THEME.divider}` }}>
          <GhostBtn onClick={() => setOpenViewModal(false)}>Close</GhostBtn>
        </DialogActions>
      </Dialog>

      {/* REPLY MODAL */}
      <Dialog
        open={openReplyModal}
        onClose={() => setOpenReplyModal(false)}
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
          Reply to Complaint
        </DialogTitle>

        <DialogContent>
          <StyledInput
            fullWidth
            multiline
            minRows={5}
            label="Reply Message"
            placeholder="Enter your reply..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            sx={{ mt: 1 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start" sx={{ alignSelf: "flex-start", mt: 1.2 }}>
                  <Notes sx={{ color: THEME.muted, fontSize: "1.05rem" }} />
                </InputAdornment>
              ),
            }}
          />
        </DialogContent>

        <DialogActions sx={{ p: 2, gap: 1 }}>
          <GhostBtn onClick={() => setOpenReplyModal(false)}>Cancel</GhostBtn>
          <PrimaryBtn startIcon={<Send />} onClick={submitReply}>
            Send Reply
          </PrimaryBtn>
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

export default ViewComplaint;