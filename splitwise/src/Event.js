import React, { useState, useEffect } from "react";
import {
  Button,
  Box,
  AppBar,
  Toolbar,
  Typography,
  TextField,
  Chip,
  Snackbar,
  Alert,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";
//import { FontAwesomeIcon } from "@fontawesome/react-fontawesome";
//import { faClose } from "@fontawesome/free-solid-svg-icons";
import axios from "axios";
import EventsCards from "./EventsCards";

export default function Event() {
  const [activeView, setActiveView] = useState(null);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [atendees, setAtendees] = useState([]);
  const [attendeeList, setAttendeeList] = useState([]);
  const [totalData, setTotalData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  const handleClose = (event, reason) => {
    if (reason === "clickaway") return;
    setOpen(false);
  };

  function fetchEvents() {
    axios
      .get(`http://localhost:8080/event/getEventData?EVENT_PK_ID=null`)
      .then((result) => {
        setTotalData(result.data);
        setLoading(false);
      });

    axios
      .get(
        `http://localhost:8080/event/GetEventUserPersonData?PERSON_PK_ID=null`
      )
      .then((res) => {
        setAtendees(res.data);
      });
  }

  useEffect(() => {
    fetchEvents();
  }, []);

  
  function getList() {
    return attendeeList.map((attendee) => ({
      personFkId: attendee,
      eventFkId: null,
    }));
  }

  function addData() {
    const eventAttendeeListData = getList();
    
    axios
      .post(`http://localhost:8080/event/postEventData`, {
        eventTitle: title,
        eventDesc: desc,
        eventStartDateTime: startDate,
        eventEndDateTime: endDate,
        eventLocation: eventLocation,
        eventAttendeeList: eventAttendeeListData,
      })
      .then((res) => {
        setActiveView("events");
        setOpen(true);
        setTitle("");
        setDesc("");
        setStartDate("");
        setEndDate("");
        setEventLocation("");
        setAttendeeList([]);
        fetchEvents();
      });
  }

  return (
    <Box>
      <AppBar sx={{ marginBottom: 2 }}>
        <Toolbar>
          <Button color="inherit" onClick={() => setActiveView("events")}>
            Events
          </Button>
          <Button color="inherit" onClick={() => setActiveView("addEvent")}>
            Add Events
          </Button>
        </Toolbar>
      </AppBar>

      {activeView === "addEvent" && (
        <Box style={{ display: "flex", justifyContent: "center" }}>
          <Box
            style={{
              width: 580,
              border: "0.5px solid #acacacff",
              marginTop: 100,
              marginRight: 100,
            }}
          >
            <Box
              style={{
                display: "flex",
                width: "fullWidth",
                backgroundColor: "#1976d2",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography
                style={{
                  color: "white",
                  padding: "10px",
                }}
              >
                Please Add Data
              </Typography>
              <Button
                style={{
                  width: 5,
                  color: "white",
                  display: "flex",
                  marginLeft: "auto",
                }}
                variant="error"
                // endIcon={<FontAwesomeIcon icon={faClose} />}
                onClick={() => setActiveView(null)}
              />
            </Box>

            <TextField
              label="Event Title"
              variant="outlined"
              style={{ width: 500, padding: 14 }}
              value={title}
      
              onChange={(e) => setTitle(e.target.value)}
            />

            <br />

            <TextField
              label="Description"
              multiline
              variant="outlined"
              style={{ width: 500, padding: 14 }}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />

            <br />

            <TextField
              label="Start Date"
              variant="outlined"
              style={{ width: 236, padding: 14 }}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />

            <TextField
              label="End Date"
              variant="outlined"
              style={{ width: 236, padding: 14 }}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />

            <br />

            <TextField
              label="Event Location"
              variant="outlined"
              style={{ width: 500, padding: 14 }}
              value={eventLocation}
              onChange={(e) => setEventLocation(e.target.value)}
            />
            <br />

            <FormControl fullWidth sx={{ margin: 2, width: 500 }}>
              <Select
                multiple
                value={attendeeList}
                onChange={(e) => setAttendeeList(e.target.value)}
                renderValue={(selected) => (
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                    {selected.length > 0 ? (
                      selected.map((id) => {
                        const person = atendees.find(
                          (a) => a.personPkId === id
                        );
                        return (
                          <Chip
                            key={id}
                            label={person?.personName || "Unknown"}
                          />
                        );
                      })
                    ) : (
                      <em>No Attendees Selected</em>
                    )}
                  </Box>
                )}
              >
                {atendees.map((atendee) => (
                  <MenuItem key={atendee.personPkId} value={atendee.personPkId}>
                    {atendee.personName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <br />

            <Button
              variant="contained"
              style={{ margin: 14 }}
              onClick={addData}
            >
              SUBMIT
            </Button>
          </Box>
        </Box>
      )}

      {activeView === "events" && (
        <>
          {!loading &&
            totalData.map((event) => (
              <Box key={event.eventPkId} style={{ marginTop: 70 }}>
                <EventsCards value={event} refreshData={fetchEvents} />
              </Box>
            ))}
        </>
      )}

      <Snackbar
        open={open}
        autoHideDuration={1000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={handleClose} severity="success" sx={{ width: "100%" }}>
          🎉 Data saved successfully! Have a great day! 😄
        </Alert>
      </Snackbar>
    </Box>
  );
}
