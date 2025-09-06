import { useContext } from "react";
import { UserContext } from "../context/UserContext";

import React, { useState, useEffect } from "react";
import CssBasline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container'
import Typography from "@mui/material/Typography";
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup'

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Avatar from '@mui/material/Avatar'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper';

import axios from "axios";
import TextField from "@mui/material/TextField";

function createData(id, fname, lname, username, avatar) {
  return { id, fname, lname, username, avatar };
}
// id, fname, lname, username, avatar
const rows = [
  createData(1, "Ivy", "Cal", "ivy.cal", "https://www.melivecode.com/users/2.png"), 
  createData(2, "Walter", "Beau", "walter.beau", "https://www.melivecode.com/users/3.png"), 
  createData(3, "Gayla", "Bertrand", "gayla.bertrand", "https://www.melivecode.com/users/4.png"), 
];

function getData(){
  const res = fetch('https://www.melivecode.com/api/users')
    if (!res.ok) {
        throw new Error('Failed to fetch data')
    } 
    return res.json()
}

export default function Users() {
  const { user } = useContext(UserContext); //Login Data
  const [ fname, setFname ] = useState('');
  const [ lname, setLname ] = useState('');
  const [ username, setUsername ] = useState('');
  const [ avatar, setAvatar ] = useState('');

  useEffect(() => {
    axios.get("https://www.melivecode.com/api/users")
      .then((response) => {
        console.log("Fetched data:", response.data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);

  return (
    <React.Fragment>
        <CssBasline />
        <Container maxWidth='lg' sx={{ p:2 }}>
            <Box display='flex'>
                <Box sx={{flexGrow: 1}}>
                    <Typography variant="h6" gutterBottom component='div'>Users Page</Typography>
                </Box>
                <Box>
                    <Button variant='contained' fullWidth>Create</Button>
                </Box>
            </Box>

            <Box>
              <form onSubmit={createData}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField id="fname" label="First Name" variant='outlined' 
                    onChange={(e) => setFname(e.target.value)}/>
                  </Grid> 
                  <Grid item xs={12} sm={6}>
                    <TextField id="lname" label="Last Name" variant='outlined' />
                  </Grid> 
                  <Grid item xs={12} sm={6}>
                    <TextField id="username" label="Username" variant='outlined' />
                  </Grid> 
                  <Grid item xs={12} sm={6}>
                    <TextField id="avatar" label="Avatar" variant='outlined' />
                  </Grid> 
                </Grid>
              </form>
            </Box>

            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell align="center">Avatar</TableCell>
                    <TableCell align="right">First Name</TableCell>
                    <TableCell align="right">Last Name</TableCell>
                    <TableCell align="right">Username</TableCell>
                    <TableCell align="right">Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rows.map((row) => (
                    <TableRow
                      key={row.fname}
                      sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                    >
                      <TableCell component="th" scope="row">{row.id}</TableCell>
                      <tableCell align="center">
                        <Box display="flex" justifyContent="center">
                          <Avatar alt={row.username} src={row.avatar} /> 
                        </Box>  
                      </tableCell>
                      <TableCell align="right">{row.fname}</TableCell>
                      <TableCell align="right">{row.lname}</TableCell>
                      <TableCell align="right">{row.username}</TableCell>
                      <TableCell align="right">
                        <ButtonGroup varient="outlined" aria-label="outlined button group">
                          <Button>Edit</Button>
                          <Button>Delete</Button>  
                        </ButtonGroup> 
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
        </Container>
    </React.Fragment>
  );
}