"use client";

import { useState, forwardRef } from "react";
import {
    Dialog, DialogContent, IconButton, Grid, TextField, Button, Typography,
    Stack, InputAdornment, useMediaQuery, Slide, Box
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import CalendarMonthOutlined from "@mui/icons-material/CalendarMonthOutlined";
import RemoveRounded from "@mui/icons-material/RemoveRounded";
import AddRounded from "@mui/icons-material/AddRounded";
import { LocalizationProvider, MobileDatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';

const GOLD = "#C7A574";

// slide-down transition
const Transition = forwardRef(function Transition(props, ref) {
    return <Slide direction="down" ref={ref} {...props} />;
});

export default function BookingDialog({ open, onClose, onSubmit }) {
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));

    const [data, setData] = useState({
        name: "", email: "", phone: "",
        checkin: null, checkout: null,
        rooms: 0, adults: 0, children: 0,
    });
    const [touched, setTouched] = useState({});

    const setField = (k) => (v) =>
        setData((s) => ({ ...s, [k]: v?.target ? v.target.value : v }));
    const bump = (k, d) =>
        setData((s) => ({ ...s, [k]: Math.max(0, (s[k] || 0) + d) }));

    // simple validation
    const errors = {
        name: touched.name && !data.name ? "Required" : "",
        email:
            touched.email && (!data.email || !/^\S+@\S+\.\S+$/.test(data.email))
                ? "Valid email required"
                : "",
        dates:
            touched.dates && (!data.checkin || !data.checkout)
                ? "Both dates required"
                : "",
    };

    // shared pill styles
    const pill = {
        "& .MuiOutlinedInput-root": {
            height: 48,
            borderRadius: 9999,
            backgroundColor: "#fff",
            "& fieldset": { borderColor: GOLD },
            "&:hover fieldset": { borderColor: GOLD },
            "&.Mui-focused fieldset": { borderColor: GOLD },
        },
        "& input": { padding: "12px 14px" },
    };
    const labelSx = { fontWeight: 700, fontSize: 14, color: "#2f2f2f", mb: 1 };

    const submit = () => {
        setTouched({ name: true, email: true, dates: true });
        if (errors.name || errors.email || errors.dates) return;
        onSubmit?.(data);
        onClose?.();
    };

    const Counter = ({ value, onDec, onInc, ariaLabel }) => (
        <Box
            sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                border: `1.5px solid ${GOLD}`,
                borderRadius: 9999,
                height: 48,
                px: 1,
                background: "#fff",
            }}
            aria-label={ariaLabel}
        >
            <IconButton size="small" onClick={onDec} aria-label="decrease" sx={{ color: GOLD }}>
                <RemoveRounded />
            </IconButton>
            <Typography sx={{ minWidth: 22, textAlign: "center", fontWeight: 600 }}>
                {value}
            </Typography>
            <IconButton size="small" onClick={onInc} aria-label="increase" sx={{ color: GOLD }}>
                <AddRounded />
            </IconButton>
        </Box>
    );

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="lg"
            fullScreen={fullScreen}
            TransitionComponent={Transition}
            slotProps={{ backdrop: { style: { backdropFilter: "blur(3px)" } } }}
            PaperProps={{
                sx: {
                    borderRadius: fullScreen ? 0 : "22px",
                    overflow: "hidden",
                    boxShadow: "0 12px 30px rgba(0,0,0,.16)",
                },
            }}
        >
            <DialogContent sx={{ p: { xs: 2, md: 2.75 }, position: "relative" }}>
                {/* Close X on the TOP-RIGHT */}
                <IconButton
                    onClick={onClose}
                    aria-label="close"
                    sx={{
                        position: "absolute",
                        top: 10,
                        right: 10,
                        color: GOLD,
                        p: 1.25,
                        "& svg": { fontSize: 24 }
                    }}
                >
                    <CloseIcon />
                </IconButton>

                {/* Row: labels + fields (each label above its control) */}
                {/* Full-width text inputs row */}
                <Grid className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">

                    <Grid item xs={12} md={4}>
                        <Typography sx={labelSx}>Name</Typography>
                        <TextField
                            fullWidth placeholder="Your Name"
                            value={data.name}
                            onChange={setField("name")}
                            onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                            error={!!errors.name} helperText={errors.name}
                            sx={pill} aria-label="Your Name"
                        />
                    </Grid>

                    <Grid item xs={12} md={4}>
                        <Typography sx={labelSx}>Email</Typography>
                        <TextField
                            fullWidth type="email" placeholder="Your Email ID"
                            value={data.email}
                            onChange={setField("email")}
                            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                            error={!!errors.email} helperText={errors.email}
                            sx={pill} aria-label="Your Email ID"
                        />
                    </Grid>

                    <Grid item xs={12} md={4}>
                        <Typography sx={labelSx}>Mobile</Typography>
                        <TextField
                            fullWidth placeholder="Your Mobile Number"
                            value={data.phone}
                            onChange={setField("phone")}
                            sx={pill} aria-label="Phone"
                        />
                    </Grid>
                </Grid>

                <Grid container spacing={2.25} alignItems="flex-start">
                    {/* Check-in */}
                    <Grid item xs={12} md={2.4}>
                        <Typography sx={labelSx}>Check-in</Typography>
                        <LocalizationProvider dateAdapter={AdapterDayjs} >
                            <DemoContainer components={['DatePicker']} sx={{
                                paddingTop: 0,
                                borderRadius: 9999,
                                border: "1px solid #B6986C",
                                transition: "box-shadow 150ms, border-color 150ms",

                                "&:hover": {
                                    borderColor: "#B6986C",
                                },

                                // Keyboard focus ring
                                "&:focus-visible": {
                                    outline: "2px solid #B6986C", // prevent default outline jump
                                    boxShadow: "0 0 0 3px rgba(182, 152, 108, 0.4)", // ring
                                },

                                // Mouse focus fallback (if needed)
                                "&:focus": {
                                    outline: "2px solid #B6986C",
                                    boxShadow: "0 0 0 3px rgba(182, 152, 108, 0.35)",
                                },
                            }}
                            >
                                <DatePicker
                                    value={data.checkin}
                                    onChange={(v) => setField("checkin")(v)}
                                    format="DD-MM-YYYY"
                                    closeOnSelect
                                    slots={{ openPickerIcon: CalendarMonthOutlined }}
                                    slotProps={{
                                        textField: {
                                            fullWidth: true,
                                            placeholder: "dd-mm-yyyy",
                                            sx: pill,
                                            InputProps: { readOnly: true }, // let calendar control the value
                                        },
                                        openPickerButton: { color: "inherit" },
                                    }}
                                    
                                />
                            </DemoContainer>
                        </LocalizationProvider>
                    </Grid>

                    {/* Check-out */}
                    <Grid item xs={12} md={2.4}>
                        <Typography sx={labelSx}>Check-out</Typography>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={['DatePicker']} sx={{
                                paddingTop: 0,
                                borderRadius: 9999,
                                border: "1px solid #B6986C",
                                transition: "box-shadow 150ms, border-color 150ms",

                                "&:hover": {
                                    borderColor: "#B6986C",
                                },

                                // Keyboard focus ring
                                "&:focus-visible": {
                                    outline: "2px solid #B6986C", // prevent default outline jump
                                    boxShadow: "0 0 0 3px rgba(182, 152, 108, 0.4)", // ring
                                },

                                // Mouse focus fallback (if needed)
                                "&:focus": {
                                    outline: "2px solid #B6986C",
                                    boxShadow: "0 0 0 3px rgba(182, 152, 108, 0.35)",
                                },
                            }}>

                                <DatePicker
                                    value={data.checkout}
                                    onChange={(v) => setField("checkout")(v)}
                                    format="DD-MM-YYYY"
                                    closeOnSelect
                                    slots={{ openPickerIcon: CalendarMonthOutlined }}
                                    slotProps={{
                                        textField: {
                                            fullWidth: true,
                                            placeholder: "dd-mm-yyyy",
                                            sx: pill,
                                            InputProps: { readOnly: true },
                                        },
                                        openPickerButton: { color: "inherit" },
                                    }}
                                />
                            </DemoContainer>
                        </LocalizationProvider>
                    </Grid>


                    {/* Rooms */}
                    <Grid item xs={12} md={2.4}>
                        <Typography sx={labelSx}>Rooms</Typography>
                        <Counter
                            value={data.rooms}
                            onDec={() => bump("rooms", -1)}
                            onInc={() => bump("rooms", +1)}
                            ariaLabel="Rooms"
                        />
                    </Grid>

                    {/* Adults */}
                    <Grid item xs={12} md={2.4}>
                        <Typography sx={labelSx}>Adults</Typography>
                        <Counter
                            value={data.adults}
                            onDec={() => bump("adults", -1)}
                            onInc={() => bump("adults", +1)}
                            ariaLabel="Adults"
                        />
                    </Grid>

                    {/* Children + CTA */}
                    <Grid item xs={12} md={2.4}>
                        <Typography sx={labelSx}>Children</Typography>
                        <Stack direction="row" spacing={1.5} alignItems="center">
                            <Counter
                                value={data.children}
                                onDec={() => bump("children", -1)}
                                onInc={() => bump("children", +1)}
                                ariaLabel="Children"
                            />
                            <Button
                                onClick={() => {
                                    setTouched({ name: true, email: true, dates: true });
                                    if (!errors.name && !errors.email && !errors.dates) {
                                        onSubmit?.(data);
                                        onClose?.();
                                    }
                                }}
                                variant="contained"
                                sx={{
                                    bgcolor: GOLD,
                                    "&:hover": { bgcolor: GOLD },
                                    color: "#fff",
                                    height: 48,
                                    px: 3,
                                    borderRadius: 9999,
                                    fontWeight: 700,
                                    whiteSpace: "nowrap",
                                }}
                            >
                                BOOK NOW
                            </Button>
                        </Stack>
                    </Grid>


                </Grid>
            </DialogContent>
        </Dialog>
    );
}
