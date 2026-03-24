import React, { useState, useEffect, useMemo } from 'react';
import {
  ThemeProvider, createTheme, CssBaseline,
  Box, Stack, Grid, Paper, Card, CardContent,
  Typography, Chip, Avatar, Badge,
  Button, IconButton, ToggleButton, ToggleButtonGroup,
  TextField, Select, MenuItem, FormControl, InputLabel,
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow,
  Drawer, Dialog, DialogTitle, DialogContent,
  DialogActions, DialogContentText,
  AppBar, Toolbar, List, ListItem, ListItemIcon,
  ListItemText, ListItemButton, Divider,
  LinearProgress, Snackbar, Alert,
  InputAdornment, Tooltip
} from '@mui/material';

import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import BusinessIcon from '@mui/icons-material/Business';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked';
import FiberNewIcon from '@mui/icons-material/FiberNew';
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import TimelineIcon from '@mui/icons-material/Timeline';
import SourceIcon from '@mui/icons-material/Source';

// ─── Theme ───────────────────────────────────────────────
const theme = createTheme({
  palette: {
    mode: 'light',
    primary:   { main: '#028090' },
    secondary: { main: '#00a896' },
    success:   { main: '#02c39a' },
    info:      { main: '#05668d' },
    background: {
      default: '#f0f3bd22',
      paper:   '#ffffff',
    },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: '"Inter", "Roboto", sans-serif',
    h4: { fontWeight: 700 },
    h6: { fontWeight: 600 },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          boxShadow: '0 2px 16px rgba(2,128,144,0.10)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 12, textTransform: 'none', fontWeight: 600 },
      },
    },
    MuiChip: {
      styleOverrides: { root: { borderRadius: 8, fontWeight: 600 } },
    },
    MuiTextField: {
      defaultProps: { size: 'small' },
      styleOverrides: {
        root: { '& .MuiOutlinedInput-root': { borderRadius: 12 } },
      },
    },
  },
});

// ─── Status helpers ──────────────────────────────────────
const statusColorMap = {
  new: 'info',
  contacted: 'primary',
  converted: 'success',
};
const statusHexMap = {
  new: '#05668d',
  contacted: '#028090',
  converted: '#02c39a',
};

// ─── Initial Data ────────────────────────────────────────
const initialLeads = [
  { id:1, name:'Priya Sharma',    email:'priya@techwave.in',      phone:'+91 98200 11234', source:'Website Contact Form', status:'new',       company:'TechWave Solutions', notes:[], createdAt:'2025-06-01' },
  { id:2, name:'Rohan Desai',     email:'rohan@designhub.co',     phone:'+91 97300 55678', source:'Instagram DM',         status:'contacted', company:'DesignHub Co',       notes:['Called on June 3, interested in web redesign'], createdAt:'2025-06-02' },
  { id:3, name:'Aisha Khan',      email:'aisha@cloudnest.io',     phone:'+91 99100 77890', source:'Referral',             status:'converted', company:'CloudNest IO',        notes:['Signed contract June 5','Onboarding done'], createdAt:'2025-05-28' },
  { id:4, name:'Vikram Nair',     email:'vikram@pixelforge.com',  phone:'+91 96200 33445', source:'LinkedIn',             status:'new',       company:'PixelForge',         notes:[], createdAt:'2025-06-04' },
  { id:5, name:'Sneha Patel',     email:'sneha@brightmedia.in',   phone:'+91 98700 22334', source:'Website Contact Form', status:'contacted', company:'Bright Media',       notes:['Sent proposal PDF'], createdAt:'2025-06-03' },
  { id:6, name:'Arjun Mehta',     email:'arjun@buildfast.dev',    phone:'+91 95600 66789', source:'Cold Email',           status:'new',       company:'BuildFast Dev',      notes:[], createdAt:'2025-06-05' },
  { id:7, name:'Meera Iyer',      email:'meera@startupnow.co',    phone:'+91 94400 88901', source:'Website Contact Form', status:'converted', company:'StartupNow',         notes:['Paid invoice','Project started'], createdAt:'2025-05-25' },
  { id:8, name:'Kabir Singh',     email:'kabir@nexaapps.com',     phone:'+91 93300 44556', source:'Referral',             status:'contacted', company:'NexaApps',           notes:['Demo scheduled for June 10'], createdAt:'2025-06-01' },
];

const DRAWER_WIDTH = 240;
const gradient = 'linear-gradient(135deg, #05668d 0%, #028090 50%, #00a896 100%)';
const sourceOptions = ['Website Contact Form', 'Referral', 'LinkedIn', 'Instagram DM', 'Cold Email', 'Other'];

function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

// ─── Stat Card ───────────────────────────────────────────
function StatCard({ label, value, icon, color, sub }) {
  return (
    <Card sx={{ position: 'relative', overflow: 'visible', height: '100%' }}>
      <Box sx={{ position: 'absolute', left: 0, top: 16, bottom: 16, width: 4, borderRadius: 2, bgcolor: color }} />
      <CardContent sx={{ pl: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="h3" sx={{ fontWeight: 800, color }}>{value}</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, mt: 0.5 }}>{label}</Typography>
            {sub && <Typography variant="caption" color="text.disabled">{sub}</Typography>}
          </Box>
          <Avatar sx={{ bgcolor: `${color}18`, color, width: 48, height: 48 }}>
            {icon}
          </Avatar>
        </Box>
      </CardContent>
    </Card>
  );
}

// ─── Status Chip ─────────────────────────────────────────
function StatusChip({ status, size = 'small' }) {
  return (
    <Chip
      size={size}
      icon={<Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: statusHexMap[status], ml: '8px !important' }} />}
      label={status.charAt(0).toUpperCase() + status.slice(1)}
      color={statusColorMap[status]}
      variant="outlined"
    />
  );
}

// ═══════════════════════════════════════════════════════════
// APP
// ═══════════════════════════════════════════════════════════
function App() {
  // ── State ──
  const [leads, setLeads] = useState(initialLeads);
  const [currentView, setCurrentView] = useState('dashboard');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // dialogs / drawers
  const [addOpen, setAddOpen] = useState(false);
  const [detailLead, setDetailLead] = useState(null);
  const [deleteLead, setDeleteLead] = useState(null);

  // snackbar
  const [snack, setSnack] = useState({ open: false, message: '', severity: 'success' });

  // add-lead form
  const emptyForm = { name: '', email: '', phone: '', company: '', source: 'Website Contact Form', status: 'new', note: '' };
  const [form, setForm] = useState(emptyForm);
  const [formErrors, setFormErrors] = useState({});

  // detail drawer: new note
  const [newNote, setNewNote] = useState('');

  // conversion rate animation
  const [animatedRate, setAnimatedRate] = useState(0);

  // ── Derived stats ──
  const stats = useMemo(() => {
    const total = leads.length;
    const newCount = leads.filter(l => l.status === 'new').length;
    const contacted = leads.filter(l => l.status === 'contacted').length;
    const converted = leads.filter(l => l.status === 'converted').length;
    const rate = total > 0 ? Math.round((converted / total) * 100) : 0;
    return { total, newCount, contacted, converted, rate };
  }, [leads]);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedRate(stats.rate), 400);
    return () => clearTimeout(timer);
  }, [stats.rate]);

  // ── Filtered leads ──
  const filteredLeads = useMemo(() => {
    let list = leads;
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(l =>
        l.name.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.company.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== 'all') {
      list = list.filter(l => l.status === statusFilter);
    }
    return list;
  }, [leads, search, statusFilter]);

  // recent 5 for dashboard
  const recentLeads = useMemo(() =>
    [...leads].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5),
    [leads]
  );

  // ── Handlers ──
  const showSnack = (message, severity = 'success') => setSnack({ open: true, message, severity });

  const handleAddLead = () => {
    const errors = {};
    if (!form.name.trim()) errors.name = 'Name is required';
    if (!form.email.trim()) errors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Invalid email';
    setFormErrors(errors);
    if (Object.keys(errors).length) return;

    const newLead = {
      id: Date.now(),
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      company: form.company.trim(),
      source: form.source,
      status: form.status,
      notes: form.note.trim() ? [form.note.trim()] : [],
      createdAt: new Date().toISOString().split('T')[0],
    };
    setLeads(prev => [...prev, newLead]);
    setAddOpen(false);
    setForm(emptyForm);
    setFormErrors({});
    showSnack('Lead added successfully ✓');
  };

  const handleDeleteLead = () => {
    setLeads(prev => prev.filter(l => l.id !== deleteLead.id));
    setDeleteLead(null);
    if (detailLead && detailLead.id === deleteLead?.id) setDetailLead(null);
    showSnack('Lead deleted', 'error');
  };

  const updateLeadStatus = (id, status) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, status } : l));
    if (detailLead && detailLead.id === id) setDetailLead(prev => ({ ...prev, status }));
    showSnack('Status updated ✓', 'info');
  };

  const addNote = () => {
    if (!newNote.trim() || !detailLead) return;
    const timestamp = new Date().toLocaleString();
    const noteText = `[${timestamp}] ${newNote.trim()}`;
    setLeads(prev => prev.map(l => l.id === detailLead.id ? { ...l, notes: [...l.notes, noteText] } : l));
    setDetailLead(prev => ({ ...prev, notes: [...prev.notes, noteText] }));
    setNewNote('');
    showSnack('Note added ✓');
  };

  const deleteNote = (noteIndex) => {
    setLeads(prev => prev.map(l => l.id === detailLead.id ? { ...l, notes: l.notes.filter((_, i) => i !== noteIndex) } : l));
    setDetailLead(prev => ({ ...prev, notes: prev.notes.filter((_, i) => i !== noteIndex) }));
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    showSnack('Copied to clipboard!', 'info');
  };

  // ── Page titles ──
  const pageTitles = { dashboard: 'Dashboard', leads: 'All Leads' };

  // ═══════════════════════════════════════════════════════
  // RENDER
  // ═══════════════════════════════════════════════════════
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>

        {/* ─── Sidebar ─── */}
        <Drawer
          variant="permanent"
          sx={{
            width: DRAWER_WIDTH,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: DRAWER_WIDTH,
              boxSizing: 'border-box',
              background: gradient,
              borderRight: 'none',
              color: '#fff',
            },
          }}
        >
          <Box sx={{ p: 2.5, pt: 3 }}>
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 40, height: 40 }}>
                <TrendingUpIcon sx={{ fontSize: 22 }} />
              </Avatar>
              <Box>
                <Typography variant="h6" sx={{ color: '#fff', fontSize: 18, lineHeight: 1.2 }}>LeadFlow</Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: 11 }}>CRM</Typography>
              </Box>
            </Stack>
          </Box>

          <Divider sx={{ borderColor: 'rgba(255,255,255,0.15)', mx: 2 }} />

          <List sx={{ px: 1.5, mt: 1 }}>
            {[
              { key: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
              { key: 'leads', label: 'All Leads', icon: <PeopleIcon /> },
            ].map(item => (
              <ListItemButton
                key={item.key}
                selected={currentView === item.key}
                onClick={() => { setCurrentView(item.key); setStatusFilter('all'); }}
                sx={{
                  borderRadius: 3,
                  mb: 0.5,
                  color: 'rgba(255,255,255,0.8)',
                  '&.Mui-selected': {
                    bgcolor: 'rgba(255,255,255,0.2)',
                    color: '#fff',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.25)' },
                  },
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' },
                }}
              >
                <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 600, fontSize: 14 }} />
              </ListItemButton>
            ))}
            <ListItemButton
              onClick={() => { setAddOpen(true); }}
              sx={{
                borderRadius: 3,
                mb: 0.5,
                color: 'rgba(255,255,255,0.8)',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' },
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}><AddCircleIcon /></ListItemIcon>
              <ListItemText primary="Add New Lead" primaryTypographyProps={{ fontWeight: 600, fontSize: 14 }} />
            </ListItemButton>
          </List>

          <Box sx={{ flexGrow: 1 }} />
          <Box sx={{ p: 2 }}>
            <Chip
              avatar={<AccountCircleIcon sx={{ color: '#fff !important' }} />}
              label="Admin"
              sx={{
                bgcolor: 'rgba(255,255,255,0.15)',
                color: '#fff',
                width: '100%',
                justifyContent: 'flex-start',
                fontWeight: 600,
                '& .MuiChip-avatar': { color: '#fff' },
              }}
            />
          </Box>
        </Drawer>

        {/* ─── Main Content ─── */}
        <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>

          {/* Top AppBar */}
          <AppBar position="sticky" elevation={0} sx={{ bgcolor: '#fff', borderBottom: '1px solid #e0e0e0' }}>
            <Toolbar sx={{ gap: 2 }}>
              <Typography variant="h6" sx={{ color: 'text.primary', flexGrow: 0, mr: 2 }}>
                {pageTitles[currentView] || 'Dashboard'}
              </Typography>
              <TextField
                placeholder="Search leads…"
                size="small"
                value={search}
                onChange={e => setSearch(e.target.value)}
                sx={{ width: 300 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start"><SearchIcon color="action" /></InputAdornment>
                  ),
                }}
              />
              <Box sx={{ flexGrow: 1 }} />
              <Tooltip title={`${stats.newCount} new lead(s)`}>
                <IconButton>
                  <Badge badgeContent={stats.newCount} color="info">
                    <NotificationsIcon color="action" />
                  </Badge>
                </IconButton>
              </Tooltip>
            </Toolbar>
          </AppBar>

          {/* Page content */}
          <Box sx={{ flexGrow: 1, p: 3, overflowY: 'auto' }}>

            {/* ════════════ DASHBOARD ════════════ */}
            {currentView === 'dashboard' && (
              <Box>
                <Grid container spacing={3} sx={{ mb: 3 }}>
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard label="Total Leads" value={stats.total} icon={<PeopleIcon />} color="#028090" sub="+2 this week" />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard label="New" value={stats.newCount} icon={<FiberNewIcon />} color="#05668d" sub="+1 this week" />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard label="Contacted" value={stats.contacted} icon={<PhoneIcon />} color="#028090" sub="+1 this week" />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard label="Converted" value={stats.converted} icon={<CheckCircleIcon />} color="#02c39a" sub="+1 this week" />
                  </Grid>
                </Grid>

                {/* Conversion Rate */}
                <Card sx={{ mb: 3, p: 3 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                    <Typography variant="h6">Conversion Rate</Typography>
                    <Chip label={`${stats.rate}%`} color="success" size="small" />
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={animatedRate}
                    color="success"
                    sx={{
                      height: 12,
                      borderRadius: 6,
                      bgcolor: '#02c39a22',
                      '& .MuiLinearProgress-bar': {
                        borderRadius: 6,
                        transition: 'transform 1.2s cubic-bezier(0.4,0,0.2,1)',
                      },
                    }}
                  />
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    {stats.converted} of {stats.total} leads converted
                  </Typography>
                </Card>

                {/* Recent Activity */}
                <Card sx={{ p: 0 }}>
                  <Box sx={{ p: 2.5, pb: 1 }}>
                    <Typography variant="h6">Recent Activity</Typography>
                  </Box>
                  <List>
                    {recentLeads.map((lead, index) => (
                      <React.Fragment key={lead.id}>
                        <ListItem
                          sx={{ px: 2.5, cursor: 'pointer', '&:hover': { bgcolor: '#f5f5f5' } }}
                          onClick={() => { setDetailLead(lead); }}
                          secondaryAction={<StatusChip status={lead.status} />}
                        >
                          <Avatar
                            sx={{
                              bgcolor: statusHexMap[lead.status],
                              mr: 2,
                              width: 40,
                              height: 40,
                              fontSize: 14,
                              fontWeight: 700,
                            }}
                          >
                            {getInitials(lead.name)}
                          </Avatar>
                          <ListItemText
                            primary={<Typography variant="body1" fontWeight={600}>{lead.name}</Typography>}
                            secondary={
                              <Typography variant="caption" color="text.secondary">
                                {lead.company} · {lead.createdAt}
                              </Typography>
                            }
                          />
                        </ListItem>
                        {index < recentLeads.length - 1 && <Divider variant="inset" />}
                      </React.Fragment>
                    ))}
                  </List>
                  <Box sx={{ p: 2, textAlign: 'center' }}>
                    <Button variant="outlined" onClick={() => setCurrentView('leads')}>
                      View All Leads
                    </Button>
                  </Box>
                </Card>
              </Box>
            )}

            {/* ════════════ LEADS TABLE ════════════ */}
            {currentView === 'leads' && (
              <Box>
                {/* Toolbar */}
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }} flexWrap="wrap" gap={1}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography variant="h5" fontWeight={700}>All Leads</Typography>
                    <Chip label={filteredLeads.length} size="small" color="primary" />
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                    {['all', 'new', 'contacted', 'converted'].map(f => (
                      <Chip
                        key={f}
                        label={f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
                        color={f === 'all' ? 'default' : statusColorMap[f]}
                        variant={statusFilter === f ? 'filled' : 'outlined'}
                        onClick={() => setStatusFilter(f)}
                        sx={{ cursor: 'pointer' }}
                      />
                    ))}
                    <Button variant="contained" startIcon={<AddIcon />} onClick={() => setAddOpen(true)}>
                      Add Lead
                    </Button>
                  </Stack>
                </Stack>

                {/* Table */}
                {filteredLeads.length === 0 ? (
                  <Paper sx={{ p: 6, textAlign: 'center', borderRadius: 5 }}>
                    <PeopleIcon sx={{ fontSize: 64, color: '#ccc', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">No leads found</Typography>
                    <Typography variant="body2" color="text.disabled" sx={{ mb: 2 }}>
                      Try adjusting your search or filters.
                    </Typography>
                    <Button variant="contained" startIcon={<AddIcon />} onClick={() => setAddOpen(true)}>
                      Add New Lead
                    </Button>
                  </Paper>
                ) : (
                  <TableContainer component={Paper} sx={{ borderRadius: 5 }}>
                    <Table>
                      <TableHead>
                        <TableRow sx={{ '& th': { fontWeight: 700, color: 'text.secondary', fontSize: 13 } }}>
                          <TableCell>#</TableCell>
                          <TableCell>Name</TableCell>
                          <TableCell>Email</TableCell>
                          <TableCell>Phone</TableCell>
                          <TableCell>Source</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell>Created</TableCell>
                          <TableCell align="right">Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {filteredLeads.map((lead, idx) => (
                          <TableRow
                            key={lead.id}
                            hover
                            sx={{ '&:last-child td': { borderBottom: 0 }, cursor: 'pointer' }}
                            onClick={() => setDetailLead(lead)}
                          >
                            <TableCell>{idx + 1}</TableCell>
                            <TableCell>
                              <Stack direction="row" alignItems="center" spacing={1.5}>
                                <Avatar sx={{ bgcolor: statusHexMap[lead.status], width: 36, height: 36, fontSize: 13, fontWeight: 700 }}>
                                  {getInitials(lead.name)}
                                </Avatar>
                                <Box>
                                  <Typography variant="body2" fontWeight={700}>{lead.name}</Typography>
                                  <Typography variant="caption" color="text.secondary">{lead.company}</Typography>
                                </Box>
                              </Stack>
                            </TableCell>
                            <TableCell><Typography variant="body2">{lead.email}</Typography></TableCell>
                            <TableCell><Typography variant="body2">{lead.phone}</Typography></TableCell>
                            <TableCell><Typography variant="body2">{lead.source}</Typography></TableCell>
                            <TableCell><StatusChip status={lead.status} /></TableCell>
                            <TableCell><Typography variant="body2">{lead.createdAt}</Typography></TableCell>
                            <TableCell align="right" onClick={e => e.stopPropagation()}>
                              <Tooltip title="View">
                                <IconButton size="small" onClick={() => setDetailLead(lead)}>
                                  <VisibilityIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Edit Status">
                                <FormControl size="small" sx={{ minWidth: 0 }}>
                                  <Select
                                    value={lead.status}
                                    onChange={e => updateLeadStatus(lead.id, e.target.value)}
                                    variant="standard"
                                    disableUnderline
                                    sx={{ fontSize: 13, '& .MuiSelect-select': { p: 0.5, pl: 1 } }}
                                    renderValue={() => <EditIcon fontSize="small" color="primary" />}
                                  >
                                    <MenuItem value="new">New</MenuItem>
                                    <MenuItem value="contacted">Contacted</MenuItem>
                                    <MenuItem value="converted">Converted</MenuItem>
                                  </Select>
                                </FormControl>
                              </Tooltip>
                              <Tooltip title="Delete">
                                <IconButton size="small" color="error" onClick={() => setDeleteLead(lead)}>
                                  <DeleteIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                )}
              </Box>
            )}
          </Box>
        </Box>

        {/* ════════════ LEAD DETAIL DRAWER ════════════ */}
        <Drawer
          anchor="right"
          open={Boolean(detailLead)}
          onClose={() => { setDetailLead(null); setNewNote(''); }}
          PaperProps={{ sx: { width: { xs: '100%', sm: 420 }, p: 0 } }}
        >
          {detailLead && (
            <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              {/* Header */}
              <Box sx={{ background: gradient, p: 3, color: '#fff', position: 'relative' }}>
                <IconButton
                  onClick={() => { setDetailLead(null); setNewNote(''); }}
                  sx={{ position: 'absolute', right: 8, top: 8, color: '#fff' }}
                >
                  <CloseIcon />
                </IconButton>
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Avatar sx={{ width: 64, height: 64, bgcolor: 'rgba(255,255,255,0.2)', fontSize: 22, fontWeight: 700 }}>
                    {getInitials(detailLead.name)}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ color: '#fff' }}>{detailLead.name}</Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>{detailLead.company}</Typography>
                    <StatusChip status={detailLead.status} />
                  </Box>
                </Stack>
              </Box>

              <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 2.5 }}>
                {/* Info */}
                <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1, textTransform: 'uppercase', letterSpacing: 1, fontSize: 11 }}>Contact Info</Typography>
                <List dense>
                  <ListItem
                    secondaryAction={
                      <IconButton edge="end" size="small" onClick={() => copyToClipboard(detailLead.email)}>
                        <ContentCopyIcon fontSize="small" />
                      </IconButton>
                    }
                  >
                    <ListItemIcon sx={{ minWidth: 36 }}><EmailIcon color="primary" fontSize="small" /></ListItemIcon>
                    <ListItemText primary={detailLead.email} primaryTypographyProps={{ fontSize: 14 }} />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon sx={{ minWidth: 36 }}><PhoneIcon color="primary" fontSize="small" /></ListItemIcon>
                    <ListItemText primary={detailLead.phone || '—'} primaryTypographyProps={{ fontSize: 14 }} />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon sx={{ minWidth: 36 }}><SourceIcon color="primary" fontSize="small" /></ListItemIcon>
                    <ListItemText primary={detailLead.source} primaryTypographyProps={{ fontSize: 14 }} />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon sx={{ minWidth: 36 }}><CalendarTodayIcon color="primary" fontSize="small" /></ListItemIcon>
                    <ListItemText primary={`Created: ${detailLead.createdAt}`} primaryTypographyProps={{ fontSize: 14 }} />
                  </ListItem>
                </List>

                <Divider sx={{ my: 2 }} />

                {/* Status Update */}
                <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1.5, textTransform: 'uppercase', letterSpacing: 1, fontSize: 11 }}>Update Status</Typography>
                <ToggleButtonGroup
                  value={detailLead.status}
                  exclusive
                  onChange={(_, val) => { if (val) updateLeadStatus(detailLead.id, val); }}
                  fullWidth
                  size="small"
                  sx={{ mb: 2 }}
                >
                  <ToggleButton value="new" sx={{ textTransform: 'none', fontWeight: 600, borderRadius: '12px !important' }}>New</ToggleButton>
                  <ToggleButton value="contacted" sx={{ textTransform: 'none', fontWeight: 600 }}>Contacted</ToggleButton>
                  <ToggleButton value="converted" sx={{ textTransform: 'none', fontWeight: 600, borderRadius: '12px !important' }}>Converted</ToggleButton>
                </ToggleButtonGroup>

                <Divider sx={{ my: 2 }} />

                {/* Notes */}
                <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1.5, textTransform: 'uppercase', letterSpacing: 1, fontSize: 11 }}>Notes & Follow‑ups</Typography>
                {detailLead.notes.length === 0 ? (
                  <Typography variant="body2" color="text.disabled" sx={{ mb: 2, fontStyle: 'italic' }}>
                    No notes yet. Add a follow-up below.
                  </Typography>
                ) : (
                  <Box sx={{ mb: 2 }}>
                    {detailLead.notes.map((note, i) => (
                      <Paper
                        key={i}
                        variant="outlined"
                        sx={{
                          p: 1.5,
                          mb: 1,
                          borderRadius: 3,
                          borderLeft: `3px solid ${statusHexMap[detailLead.status]}`,
                          display: 'flex',
                          alignItems: 'flex-start',
                          justifyContent: 'space-between',
                        }}
                      >
                        <Typography variant="body2" sx={{ flex: 1, wordBreak: 'break-word' }}>{note}</Typography>
                        <IconButton size="small" onClick={() => deleteNote(i)} sx={{ ml: 1, mt: -0.5 }}>
                          <DeleteIcon fontSize="small" color="error" />
                        </IconButton>
                      </Paper>
                    ))}
                  </Box>
                )}

                {/* Add note */}
                <Stack direction="row" spacing={1}>
                  <TextField
                    fullWidth
                    multiline
                    minRows={2}
                    maxRows={4}
                    placeholder="Add a follow-up note…"
                    value={newNote}
                    onChange={e => setNewNote(e.target.value)}
                  />
                  <Button
                    variant="contained"
                    sx={{ minWidth: 'auto', px: 2 }}
                    onClick={addNote}
                    disabled={!newNote.trim()}
                  >
                    <NoteAddIcon />
                  </Button>
                </Stack>
              </Box>
            </Box>
          )}
        </Drawer>

        {/* ════════════ ADD LEAD DIALOG ════════════ */}
        <Dialog
          open={addOpen}
          onClose={() => { setAddOpen(false); setForm(emptyForm); setFormErrors({}); }}
          maxWidth="sm"
          fullWidth
          PaperProps={{ sx: { borderRadius: 5 } }}
        >
          <DialogTitle sx={{ fontWeight: 700, pb: 1 }}>Add New Lead</DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 0.5 }}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  label="Full Name"
                  required
                  fullWidth
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  error={!!formErrors.name}
                  helperText={formErrors.name}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  label="Email"
                  required
                  fullWidth
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  error={!!formErrors.email}
                  helperText={formErrors.email}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  label="Phone"
                  fullWidth
                  value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  label="Company"
                  fullWidth
                  value={form.company}
                  onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Lead Source</InputLabel>
                  <Select
                    label="Lead Source"
                    value={form.source}
                    onChange={e => setForm(f => ({ ...f, source: e.target.value }))}
                    sx={{ borderRadius: 3 }}
                  >
                    {sourceOptions.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Status</InputLabel>
                  <Select
                    label="Status"
                    value={form.status}
                    onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
                    sx={{ borderRadius: 3 }}
                  >
                    <MenuItem value="new">New</MenuItem>
                    <MenuItem value="contacted">Contacted</MenuItem>
                    <MenuItem value="converted">Converted</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  label="Initial Note (optional)"
                  fullWidth
                  multiline
                  minRows={2}
                  value={form.note}
                  onChange={e => setForm(f => ({ ...f, note: e.target.value }))}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 2.5, pt: 0 }}>
            <Button onClick={() => { setAddOpen(false); setForm(emptyForm); setFormErrors({}); }}>Cancel</Button>
            <Button variant="contained" onClick={handleAddLead}>Add Lead</Button>
          </DialogActions>
        </Dialog>

        {/* ════════════ DELETE CONFIRM DIALOG ════════════ */}
        <Dialog
          open={Boolean(deleteLead)}
          onClose={() => setDeleteLead(null)}
          PaperProps={{ sx: { borderRadius: 5 } }}
        >
          <DialogTitle sx={{ fontWeight: 700 }}>Delete this lead?</DialogTitle>
          <DialogContent>
            <DialogContentText>
              Are you sure you want to delete <strong>{deleteLead?.name}</strong>? This action cannot be undone.
            </DialogContentText>
          </DialogContent>
          <DialogActions sx={{ p: 2, pt: 0 }}>
            <Button onClick={() => setDeleteLead(null)}>Cancel</Button>
            <Button variant="contained" color="error" onClick={handleDeleteLead}>Delete</Button>
          </DialogActions>
        </Dialog>

        {/* ════════════ SNACKBAR ════════════ */}
        <Snackbar
          open={snack.open}
          autoHideDuration={3000}
          onClose={() => setSnack(s => ({ ...s, open: false }))}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            onClose={() => setSnack(s => ({ ...s, open: false }))}
            severity={snack.severity}
            variant="filled"
            sx={{ width: '100%', borderRadius: 3 }}
          >
            {snack.message}
          </Alert>
        </Snackbar>
      </Box>
    </ThemeProvider>
  );
}

export default App;
