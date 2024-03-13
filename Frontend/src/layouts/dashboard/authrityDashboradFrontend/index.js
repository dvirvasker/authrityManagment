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
  const [requestsData, setRequestsData] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);

  //   const [area, setArea] = useState("בחר");
  const [carData, setCarData] = useState([]);

  const [chosenPikod, setChosenPikod] = useState("בחר");
  const [chosenOgda, setChosenOgda] = useState("בחר");
  const [chosenHativa, setChosenHativa] = useState("בחר");
  const [chosenGdod, setChosenGdod] = useState("בחר");

  const filteredOgdas = ogdas.filter((ogda) => ogda.pikodId === chosenPikod);
  const filteredHativas = hativas.filter((hativa) => hativa.ogdaId === chosenOgda);
  const filteredGdods = gdods.filter((gdod) => gdod.hativaId === chosenHativa);
  const [data, setData] = useState({
    // commanderNotes: "",
    statuses: [],
    statusesValue: [],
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
  const todaysDate = new Date().toISOString();

  useEffect(async () => {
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
  }, []);
  // מכניס את כל היחידות מהבנק
  useMemo(async () => {
    if (user.admin == "0" || user.admin == "2" || user.admin == "3" || user.admin == "6") {
      axios
        .post(`http://localhost:5000/authrityManagmentAPI/Request/getRequestFullData`)
        .then(async (response) => {
          if (response.data.length > 0) {
            if (Object.keys(bankData).length !== 0) {
              response.data.forEach((r) => {
                if (bankData.Unit_bank.gdods[r.gdodId]) {
                  const gdodT = bankData.Unit_bank.gdods[r.gdodId];
                  r.gdodName = gdodT.name;
                  r.hativaId = gdodT.hativaId;
                  const hativaT = bankData.Unit_bank.hativas[r.hativaId];
                  r.hativaName = hativaT.name;
                  r.ogdaId = hativaT.ogdaId;
                  const ogdaT = bankData.Unit_bank.ogdas[r.ogdaId];
                  r.ogdaName = ogdaT.name;
                  r.pikodId = ogdaT.pikodId;
                  const pikodT = bankData.Unit_bank.pikods[r.pikodId];
                  r.pikodName = pikodT.name;
                } else {
                  r.gdodName = "";
                  r.hativaName = "";
                  r.ogdaName = "";
                  r.pikodName = "";
                  r.hativaId = "";
                  r.ogdaId = "";
                  r.pikodId = "";
                }
              });
              setRequestsData(response.data);
              setFilteredRequests(response.data);
            }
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
          // console.log(temp);
        })
        .catch((error) => {
          // console.log(error);
        });
    } else if (user.admin == "5") {
      setChosenPikod(user.pikod);
      let body;
      if (bankData != {}) {
        body = {
          gdods: bankData.Unit_bank?.Top[user.pikod],
        };
        if (!body.gdods) {
          body = {
            gdods: ["999"],
          };
        }
      }

      axios
        .post(
          `http://localhost:5000/authrityManagmentAPI/Request/getRequestFullDataByPikod/${user.pikod}`,
          body
        )
        .then(async (response) => {
          if (response.data.length > 0) {
            if (Object.keys(bankData).length !== 0) {
              response.data.forEach((r) => {
                if (bankData.Unit_bank.gdods[r.gdodId]) {
                  const gdodT = bankData.Unit_bank.gdods[r.gdodId];
                  r.gdodName = gdodT.name;
                  r.hativaId = gdodT.hativaId;
                  const hativaT = bankData.Unit_bank.hativas[r.hativaId];
                  r.hativaName = hativaT.name;
                  r.ogdaId = hativaT.ogdaId;
                  const ogdaT = bankData.Unit_bank.ogdas[r.ogdaId];
                  r.ogdaName = ogdaT.name;
                  r.pikodId = ogdaT.pikodId;
                  const pikodT = bankData.Unit_bank.pikods[r.pikodId];
                  r.pikodName = pikodT.name;
                } else {
                  r.gdodName = "";
                  r.hativaName = "";
                  r.ogdaName = "";
                  r.pikodName = "";
                  r.hativaId = "";
                  r.ogdaId = "";
                  r.pikodId = "";
                }
              });
              setRequestsData(response.data);
              setFilteredRequests(response.data);
            }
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
          // console.log(temp);
        })
        .catch((error) => {
          // console.log(error);
        });
    } else if (user.admin == "4") {
      axios
        .post(
          `http://localhost:5000/authrityManagmentAPI/Request/getRequestFullDataID/${user.personalnumber}`
        )
        .then(async (response) => {
          if (response.data.length > 0) {
            if (Object.keys(bankData).length !== 0) {
              response.data.forEach((r) => {
                if (bankData.Unit_bank.gdods[r.gdodId]) {
                  const gdodT = bankData.Unit_bank.gdods[r.gdodId];
                  r.gdodName = gdodT.name;
                  r.hativaId = gdodT.hativaId;
                  const hativaT = bankData.Unit_bank.hativas[r.hativaId];
                  r.hativaName = hativaT.name;
                  r.ogdaId = hativaT.ogdaId;
                  const ogdaT = bankData.Unit_bank.ogdas[r.ogdaId];
                  r.ogdaName = ogdaT.name;
                  r.pikodId = ogdaT.pikodId;
                  const pikodT = bankData.Unit_bank.pikods[r.pikodId];
                  r.pikodName = pikodT.name;
                } else {
                  r.gdodName = "";
                  r.hativaName = "";
                  r.ogdaName = "";
                  r.pikodName = "";
                  r.hativaId = "";
                  r.ogdaId = "";
                  r.pikodId = "";
                }
              });
              setRequestsData(response.data);
              setFilteredRequests(response.data);
            }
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
          // console.log(temp);
        })
        .catch((error) => {
          // console.log(error);
        });
    }
  }, [bankData]);

  const filteruse = () => {
    const beforfilter = filteredRequests;
    // // console.log(beforfilter);
    let filter1 = [];
    // console.log(pikods);
    if (chosenPikod == "בחר" || chosenPikod == undefined || chosenPikod == "") {
      filter1 = beforfilter;
    } else {
      filter1 = beforfilter.filter((el) => el.pikodId == chosenPikod);
    }

    let filter2 = [];

    if (chosenOgda == "בחר" || chosenOgda == undefined || chosenOgda == "") {
      filter2 = filter1;
    } else {
      filter2 = beforfilter.filter((el) => el.ogdaId == chosenOgda);
    }

    let filter3 = [];

    if (chosenHativa == "בחר" || chosenHativa == undefined || chosenHativa == "") {
      filter3 = filter2;
    } else {
      filter3 = filter2.filter((el) => el.hativaId == chosenHativa);
    }

    let filter4 = [];

    if (chosenGdod == "בחר" || chosenGdod == undefined || chosenGdod == "") {
      filter4 = filter3;
    } else {
      filter4 = filter3.filter((el) => el.gdodId == chosenGdod);
    }

    let filter5 = [];

    filter5 =
      data.statusesValue === 0 || data.statusesValue.length === 0
        ? filter4
        : filter4.filter((order) => data.statusesValue.includes(order.status));

    let filter6 = [];

    // console.log(data.professionId);
    // console.log(
    //   data.professionId == "בחר" || data.professionId == undefined || data.professionId == null
    // );
    if (
      data.professionId.length === 0 ||
      data.professionId == "בחר" ||
      data.professionId == undefined ||
      data.professionId == null
    ) {
      filter6 = filter5;
    } else {
      filter6 = filter5.filter((el) => el.professionId == data.professionId.id);
    }
    // console.log(filter6);
    setRequestsData(filter6);
  };

  useEffect(async () => {
    filteruse();
  }, [chosenPikod, chosenOgda, chosenHativa, chosenGdod, data.professionId, data.statusesValue]);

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
    { name: "נקבע זימון", value: "75", color: "primary" },
    { name: "ביצע מבחן", value: "85", color: "info" },
    { name: "הוסמך", value: "100", color: "success" },
    { name: "לא עומד בקריטריונים", value: "888", color: "error" },
    { name: "לא הוסמך", value: "999", color: "error" },
  ];
  const statusesNumber = {
    ["25"]: 0,
    ["50"]: 1,
    ["75"]: 2,
    ["85"]: 3,
    ["100"]: 4,
    ["888"]: 5,
    ["999"]: 6,
  };
  let numOfAllCreatedRequestToday = 0;
  let numOfAllOpenRequest = 0;
  let numOf25Precents = 0;
  let numOf50Precents = 0;
  const statusDataArr = [0, 0, 0, 0, 0, 0, 0];
  const topProfessionsArr = {};
  const stages = {};
  requestsData.forEach((requestElement) => {
    if (requestElement.createdAt.split("T")[0] === todaysDate.split("T")[0]) {
      numOfAllCreatedRequestToday += 1;
    }
    if (
      requestElement.status === "25" ||
      requestElement.status === "50" ||
      requestElement.status === "75"
    ) {
      numOfAllOpenRequest += 1;
    }
    if (requestElement.status === "25") {
      numOf25Precents += 1;
    }
    if (requestElement.status === "50") {
      numOf50Precents += 1;
    }
    const index = statusesNumber[requestElement.status];
    statusDataArr[index] += 1;

    const profession = professionIdList.find(
      (professionEl) => professionEl.id === requestElement.professionId
    );
    if (profession) {
      if (topProfessionsArr[profession.id]) {
        topProfessionsArr[profession.id] += 1;
      } else {
        topProfessionsArr[profession.id] = 1;
      }
    }
    if (requestElement.stageId) {
      if (stages[requestElement.stageId]) {
        stages[requestElement.stageId] += 1;
      } else {
        stages[requestElement.stageId] = 1;
      }
    }
  });

  // console.log(stages);

  const [typeNames, typesNumbers] = [[], []];
  const byNamesArr = [];
  Object.entries(topProfessionsArr).forEach(([key, value]) => {
    const type = professionIdList.find((el) => el.id === key);
    if (type) {
      byNamesArr.push({
        name: type.label,
        stage: type.stagesData,
        value,
      });
    }
  });

  const byStagesNamesArr = [];
  Object.entries(stages).forEach(([key, value]) => {
    byStagesNamesArr.push({
      key,
      value,
    });
  });

  byNamesArr.sort((a, b) => a.value - b.value);
  byNamesArr.reverse();
  const top10 = byNamesArr.slice(0, 10);
  // const topStagesArr = {};

  top10.forEach((top) => {
    // const stage = top.stage.find((stageEl) => stageEl._id === stages[stageEl._id]);
    // console.log(stage);
    // if (stage) {
    //   stage.forEach((oneStage) => {
    //     if (topStagesArr[oneStage]) {
    //       topStagesArr[oneStage] += 1;
    //     } else {
    //       topStagesArr[oneStage] = 1;
    //     }
    //   });
    // }

    typeNames.push(top.name);
    typesNumbers.push(top.value);
  });

  // const filterData = () => {
  //   if (chosenGdod !== "בחר") {
  //     gdodArray.push(chosenGdod);
  //   } else if (chosenHativa !== "בחר") {
  //     console.log(bankData.Unit_bank.hativas);
  //   }

  //   const sentData = {
  //     gdodId: gdodArray,
  //     status: data.statuses.map((status) => status.value),
  //     professionId: data.professionId.id,
  //   };
  //   axios
  //     .post(`http://localhost:5000/authrityManagmentAPI/Request/getDashboardData`, sentData)
  //     .then(async (response) => {
  //       if (response.data.length > 0) {
  //         console.log(response.data[0]);
  //         setData({
  //           ...data,
  //           numOfAllCreatedRequestToday: response.data[0].numOfAllCreatedRequestToday,
  //           numOfAllOpenRequest: response.data[0].numOfAllOpenRequest,
  //           numOfAllRequest: response.data[0].numOfAllRequest,
  //           numOfStatus25: response.data[0].numOfStatus25,
  //           numOfStatus50: response.data[0].numOfStatus50,
  //           numOfStatus75: response.data[0].numOfStatus75,
  //           numOfStatus100: response.data[0].numOfStatus100,
  //           numOfStatus888: response.data[0].numOfStatus100,
  //           numOfStatus999: response.data[0].numOfStatus999,
  //         });
  //       } else {
  //         setData({
  //           // commanderNotes: "",
  //           statuses: [],
  //           professionId: "",
  //           numOfAllCreatedRequestToday: 0,
  //           numOfAllOpenRequest: 0,
  //           numOfAllRequest: 0,
  //           numOfStatus25: 0,
  //           numOfStatus50: 0,
  //           numOfStatus75: 0,
  //           numOfStatus100: 0,
  //           numOfStatus888: 0,
  //           numOfStatus999: 0,
  //         });
  //       }
  //       // [...msdArray, ...response.data];
  //       // console.log(msdArray);
  //     })
  //     .catch((error) => {
  //       console.error(error);
  //     });
  // };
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
        <MDBox py={2}>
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
          <MDBox
            shadow="xl"
            coloredShadow="mekatnar"
            // bgColor="lightGray"
            borderRadius="lg"
            opacity={1}
            p={2}
            mb={2}
          >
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
                    disabled={user.admin === "5" || chosenOgda !== "בחר"}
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
                      setData({
                        ...data,
                        statuses: arr,
                        statusesValue: arr.map((item) => item.value),
                      });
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
          </MDBox>
          {/* <Row>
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
          </Row> */}
        </MDBox>
      )}
      <Grid container spacing={3}>
        {/* <Grid item xs={6}>
          <Grid container spacing={1}> */}
        <Grid item xs={12 / 5}>
          <DefaultInfoCard
            icon="folder_open"
            title={`סה"כ בקשות`}
            // description="מספר הזמנות הגרירה שקיימות"
            value={requestsData.length}
          />
        </Grid>
        <Grid item xs={12 / 5}>
          <DefaultInfoCard
            icon="today"
            title="בקשות שנפתחו היום"
            value={numOfAllCreatedRequestToday}
          />
        </Grid>
        <Grid item xs={12 / 5}>
          <DefaultInfoCard icon="source" title="בקשות פתוחות" value={numOfAllOpenRequest} />
        </Grid>
        {/* </Grid>
        </Grid> */}
        {/* <Grid sx={{ mt: 0.5 }} container spacing={3} justifyContent="space-between"> */}
        <Grid item xs={12 / 5}>
          <DefaultInfoCard icon="source" title="בקשות ממתינות להתייחסות" value={numOf25Precents} />
        </Grid>
        <Grid item xs={12 / 5}>
          <DefaultInfoCard
            icon="source"
            title="בקשות ממתינות להוראת זימון"
            value={numOf50Precents}
          />
        </Grid>
        {/* </Grid> */}
        <Grid item xs={6}>
          <VerticalBarChartLabel
            icon={{ color: "mekatnar", component: "assignment" }}
            title="מקצועות"
            description="כמות בקשות לפי מקצוע"
            chart={{
              labels: typeNames,
              datasets: [
                {
                  label: "מקצוע",
                  color: "mekatnar",
                  data: typesNumbers,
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
                data: statusDataArr,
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
