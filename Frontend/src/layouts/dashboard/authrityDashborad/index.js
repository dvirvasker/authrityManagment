/* eslint-disable eqeqeq */
/* eslint-disable import/no-unresolved */
/* eslint-disable prettier/prettier */
/* eslint-disable no-param-reassign */
/* eslint-disable no-useless-computed-key */

/* eslint no-underscore-dangle: 0 */

/**
=========================================================
* Material Dashboard 2 React - v2.1.0
=========================================================

* Product Page: https://www.creative-tim.com/product/material-dashboard-react
* Copyright 2022 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/
/* eslint-disable no-unused-vars */
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import React, { useEffect, useMemo, useState } from "react";

// @mui material components
import { Autocomplete, Box, Button, Dialog, DialogContent } from "@mui/material";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Icon from "@mui/material/Icon";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import { setMiniSidenav, setOpenConfigurator, useMaterialUIController } from "context";

// Material Dashboard 2 React components
import MDBox from "components/MDBox";

// Material Dashboard 2 React example components
import MDButton from "components/MDButton";
import DefaultInfoCard from "examples/Cards/InfoCards/DefaultInfoCard";
import PieChartLabel from "examples/Charts/PieChartLabel";
import Footer from "examples/Footer";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";

// Dashboard components
import VerticalBarChartLabel from "examples/Charts/BarCharts/VerticalBarChartLabel";
import DefaultDoughnutChart from "examples/Charts/DoughnutCharts/DefaultDoughnutChart";

import { CardBody, Col, Container, Form, FormGroup, FormText, Input, Label, Row } from "reactstrap";

// user and auth import
import { authenticate, isAuthenticated, signin } from "auth/index";
import axios from "axios";

const { user } = isAuthenticated();

function Dashboard() {
  const [filterOpen, setFilterOpen] = useState(false);
  //   const [status, setStatus] = useState("בחר");
  const [bankData, setBankData] = useState({});
  const [professionIdList, setProfessionIdList] = useState([]);
  const [temptasks, settemptasks] = useState({});
  const [pikods, setPikods] = useState([]);
  const [ogdas, setOgdas] = useState([]);
  const [hativas, setHativas] = useState([]);
  const [gdods, setGdods] = useState([]);
  const [carTypesData, setCarTypesData] = useState([]);
  const [toAddFile, setToAddFile] = useState(false);

  const [garages, setGarages] = useState([]);
  const [ordersData, setOrdersData] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);

  //   const [area, setArea] = useState("בחר");
  const [carData, setCarData] = useState([]);

  const [chosenPikod, setChosenPikod] = useState("בחר");
  const [chosenOgda, setChosenOgda] = useState("בחר");
  const [chosenHativa, setChosenHativa] = useState("בחר");
  const [chosenGdod, setChosenGdod] = useState("בחר");

  const [isCarFiltered, setIsCarFiltered] = useState(false);
  const [carsList, setCarsList] = useState([]);

  const filteredOgdas = ogdas.filter((ogda) => ogda.pikodId === chosenPikod);
  const filteredHativas = hativas.filter((hativa) => hativa.ogdaId === chosenOgda);
  const filteredGdods = gdods.filter((gdod) => gdod.hativaId === chosenHativa);
  const [data, setData] = useState({
    // commanderNotes: "",
    statuses: [],
    professionId: "",
    numOfAllCreatedRequestToday: 0,
    numOfAllOpenRequest: 0,
    numOfAllRequest: 0,
    numOfStatus25: 0,
    numOfStatus50: 0,
    numOfStatus75: 0,
    numOfStatus100: 0,
    numOfStatus888: 0,
    numOfStatus999: 0,
  });

  const [graph, setGraph] = useState({ graphData: [], graphLabels: [] });

  const gdodArray = [];
  const handleChange = (evt) => {
    const { value, name } = evt.target;
    // console.log(value);
    setData((prev) => ({ ...prev, [name]: value }));
    // if (name === "status") {
    //   setStatus(value);
    // } else if (name === "area") {
    //   setArea(value);
    // } else if (name === "fromDate" || name === "toDate") {
    //   setData({ ...data, [name]: value });
    // } else if (name === "erorrInfo") {
    //   // console.log("sets error array");
    //   setData((prev) => ({
    //     ...prev,
    //     [name]: typeof value === "string" ? value.split(",") : value,
    //   }));
    // }
  };

  // מכניס את כל היחידות מהבנק
  useMemo(() => {
    axios
      .post(`http://localhost:5000/authrityManagmentAPI/Request/getDashboardData`, [])
      .then(async (response) => {
        if (response.data.length > 0) {
          // console.log(response.data[0]);
          setData({
            ...data,
            numOfAllCreatedRequestToday: response.data[0].numOfAllCreatedRequestToday,
            numOfAllOpenRequest: response.data[0].numOfAllOpenRequest,
            numOfAllRequest: response.data[0].numOfAllRequest,
            numOfStatus25: response.data[0].numOfStatus25,
            numOfStatus50: response.data[0].numOfStatus50,
            numOfStatus75: response.data[0].numOfStatus75,
            numOfStatus100: response.data[0].numOfStatus100,
            numOfStatus888: response.data[0].numOfStatus888,
            numOfStatus999: response.data[0].numOfStatus999,
          });
        } else {
          setData({
            // commanderNotes: "",
            statuses: [],
            professionId: "",
            numOfAllCreatedRequestToday: 0,
            numOfAllOpenRequest: 0,
            numOfAllRequest: 0,
            numOfStatus25: 0,
            numOfStatus50: 0,
            numOfStatus75: 0,
            numOfStatus100: 0,
            numOfStatus888: 0,
            numOfStatus999: 0,
          });
        }
        // [...msdArray, ...response.data];
        // console.log(msdArray);
      })
      .catch((error) => {
        console.error(error);
      });
    axios
      .get(`http://localhost:5000/authrityManagmentAPI/Profession/fullData`)
      .then((response) => {
        const temp = response.data.map((item) => ({
          label: `${item.name} - ${item.number}`,
          id: item._id,
          stagesData: item.stagesData,
        }));
        setProfessionIdList(temp);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
    axios
      .get(`http://localhost:5000/authrityManagmentAPI/get_banks`)
      .then((response) => {
        // console.log(response.data.data);
        setBankData(response.data.data);
        setPikods(
          Object.entries(response.data.data.Unit_bank.pikods).map(([key, value]) => ({
            ...value,
            id: key,
          }))
        );
        setOgdas(
          Object.entries(response.data.data.Unit_bank.ogdas).map(([key, value]) => ({
            ...value,
            id: key,
          }))
        );
        setHativas(
          Object.entries(response.data.data.Unit_bank.hativas).map(([key, value]) => ({
            ...value,
            id: key,
          }))
        );
        setGdods(
          Object.entries(response.data.data.Unit_bank.gdods).map(([key, value]) => ({
            ...value,
            id: key,
          }))
        );
      })
      .catch((error) => {});

    axios
      .post(`http://localhost:5000/authrityManagmentAPI/Request/getDashboardDataGraph`, [])
      .then(async (response) => {
        const dataG = response.data.map((d) => d.professionCount);
        const label = response.data.map((l) => l.professionName);
        setGraph({ graphData: dataG, graphLabels: label });
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const isValidGarage = (order, garagesIDs) => {
    if (data.garage === "אחר") {
      return !garagesIDs.includes(order.garage);
    }
    return order.garage === data.garage;
  };

  // מעדכן את רשימת הרכבים המתאימים לפי עץ היחידות שהוכנס
  useEffect(() => {
    // console.log("ubit filter: ");
    // console.log(carData);
    if (chosenGdod !== "בחר") {
      setCarsList(carData.filter((carInfo) => carInfo.gdodId === chosenGdod));
      setIsCarFiltered(true);
    } else if (chosenHativa !== "בחר") {
      setIsCarFiltered(true);

      setCarsList(carData.filter((carInfo) => carInfo.hativaId === chosenHativa));
    } else if (chosenOgda !== "בחר") {
      setCarsList(carData.filter((carInfo) => carInfo.ogdaId === chosenOgda));
      setIsCarFiltered(true);
    } else if (chosenPikod !== "בחר") {
      setCarsList(carData.filter((carInfo) => carInfo.pikodId === chosenPikod));
      setIsCarFiltered(true);
    } else {
      setCarsList([]);
      setIsCarFiltered(false);
    }
  }, [chosenPikod, chosenOgda, chosenHativa, chosenGdod, carData]);
  // מבצע סינון לגרירות לפי הנתונים שהוכנסו
  // useEffect(() => {
  //   const allOrders = ordersData;
  //   // סינון לפי אזור
  //   const filter1 =
  //     data.area === "בחר" ? allOrders : allOrders.filter((order) => order.area === data.area);
  //   // סינון לפי סטטוס
  //   const filter2 =
  //     data.statuses === 0
  //       ? filter1
  //       : filter1.filter((order) => data.statuses.includes(order.status));
  //   // סינון לפי מוסך
  //   const garagesIDs = garages.map((garage) => garage._id);

  //   const filter3 =
  //     data.garage === "בחר" ? filter2 : filter2.filter((order) => isValidGarage(order, garagesIDs));
  //   // סינון לפי תאריך הזמנה מינימלי
  //   const filter4 =
  //     data.fromDate === "" ? filter3 : filter3.filter((order) => order.orderDate >= data.fromDate);
  //   // סינון לפי תאריך הזמנה מקסימלי
  //   const filter5 =
  //     data.toDate === "" ? filter4 : filter4.filter((order) => order.orderDate <= data.toDate);

  //   // סינון לפי תאריך ביקוש מינימלי
  //   const filter6 =
  //     data.fromDamandDate === ""
  //       ? filter5
  //       : filter5.filter((order) => order.demandDate >= data.fromDamandDate);
  //   // סינון לפי תאריך ביקוש מקסימלי
  //   const filter7 =
  //     data.toDamandDate === ""
  //       ? filter6
  //       : filter6.filter((order) => order.demandDate <= data.toDamandDate);

  //   const carsNumberList = carsList.map((carInfo) => carInfo.carnumber);
  //   const filter8 = !isCarFiltered
  //     ? filter7
  //     : filter7.filter((order) => carsNumberList.includes(order.carnumber));

  //   setFilteredOrders(filter8);
  // }, [data, carsList, isCarFiltered]);
  // console.log(filteredOrders);
  //   console.log(garages);

  const addFile = () => (
    <Dialog
      px={5}
      open={toAddFile}
      onClose={() => setToAddFile(false)}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      maxWidth="xl"
    >
      <MDBox variant="gradient" bgColor="mekatnar" coloredShadow="mekatnar" borderRadius="l">
        <DialogContent>{/* <TowingOrderForm /> */}</DialogContent>
      </MDBox>
    </Dialog>
  );

  const statusesArr = [
    { name: "ממתין להתייחסות בה'ד 20", value: "25", color: "info" },
    { name: "ממתין לזימון", value: "50", color: "warning" },
    { name: "ביצע מבחן", value: "75", color: "primary" },
    { name: "הוסמך", value: "100", color: "success" },
    { name: "לא עומד בקריטריונים", value: "888", color: "error" },
    { name: "לא הוסמך", value: "999", color: "error" },
  ];

  // function isInThisWeek(israelDate) {
  //   // Get the current date in Israel time
  //   const currentDateInIsrael = new Date().toLocaleString("en-US", { timeZone: "Asia/Jerusalem" });
  //   const currentIsraelDate = new Date(currentDateInIsrael);

  //   // Set the time to the beginning of the current week (Sunday)
  //   currentIsraelDate.setHours(0, 0, 0, 0);
  //   currentIsraelDate.setDate(currentIsraelDate.getDate() - currentIsraelDate.getDay());

  //   // Set the time of the input date to the beginning of the day
  //   israelDate.setHours(0, 0, 0, 0);

  //   // Check if the input date is within the current week
  //   return (
  //     israelDate >= currentIsraelDate &&
  //     israelDate < new Date(currentIsraelDate.getTime() + 7 * 24 * 60 * 60 * 1000)
  //   );
  // }

  // מערך ההזמנות לפי כל יום בשבוע האחרון
  // const daysArray = [0, 0, 0, 0, 0, 0, 0];
  // filteredOrders.forEach((order) => {
  //   const date = new Date(order.demandDate);
  //   if (isInThisWeek(date)) {
  //     const day = date.getDay();
  //     daysArray[day] += 1;
  //   }
  // });

  // מערך הזמנות לפי גוף מבצע
  // const tzvai = "צבאי";
  // const indexObject = {
  //   "חברה אזרחית - גרירה": 0,
  //   "חברה אזרחית – ניידת שירות": 1,
  //   [tzvai]: 2,
  //   "מוביל כננת": 3,
  // };

  // const executiveBodyArr = [0, 0, 0, 0];
  // const statusCountArr = [0, 0, 0, 0, 0];
  // const statusIndexes = {
  //   ["פתוח"]: 0,
  //   ["ממתין לאישור"]: 1,
  //   ["מוקפא"]: 2,
  //   ["סגור"]: 3,
  //   ["מבוטל"]: 4,
  // };
  // 0 פתוח
  // 1 ממתין לאישור
  // 2 מוקפא
  // 3 סוגר
  // 4 מבוטל

  // filteredOrders.forEach((order) => {
  //   // console.log(`${order.executiveBody} : ${indexObject[order.executiveBody]}`);
  //   const index = indexObject[order.executiveBody];
  //   executiveBodyArr[index] += 1;
  // });
  // console.log(executiveBodyArr);
  // let today = 0;
  // let open = 0;
  // מערך ההזמנות לפי סוג רכב
  // const carTypesCount = {};
  // filteredOrders.forEach((order) => {
  //   const date = new Date(order.demandDate);
  //   statusCountArr[statusIndexes[order.status]] += 1;
  //   if (isInThisWeek(date)) {
  //     const day = date.getDay();
  //     daysArray[day] += 1;
  //   }

  //   const index = indexObject[order.executiveBody];
  //   executiveBodyArr[index] += 1;

  //   const car = carData.find((carEl) => carEl.carnumber === order.carnumber);
  //   if (car) {
  //     if (carTypesCount[car.carTypeId]) {
  //       carTypesCount[car.carTypeId] += 1;
  //     } else {
  //       carTypesCount[car.carTypeId] = 1;
  //     }
  //   }
  //   if (order.orderDate.split("T")[0] === new Date().toISOString().split("T")[0]) {
  //     today += 1;
  //   }
  //   if (order.status === "פתוח") {
  //     open += 1;
  //   }
  // });
  // console.log(statusCountArr);
  // const byNamesArr = [];
  // // console.log(carTypesCount);
  // Object.entries(carTypesCount).forEach(([key, value]) => {
  //   const type = carTypesData.find((el) => el._id === key);
  //   if (type) {
  //     byNamesArr.push({
  //       name: type.carType,
  //       value,
  //     });
  //   }
  // });

  // byNamesArr.sort((a, b) => a.value - b.value);
  // byNamesArr.reverse();
  // const top8 = byNamesArr.slice(0, 8);

  // const [topProfessions, typesNumbers] = [[], []];
  // top8.forEach((top) => {
  //   // typeNames.push(top.name);
  //   typesNumbers.push(top.value);
  // });

  const filterData = () => {
    if (chosenGdod !== "בחר") {
      gdodArray.push(chosenGdod);
    }
    // else if (chosenHativa !== "בחר") {
    //   console.log(bankData.Unit_bank.hativas);
    // }

    const sentData = {
      gdodId: gdodArray,
      status: data.statuses.map((status) => status.value),
      professionId: data.professionId.id,
    };
    axios
      .post(`http://localhost:5000/authrityManagmentAPI/Request/getDashboardData`, sentData)
      .then(async (response) => {
        if (response.data.length > 0) {
          // console.log(response.data[0]);
          setData({
            ...data,
            numOfAllCreatedRequestToday: response.data[0].numOfAllCreatedRequestToday,
            numOfAllOpenRequest: response.data[0].numOfAllOpenRequest,
            numOfAllRequest: response.data[0].numOfAllRequest,
            numOfStatus25: response.data[0].numOfStatus25,
            numOfStatus50: response.data[0].numOfStatus50,
            numOfStatus75: response.data[0].numOfStatus75,
            numOfStatus100: response.data[0].numOfStatus100,
            numOfStatus888: response.data[0].numOfStatus888,
            numOfStatus999: response.data[0].numOfStatus999,
          });
        } else {
          setData({
            // commanderNotes: "",
            statuses: [],
            professionId: "",
            numOfAllCreatedRequestToday: 0,
            numOfAllOpenRequest: 0,
            numOfAllRequest: 0,
            numOfStatus25: 0,
            numOfStatus50: 0,
            numOfStatus75: 0,
            numOfStatus100: 0,
            numOfStatus888: 0,
            numOfStatus999: 0,
          });
        }
        // [...msdArray, ...response.data];
        // console.log(msdArray);
      })
      .catch((error) => {
        console.error(error);
      });

    axios
      .post(`http://localhost:5000/authrityManagmentAPI/Request/getDashboardDataGraph`, sentData)
      .then(async (response) => {
        const dataG = response.data.map((d) => d.professionCount);
        const label = response.data.map((l) => l.professionName);
        setGraph({ graphData: dataG, graphLabels: label });
      })
      .catch((error) => {
        console.error(error);
      });
  };
  // console.log(data.statuses);
  const dashboard = () => (
    <>
      <MDBox
        sx={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 1,
        }}
      >
        <MDButton
          color="mekatnar"
          variant="gradient"
          onClick={() => setFilterOpen((prev) => !prev)}
          sx={{
            marginBottom: 2,
          }}
          // onClick={() => {
          //   // setIsInfoPressed(true);
          //   // setpressedID(hozla._id);
          // }}
          // circular="true"
          size="medium"
          startIcon={<Icon>filter_alt</Icon>}
        >
          סינון
        </MDButton>
      </MDBox>

      {filterOpen && (
        <MDBox py={3}>
          {/* <Row>
            <Col>
              <MDBox
                color="black"
                bgColor="lightGray"
                borderRadius="lg"
                opacity={1}
                p={2}
                sx={{
                  // border : 3,
                  marginTop: 2,
                }}
              >
                <Row>
                  <Col>
                    <h6>תאריך פתיחת ההזמנה</h6>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <FormGroup>
                      <h6 style={{}}>מתאריך</h6>
                      <Input
                        placeholder="מתאריך"
                        type="date"
                        name="fromDate"
                        value={data.fromDate}
                        onChange={handleChange}
                      />
                    </FormGroup>
                  </Col>
                  <Col>
                    <FormGroup>
                      <h6 style={{}}>עד תאריך</h6>
                      <Input
                        placeholder="עד תאריך"
                        type="date"
                        name="toDate"
                        value={data.toDate}
                        onChange={handleChange}
                      />
                    </FormGroup>
                  </Col>
                </Row>
              </MDBox>
            </Col>
          </Row> */}

          <Row>
            <Col>
              <FormGroup>
                <h6>פיקוד</h6>
                <Input
                  placeholder="פיקוד"
                  type="select"
                  name="pikod"
                  value={chosenPikod}
                  onChange={(evt) => {
                    setChosenPikod(evt.target.value);
                  }}
                  disabled={chosenOgda !== "בחר"}
                >
                  <option value="בחר">בחר</option>
                  {pikods.map((pikod) => (
                    <option value={pikod.id}>{pikod.name}</option>
                  ))}
                </Input>
              </FormGroup>
            </Col>

            <Col>
              <FormGroup>
                <h6>אוגדה</h6>
                <Input
                  placeholder="אוגדה"
                  type="select"
                  name="ogda"
                  value={chosenOgda}
                  onChange={(evt) => {
                    setChosenOgda(evt.target.value);
                  }}
                  disabled={chosenHativa !== "בחר" || chosenPikod === "בחר"}
                >
                  <option value="בחר">בחר</option>
                  {filteredOgdas.map((ogda) => (
                    <option value={ogda.id}>{ogda.name}</option>
                  ))}
                </Input>
              </FormGroup>
            </Col>

            <Col>
              <FormGroup>
                <h6>חטיבה</h6>
                <Input
                  placeholder="חטיבה"
                  type="select"
                  name="hativa"
                  value={chosenHativa}
                  onChange={(evt) => {
                    setChosenHativa(evt.target.value);
                  }}
                  disabled={chosenGdod !== "בחר" || chosenOgda === "בחר"}
                >
                  <option value="בחר">בחר</option>
                  {filteredHativas.map((hativa) => (
                    <option value={hativa.id}>{hativa.name}</option>
                  ))}
                </Input>
              </FormGroup>
            </Col>

            <Col>
              <FormGroup>
                <h6>גדוד</h6>
                <Input
                  placeholder="גדוד"
                  type="select"
                  name="gdod"
                  value={chosenGdod}
                  onChange={(evt) => {
                    setChosenGdod(evt.target.value);
                  }}
                  disabled={chosenHativa === "בחר"}
                >
                  <option value="בחר">בחר</option>
                  {filteredGdods.map((gdod) => (
                    <option value={gdod.id}>{gdod.name}</option>
                  ))}
                </Input>
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col>
              <h6 style={{}}>סטטוסים</h6>
            </Col>
          </Row>
          <Row>
            <Col>
              {statusesArr.map((status, index) => (
                <MDButton
                  sx={{
                    marginRight: 2,
                  }}
                  color={status.color}
                  variant={
                    data.statuses.findIndex((obj) => obj.value == status.value) != -1
                      ? "contained"
                      : "outlined"
                  }
                  onClick={() => {
                    // console.log(`status clicked: ${status.name}`);
                    // console.log(data.statuses);
                    const statusesIndex = data.statuses.findIndex(
                      (obj) => obj.value == status.value
                    );
                    const arr = data.statuses;
                    if (statusesIndex != -1) {
                      arr.splice(statusesIndex, 1);
                    } else {
                      arr.push(status);
                    }
                    // console.log(data.statuses);
                    setData({ ...data, statuses: arr });
                  }}
                  value={status.value}
                >
                  {status.name}
                </MDButton>
              ))}
            </Col>
          </Row>
          <Row>
            <Col
              style={{
                justifyContent: "right",
                alignContent: "right",
                textAlign: "right",
              }}
            >
              <h6 style={{}}>מקצוע מבוקש לקידום</h6>
              <Autocomplete
                disablePortal
                id="professionId"
                name="professionId"
                options={professionIdList}
                value={data.professionId}
                selectOnFocus
                onChange={(event, newValue) => {
                  // console.log(newValue);
                  setData({
                    ...data,
                    professionId: newValue != null ? newValue : "",
                    stageId: "",
                    tasks: [],
                  });
                  settemptasks({});
                }} // sx={{ width: 300 }}
                renderInput={(params) => <TextField {...params} label="בחר" />}
              />
            </Col>
          </Row>
          <Row>
            <Col
              style={{
                justifyContent: "left",
                alignContent: "left",
                textAlign: "left",
                marginTop: "1rem",
              }}
            >
              <MDButton
                color="mekatnar"
                variant="gradient"
                onClick={filterData}
                sx={{
                  marginBottom: 2,
                }}
                // onClick={() => {
                //   // setIsInfoPressed(true);
                //   // setpressedID(hozla._id);
                // }}
                // circular="true"
                size="medium"
                startIcon={<Icon>search</Icon>}
              >
                החל סינון{" "}
              </MDButton>
            </Col>
          </Row>
        </MDBox>
      )}
      <Grid container spacing={3}>
        {/* <Grid item xs={6}>
          <Grid container spacing={1}> */}
        <Grid item xs={4}>
          <DefaultInfoCard
            icon="table_view"
            title={`סה"כ בקשות`}
            // description="מספר הזמנות הגרירה שקיימות"
            value={data.numOfAllRequest}
          />
        </Grid>
        <Grid item xs={4}>
          <DefaultInfoCard
            icon="today"
            title="בקשות שנפתחו היום"
            value={data.numOfAllCreatedRequestToday}
          />
        </Grid>
        <Grid item xs={4}>
          <DefaultInfoCard
            icon="table_view"
            title="בקשות פתוחות"
            value={data.numOfAllOpenRequest}
          />
        </Grid>
        {/* </Grid>
        </Grid> */}

        <Grid item xs={6}>
          <VerticalBarChartLabel
            icon={{ color: "mekatnar", component: "assignment" }}
            title="מקצועות"
            description="כמות בקשות לפי מקצוע"
            chart={{
              labels: graph.graphLabels,
              datasets: [
                {
                  label: "מקצוע",
                  color: "mekatnar",
                  data: graph.graphData,
                },
              ],
            }}
          />
        </Grid>
        <Grid item xs={6}>
          <PieChartLabel
            icon={{ color: "mekatnar", component: "pie_chart" }}
            title="סטטוס"
            description="כמות בקשות לפי סטטוס"
            chart={{
              labels: statusesArr.map((statusLabel) => statusLabel.name),
              datasets: {
                label: "סטטוס הזמנה",
                backgroundColors: statusesArr.map((statusColor) => statusColor.color),
                data: [
                  data.numOfStatus25,
                  data.numOfStatus50,
                  data.numOfStatus75,
                  data.numOfStatus100,
                  data.numOfStatus888,
                  data.numOfStatus999,
                ],
              },
            }}
          />
        </Grid>
      </Grid>
    </>
  );

  return (
    <DashboardLayout>
      <DashboardNavbar />
      {addFile()}
      {dashboard()}
      <Footer />
    </DashboardLayout>
  );
}

export default Dashboard;
