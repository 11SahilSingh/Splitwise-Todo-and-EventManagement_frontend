import React, { useEffect, useState } from "react";
import { Typography, Box, Button, TextField } from "@mui/material";
import axios from "axios";

export default function EventsCards({ value ,refreshData }) {
    const [updating, setUpdating] = useState(false);
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [eventLocation, setEventLocation] = useState("");

    function startEditing() {
        setUpdating(true);
    }

    useEffect(()=>{

    },[updating])

    function submitEdit() {
        axios.put(`http://localhost:8080/event/updateEventData`, {
            eventPkId: value.eventPkId,
            eventTitle: title,
            eventDesc: desc,
            eventStartDateTime: startDate,
            eventEndDateTime: endDate,
            eventLocation: eventLocation
        }).then(() => {
            setUpdating(false);
            refreshData();  
        })
    }

    function deleteData() {
        axios.delete(`http://localhost:8080/event/deleteEventData?EVENT_PK_ID=${value.eventPkId}`)
            .then(() => {
            setUpdating(false);
            refreshData();  
        })
    }

    return (
        <Box >
        <Box sx={{ border: '1px solid gray', padding: 2, margin: 2,boxShadow:3,borderRadius:2 }}>
            {updating ? (
                <TextField fullWidth label="Event Title" onChange={(e) => setTitle(e.target.value)} />
            ) : (
                <Typography variant="h6">{value.eventTitle}</Typography>
            )}

            <br />

            {updating ? (
                <TextField fullWidth label="Event Description" onChange={(e) => setDesc(e.target.value)} />
            ) : (
                <Typography>{value.eventDesc}</Typography>
            )}

            <br />

            {updating ? (
                <>
                    <TextField label="Start Date" onChange={(e) => setStartDate(e.target.value)} />
                    <TextField label="End Date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                </>
            ) : (
                <Typography>{value.eventStartDateTime} --TO-- {value.eventEndDateTime}</Typography>
            )}

            <br />

            {updating ? (
                <TextField fullWidth label="Location" onChange={(e) => setEventLocation(e.target.value)} />
            ):(<Typography>{value.eventLocation}</Typography>
            )}

            <br />

            {updating ? (
                <TextField fullWidth label="Location" onChange={(e) => setEventLocation(e.target.value)} />
            ):(<Typography>
                    {value.eventAttendeeList.map((attendee, index) => (
                    <div key={index}>
                    {attendee.eventUserPersonList && attendee.eventUserPersonList.length > 0
                    ? attendee.eventUserPersonList[0].personName
                    : ""}
                    </div>
                    ))}
                </Typography>
            )}

            <br/>

            <Button color="error" variant="contained" onClick={deleteData}>Delete</Button>

            {updating ? (
                <Button color="primary" variant="contained" onClick={submitEdit}>Submit</Button>
            ):(
                <Button variant="outlined" style={{marginLeft:20}}  onClick={startEditing}>Edit</Button>
            )}
        </Box>
        </Box>
    );
}
