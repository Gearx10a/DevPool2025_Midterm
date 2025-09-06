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

function createData(id, datatime, food, idUser, username, like, image) {
  return {id, datatime, food, idUser, username, like, image };
}
// ID, DataTime, food, ID User, Username, Like, Image
const rows = [
  createData(1, "2025.01.31-18.00", "ข้าวมันไก่", 1, "ivy.cal", 3, 
    "https://thainipponfoods.com/wp-content/uploads/2022/05/rice-steamed-with-chicken-breast-2-1024x609.jpg"), 
  createData(2, "2025.01.10-10.00", "ต้มยำกุ้ง", 1, "ivy.cal", 3,
    "https://www.jmthaifood.com/wp-content/uploads/2020/01/%E0%B8%95%E0%B9%89%E0%B8%A1%E0%B8%A2%E0%B8%B3%E0%B8%81%E0%B8%B8%E0%B9%89%E0%B8%87-1.jpg"), 
  createData(3, "2025.01.10-10.00", "ขนมชั้น", 3, "gayla.bertrand", 1, 
    "https://img.kapook.com/u/2024/wanwanat/pandan-layer-cake.jpg"), 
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
                    <Typography variant="h6" gutterBottom component='div'>Favorite Page</Typography>
                </Box>
                <Box>
                    <Button variant='contained' fullWidth>Search</Button>
                </Box>
            </Box>

            <Box>
              <form onSubmit={createData}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField id="idFood" label="ID Food" variant='outlined' 
                    onChange={(e) => setFname(e.target.value)}/>
                  </Grid> 
                  <Grid item xs={12} sm={6}>
                    <TextField id="foodName" label="Food Name" variant='outlined' />
                  </Grid> 
                  <Grid item xs={12} sm={6}>
                    <TextField id="idUser" label="ID User" variant='outlined' />
                  </Grid> 
                  <Grid item xs={12} sm={6}>
                    <TextField id="username" label="Username" variant='outlined' />
                  </Grid> 
                  <Grid item xs={12} sm={6}>
                    <TextField id="datetime" label="Datetime" variant='outlined' />
                  </Grid> 
                </Grid>
              </form>
            </Box>

            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell align="right">Image</TableCell>
                    <TableCell align="right">Food Name</TableCell>
                    <TableCell align="right">ID User</TableCell>
                    <TableCell align="right">Username</TableCell>
                    <TableCell align="right">Datetime</TableCell>
                    <TableCell align="right">Like</TableCell>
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
                      <tableCell align="right">
                        <Box display="flex" justifyContent="center">
                          <Avatar alt={row.username} src={row.image} /> 
                        </Box>
                      </tableCell>
                      <TableCell align="right">{row.food}</TableCell>
                      <TableCell align="right">{row.idUser}</TableCell>
                      <TableCell align="right">{row.username}</TableCell>
                      <TableCell align="right">{row.datatime}</TableCell>
                      <TableCell align="right">
                          <ButtonGroup varient="outlined" aria-label="outlined button group">
                            <Button>{row.like} Like</Button>
                          </ButtonGroup>                         
                      </TableCell>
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