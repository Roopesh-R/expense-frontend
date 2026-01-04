import { Box, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import Table from "../components/Table";
import FloatButton from "../components/Float";
import axios from "axios";
import { host } from "../components/Api";
export default function () {
  const [expense, setExpense] = useState([]);
  const fetchData = async () => {
    try {
      const res = await axios.get(`${host}/view`);
      // console.log(res)
      if (res.data.success) {
        setExpense(res.data.data);
      }
    } catch (error) {
      console.log(error);
      toast.error(res.data.message);
    }
  }
  console.log(expense);
  //useEffect
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div>
      <Typography sx={{ textAlign: "center", fontWeight: "bold" }}>
        Expense Tracker
      </Typography>
      <Box>
        <Table fetchedData={expense} />
        <FloatButton/>
      </Box>
    </div>
  );
}
