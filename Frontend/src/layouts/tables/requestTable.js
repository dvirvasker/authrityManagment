/* eslint-disable eqeqeq */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-underscore-dangle */
/* eslint-disable react/jsx-no-bind */
/* eslint-disable no-plusplus */
/* eslint-disable no-unused-expressions */
/* eslint-disable camelcase */
/* eslint-disable no-nested-ternary */
/* eslint-disable no-return-assign */
/* eslint-disable prefer-const */
/* eslint-disable react/jsx-boolean-value */
/* eslint-disable prettier/prettier */
/* eslint-disable no-unused-vars */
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

// @mui material components
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";

// Material Dashboard 2 React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

// Material Dashboard 2 React example components
import Footer from "examples/Footer";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import DataTable from "examples/Tables/DataTable";

// Data

import { Autocomplete, Dialog, DialogContent, Icon, Switch, TextField } from "@mui/material";
import Tooltip from "@mui/material/Tooltip";
import requestTableData from "layouts/tables/data/requestTable";
import soldierKevaTableData from "layouts/tables/data/soldierKevaTable";
import { useEffect, useMemo, useState } from "react";

import { isAuthenticated } from "auth";
import axios from "axios";
import MDButton from "components/MDButton";
import HoliyaRequestForm from "layouts/Forms/HoliyaRequestForms/HoliyaRequestForm";
import SoldierKevaForm from "layouts/Forms/SoldierKevaForms/SoldierKevaForm";
import RequestForm from "layouts/Forms/requestForm/requestForm";
import EditUser from "layouts/authentication/editUser/editUser";
import { Outlet } from "react-router-dom";
import { CardBody, Col, Container, Form, FormGroup, FormText, Input, Label, Row } from "reactstrap";

const { user } = isAuthenticated();

const requestTable = (props) => {
  const [dbError, setDbError] = useState(false);
  const [toAddFile, setToAddFile] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [canAddRequest, setCanAddRequest] = useState(false);

  const [professions, settyprofessions] = useState("בחר");
  const [frame, setFrame] = useState("בחר");
  const [statusre, setstatusre] = useState("בחר");

  const [professionsList, setProfessionsList] = useState([]);
  const [professionsForSelect, setProfessionsForSelect] = useState([]);
  const [framesForSelect, setFramesForSelect] = useState([]);

  const [bankData, setBankData] = useState({});
  const [pikods, setPikods] = useState([]);
  const [ogdas, setOgdas] = useState([]);
  const [hativas, setHativas] = useState([]);
  const [gdods, setGdods] = useState([]);

  const [chosenPikod, setChosenPikod] = useState("בחר");
  const [chosenOgda, setChosenOgda] = useState("בחר");
  const [chosenHativa, setChosenHativa] = useState("בחר");
  const [chosenGdod, setChosenGdod] = useState("בחר");

  const [userFrame, setUserFrame] = useState({ name: "" });
  const [data, setData] = useState({
    // commanderNotes: "",
    statuses: [],
    statusesValue: [],
  });

  // eslint-disable-next-line global-require
  const XLSX = require("xlsx");

  const statusesArr = [
    { name: "ממתין להתייחסות בה'ד 20", value: "25", color: "info" },
    { name: "ממתין לזימון", value: "50", color: "warning" },
    { name: "נקבע זימון", value: "75", color: "primary" },
    { name: "ביצע מבחן", value: "85", color: "info" },
    { name: "הוסמך", value: "100", color: "success" },
    { name: "לא עומד בקריטריונים", value: "888", color: "error" },
    { name: "לא הוסמך", value: "999", color: "error" },
  ];

  useEffect(() => {
    setData({
      // commanderNotes: "",
      statuses: [],
      statusesValue: [],
    });
    setDbError(false);
    setToAddFile(false);
    setFilterOpen(false);
    settyprofessions("בחר");
    setFrame("בחר");
    setstatusre("בחר");
    setChosenPikod("בחר");
    setChosenOgda("בחר");
    setChosenHativa("בחר");
    setChosenGdod("בחר");
    // setProfessionsForSelect(professionsList);
  }, [props]);

  useMemo(() => {
    let filteredProffecionsByFrame = professionsList;
    // console.log(frame);
    if (frame.frame != "" && frame.frame != "בחר" && frame != "בחר") {
      // console.log(frame);
      // console.log("enterd");
      filteredProffecionsByFrame = professionsList.filter(
        (pro) =>
          // console.log("");
          pro.frameId === frame?.frame?.id
      );
    }
    // console.log(filteredProffecionsByFrame);
    setProfessionsForSelect(filteredProffecionsByFrame);
  }, [frame]);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/authrityManagmentAPI/System/findDefualt`)
      .then((response) => {
        setCanAddRequest(response.data.canAddRequest);
        // console.log(response.data.canAddRequest);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/Profession/fullData`)
      .then((response) => {
        const temp = response.data.map((item) => ({
          label: `${item.name} - ${item.number}`,
          id: item._id,
          frameId: item.frameId,
        }));
        setProfessionsList(temp);
        setProfessionsForSelect(temp);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/Frame/find`)
      .then((response) => {
        const temp = response.data.map((item) => ({
          label: `${item.name}`,
          id: item._id,
        }));
        setFramesForSelect(temp);
      })
      .catch((error) => {
        console.log(error);
      });

    if (user.admin == "1") {
      axios
        .get(`http://localhost:5000/authrityManagmentAPI/Frame/find/${user.frame}`)
        .then((response) => {
          setUserFrame(response.data);
        })
        .catch((error) => {
          console.log(error);
        });
    } else if (user.admin == "5") {
      setChosenPikod(user.pikod);
    }
    axios
      .get(`http://localhost:5000/authrityManagmentAPI/get_banks`)
      .then((response) => {
        // console.log("מדפיס מערך פיקודים");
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

  //   const { columns, rows } = authorsTableData();

  const {
    columns: pColumns,
    rows: pRows,
    dbError: dbe,
    setDBerror: setDbe,
  } = requestTableData(
    props.requestType,
    chosenPikod,
    chosenOgda,
    chosenHativa,
    chosenGdod,
    frame,
    professions,
    data.statusesValue,
    props.titleTable
  );
  const handleErrorClose = () => {
    setDbError(true);
    setDbe(false);
  };
  const showError = () => (
    <Dialog
      open={dbe}
      onClose={handleErrorClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <MDBox
        variant="gradient"
        bgColor="error"
        coloredShadow="error"
        borderRadius="l"
        // mx={2}
        // mt={2}
        p={3}
        // mb={2}
        textAlign="center"
      >
        <MDTypography variant="h1" fontWeight="medium" color="white" mt={1}>
          שגיאה בקבלת הבקשות
        </MDTypography>

        <DialogContent>
          <MDTypography variant="h6" fontWeight="medium" color="white" mt={1}>
            אנא נסה שנית מאוחר יותר
          </MDTypography>
        </DialogContent>
      </MDBox>
    </Dialog>
  );

  const addFile = () => (
    <Dialog
      px={5}
      open={toAddFile}
      onClose={() => setToAddFile(false)}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      // fullWidth={true}
      maxWidth="xl"
    >
      <MDBox variant="gradient" bgColor="mekatnar" coloredShadow="mekatnar" borderRadius="l">
        <DialogContent>
          <RequestForm />
        </DialogContent>
      </MDBox>
    </Dialog>
  );

  // ------------------ excel function -----------------------------------------------
  function FixDataAndExportToExcel() {
    let tempdata_to_excel = [];
    for (let i = 0; i < pRows.length; i++) {
      tempdata_to_excel.push({ ...pRows[i] });
    }

    for (let i = 0; i < tempdata_to_excel.length; i++) {
      console.log(tempdata_to_excel[i]);
      tempdata_to_excel[i].requestID
        ? (tempdata_to_excel[i].requestID_m = tempdata_to_excel[i].requestID)
        : (tempdata_to_excel[i].requestID = " ");

      tempdata_to_excel[i].fullNameCreator
        ? (tempdata_to_excel[i].fullNameCreator_m = tempdata_to_excel[i].fullNameCreator)
        : (tempdata_to_excel[i].fullNameCreator_m = " ");

      tempdata_to_excel[i].personalnumberCreator
        ? (tempdata_to_excel[i].personalnumberCreator_m =
            tempdata_to_excel[i].personalnumberCreator)
        : (tempdata_to_excel[i].personalnumberCreator_m = " ");

      tempdata_to_excel[i].firstName
        ? (tempdata_to_excel[i].firstName_m = tempdata_to_excel[i].firstName)
        : (tempdata_to_excel[i].firstName_m = " ");

      tempdata_to_excel[i].lastName
        ? (tempdata_to_excel[i].lastName_m = tempdata_to_excel[i].lastName)
        : (tempdata_to_excel[i].lastName_m = " ");

      tempdata_to_excel[i].personalnumber
        ? (tempdata_to_excel[i].personalnumber_m = tempdata_to_excel[i].personalnumber)
        : (tempdata_to_excel[i].personalnumber_m = " ");

      tempdata_to_excel[i].personalPhoneNumber
        ? (tempdata_to_excel[i].personalPhoneNumber_m = tempdata_to_excel[i].personalPhoneNumber)
        : (tempdata_to_excel[i].personalPhoneNumber_m = " ");

      tempdata_to_excel[i].professionId
        ? (tempdata_to_excel[i].professionId_m = tempdata_to_excel[i].professionId)
        : (tempdata_to_excel[i].professionId_m = " ");

      tempdata_to_excel[i].stageId
        ? (tempdata_to_excel[i].stageId_m = tempdata_to_excel[i].stageId)
        : (tempdata_to_excel[i].stageId_m = " ");

      tempdata_to_excel[i].serviceType
        ? (tempdata_to_excel[i].serviceType_m = tempdata_to_excel[i].serviceType)
        : (tempdata_to_excel[i].serviceType_m = " ");

      tempdata_to_excel[i].appointmentDate
        ? (tempdata_to_excel[i].appointmentDate_m = tempdata_to_excel[i].appointmentDate)
        : (tempdata_to_excel[i].appointmentDate_m = " ");

      tempdata_to_excel[i].updatedAt
        ? (tempdata_to_excel[i].updatedAt_m = tempdata_to_excel[i].updatedAt)
        : (tempdata_to_excel[i].updatedAt_m = " ");

      tempdata_to_excel[i].createdAt
        ? (tempdata_to_excel[i].createdAt_m = tempdata_to_excel[i].createdAt)
        : (tempdata_to_excel[i].createdAt_m = " ");

      tempdata_to_excel[i].statusStr
        ? (tempdata_to_excel[i].statusStr_m = tempdata_to_excel[i].statusStr)
        : (tempdata_to_excel[i].statusStr_m = " ");

      tempdata_to_excel[i].pikod
        ? (tempdata_to_excel[i].pikod_m = tempdata_to_excel[i].pikod)
        : (tempdata_to_excel[i].pikod_m = " ");

      tempdata_to_excel[i].ogda
        ? (tempdata_to_excel[i].ogda_m = tempdata_to_excel[i].ogda)
        : (tempdata_to_excel[i].ogda_m = " ");

      tempdata_to_excel[i].hativa
        ? (tempdata_to_excel[i].hativa_m = tempdata_to_excel[i].hativa)
        : (tempdata_to_excel[i].hativa_m = " ");

      tempdata_to_excel[i].gdod
        ? (tempdata_to_excel[i].gdod_m = tempdata_to_excel[i].gdod)
        : (tempdata_to_excel[i].gdod_m = " ");
    }

    // export to excel -fix
    for (let i = 0; i < tempdata_to_excel.length; i++) {
      // console.log(tempdata_to_excel[i]);
      // delete unwanted fields
      delete tempdata_to_excel[i].requestID;

      delete tempdata_to_excel[i].fullNameCreator;
      delete tempdata_to_excel[i].firstName;
      delete tempdata_to_excel[i].lastName;
      delete tempdata_to_excel[i].personalnumberCreator;
      delete tempdata_to_excel[i].personalnumber;
      delete tempdata_to_excel[i].personalPhoneNumber;

      delete tempdata_to_excel[i].statusStr;

      delete tempdata_to_excel[i].professionId;
      delete tempdata_to_excel[i].stageId;
      delete tempdata_to_excel[i].serviceType;

      delete tempdata_to_excel[i].appointmentDate;
      delete tempdata_to_excel[i].updatedAt;
      delete tempdata_to_excel[i].createdAt;

      delete tempdata_to_excel[i].pikod;
      delete tempdata_to_excel[i].ogda;
      delete tempdata_to_excel[i].hativa;
      delete tempdata_to_excel[i].gdod;

      delete tempdata_to_excel[i].gdodid;
      delete tempdata_to_excel[i].ogdaid;
      delete tempdata_to_excel[i].hativaid;
      delete tempdata_to_excel[i].pikodid;

      delete tempdata_to_excel[i].status;
    }

    console.log(tempdata_to_excel);

    const currentDate = new Date();
    const month = (currentDate.getMonth() + 1).toString().padStart(2, "0");
    const day = currentDate.getDate().toString().padStart(2, "0");

    let EXCEL_EXTENSION = ".xlsx";
    let worksheet = XLSX.WorkSheet;
    let sheetName = `דוח הסמכות בהד 20 ${day}-${month}-${currentDate.getFullYear()}`;

    const headers = {
      requestID_m: "מספר אסמכתא",

      statusStr_m: "סטטוס הבקשה",

      fullNameCreator_m: "שם מגיש בקשה",
      personalnumberCreator_m: "מספר אישי מגיש הבקשה",

      firstName_m: "שם פרטי מתמודד לקידום מקצועי",
      lastName_m: "שם משפחה מתמודד לקידום מקצועי",
      personalnumber_m: "מ.א. מתמודד לקידום מקצועי",

      pikod_m: "פיקוד",
      ogda_m: "אוגדה",
      hativa_m: "חטיבה",
      gdod_m: "גדוד",

      professionId_m: "מקצוע מבוקש",
      stageId_m: "שלב מקצועי מבוקש",
      serviceType_m: "סוג שירות",
      personalPhoneNumber_m: "מס טלפון",

      appointmentDate_m: "תאריך זימון",

      updatedAt_m: "עודכן לאחרונה",
      createdAt_m: "נוצר בתאריך",
    };
    tempdata_to_excel.unshift(headers); // if custom header, then make sure first row of data is custom header

    worksheet = XLSX.utils.json_to_sheet(tempdata_to_excel, {
      skipHeader: true,
    });

    const workbook = XLSX.utils.book_new();
    const fileName = `דוח הסמכות בהד 20 ${day}-${month}-${currentDate.getFullYear()}${EXCEL_EXTENSION}`;
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    XLSX.writeFile(workbook, fileName);

    window.location.reload();
  }

  // function handleChange(evt) {
  //   const { value } = evt.target;
  //   console.log(evt.target.value);
  //   setpikods({ ...pikods, [evt.target.name]: evt.target.value });
  // }

  // function handleChange2(evt) {
  //   const { value } = evt.target;
  //   console.log(evt.target.value);
  //   setogda({ ...ogda, [evt.target.name]: evt.target.value });
  // }

  // function handleChange3(evt) {
  //   const { value } = evt.target;
  //   console.log(evt.target.value);
  //   sethativa({ ...hativa, [evt.target.name]: evt.target.value });
  // }

  // function handleChange4(evt) {
  //   const { value } = evt.target;
  //   console.log(evt.target.value);
  //   setgdod({ ...gdod, [evt.target.name]: evt.target.value });
  // }

  const getTableName = () => {
    let name = "בקשות המערכת";
    if (props.titleTable != undefined && props.titleTable != "") {
      if (props.titleTable === "RequestTable") {
        if (user.admin == "1") {
          name = `בקשות המערכת - מסגרת ${userFrame?.name}`;
        } else if (user.admin == "5") {
          let name1 = pikods.find((pikod) => pikod.id === chosenPikod);
          name = `בקשות המערכת -  ${name1?.name}`;
        } else if (user.admin == "4") {
          name = "בקשות המערכת שלי";
        } else if (user.admin == "6") {
          name = "כל בקשות המערכת";
        } else {
          name = "בקשות המערכת";
        }
      } else if (props.titleTable === "RequestTableSummary") {
        if (user.admin == "1") {
          name = `מסך ניהול הסמכות - מסגרת ${userFrame?.name}`;
        } else {
          name = "מסך ניהול הסמכות";
        }
      } else if (props.titleTable === "RequestTableDateAppointmnet") {
        if (user.admin == "1") {
          name = `מסך תפעול בה'ד 20 - מסגרת ${userFrame?.name}`;
        } else {
          name = 'מסך תפעול בה"ד 20';
        }
      }
    } else {
      name = "בקשות המערכת";
    }

    return name;
  };

  function handleChange6(evt) {
    const { value } = evt.target;
    // console.log(evt.target.value);
    setstatusre({ ...statusre, [evt.target.name]: evt.target.value });
  }
  const filteredOgdas = ogdas.filter((ogda) => ogda.pikodId === chosenPikod);
  const filteredHativas = hativas.filter((hativa) => hativa.ogdaId === chosenOgda);
  const filteredGdods = gdods.filter((gdod) => gdod.hativaId === chosenHativa);
  const tableTittle = getTableName();

  const handleAddRequestSwitch = () => {
    axios
      .put(`http://localhost:5000/authrityManagmentAPI/System/update`, {
        canAddRequest: !canAddRequest,
      })
      .then((response) => {
        setCanAddRequest(response.data.canAddRequest);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const table = () => (
    <MDBox pt={6} pb={3}>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          {user.admin == "6" && (
            <Switch
              sx={{ mb: 3, mt: -5 }}
              checked={canAddRequest}
              onChange={handleAddRequestSwitch}
            />
          )}
          <Card>
            <MDBox
              mx={2}
              mt={-3}
              py={3}
              px={2}
              variant="gradient"
              bgColor="mekatnar"
              borderRadius="lg"
              coloredShadow="mekatnar"
            >
              <MDTypography variant="h3" color="white">
                {tableTittle}
              </MDTypography>
              <Grid container justifyContent="flex-end">
                {/* <Link to="/UploadEcxelFile"> */}
                {canAddRequest &&
                  (props.requestType === "all" ||
                    (props.requestType.length == 7 && (
                      <Grid item xs={2} md={1} xl={0.5}>
                        <Tooltip title="הוסף בקשה חדשה" arrow>
                          <MDButton
                            variant="gradient"
                            onClick={() => setToAddFile(true)}
                            // onClick={() => {
                            //   // setIsInfoPressed(true);
                            //   // setpressedID(hozla._id);
                            // }}
                            circular="true"
                            iconOnly="true"
                            size="medium"
                          >
                            <Icon>add</Icon>
                          </MDButton>
                        </Tooltip>
                      </Grid>
                    )))}

                <Grid item xs={2} md={1} xl={0.5}>
                  <Tooltip title="הורדת קובץ אקסל" arrow>
                    <MDButton
                      circular="true"
                      iconOnly="true"
                      size="medium"
                      onClick={FixDataAndExportToExcel}
                    >
                      <Icon>download</Icon>
                    </MDButton>
                  </Tooltip>
                </Grid>
                {/* </Link> */}
              </Grid>
              <Grid style={{ position: "static", top: "7px" }}>
                <MDButton
                  variant="gradient"
                  onClick={() => setFilterOpen(!filterOpen)}
                  // onClick={() => {
                  //   // setIsInfoPressed(true);
                  //   // setpressedID(hozla._id);
                  // }}
                  // circular="true"
                  size="small"
                  startIcon={<Icon>filter_alt</Icon>}
                >
                  סינון
                </MDButton>
              </Grid>
            </MDBox>
            {filterOpen === true ? (
              <MDBox mx={2} mt={1} px={2}>
                <Row>
                  <Col>
                    <h6>פיקוד</h6>
                    <Input
                      placeholder="פיקוד"
                      type="select"
                      name="pikod"
                      value={chosenPikod}
                      onChange={(evt) => {
                        // console.log(evt.target.value);
                        setChosenPikod(evt.target.value);
                      }}
                      disabled={user.admin == "5" || chosenOgda !== "בחר"}
                    >
                      <option value="בחר">בחר</option>
                      {pikods.map((pikod) => (
                        <option value={pikod.id}>{pikod.name}</option>
                      ))}
                    </Input>
                  </Col>

                  <Col>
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
                  </Col>

                  <Col>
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
                  </Col>

                  <Col>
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
                  </Col>
                  {/* <Col
                  style={{
                    justifyContent: "right",
                    alignContent: "right",
                    textAlign: "right",
                  }}
                >
                  <h6 style={{}}>סטטוס</h6>
                  <Input
                    placeholder="סטטוס"
                    type="select"
                    name="status"
                    value={statusre.status}
                    onChange={handleChange6}
                    // id="selamlah"
                  >
                    <option value="בחר">בחר</option>
                    <option value="25">ממתין להתייחסות בה"ד 20</option>
                    <option value="50">ממתין לזימון</option>
                    <option value="75">ביצע מבחן</option>
                    <option value="100">הוסמך</option>
                    <option value="888">לא עומד בקריטריונים</option>
                    <option value="999">לא הוסמך</option>
                  </Input>
                </Col> */}
                </Row>
                <Row
                  style={{
                    marginTop: "1rem",
                    marginBottom: "1rem",
                  }}
                >
                  <Col
                    style={{
                      justifyContent: "right",
                      alignContent: "right",
                      textAlign: "right",
                    }}
                  >
                    <h6 style={{}}>מסגרת</h6>
                    <Autocomplete
                      disablePortal
                      id="frame"
                      name="frame"
                      options={framesForSelect}
                      value={frame.id}
                      selectOnFocus
                      onChange={(event, newValue) => {
                        // console.log(newValue);
                        setFrame({ ...frame, frame: newValue != null ? newValue : "" });
                        settyprofessions({
                          ...professions,
                          professions: "",
                        });
                      }} // sx={{ width: 300 }}
                      renderInput={(params) => <TextField {...params} label="בחר" />}
                      disabled={professions.professions != "" && professions != "בחר"}
                    />
                  </Col>
                  <Col
                    style={{
                      justifyContent: "right",
                      alignContent: "right",
                      textAlign: "right",
                    }}
                  >
                    <h6 style={{}}>מקצוע</h6>
                    <Autocomplete
                      disablePortal
                      id="professions"
                      name="professions"
                      options={professionsForSelect}
                      value={professions?.id}
                      selectOnFocus
                      onChange={(event, newValue) => {
                        // console.log(newValue);
                        settyprofessions({
                          ...professions,
                          professions: newValue != null ? newValue : "",
                        });
                      }} // sx={{ width: 300 }}
                      renderInput={(params) => <TextField {...params} label="בחר" />}
                    />
                  </Col>
                </Row>
                {props.requestType.length !== 0 && (
                  <Row>
                    <Col>
                      {statusesArr.map(
                        (status, index) =>
                          props.requestType.findIndex((s) => s == status.value) != -1 && (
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
                          )
                      )}
                    </Col>
                  </Row>
                )}
              </MDBox>
            ) : null}

            <MDBox>
              {pRows.length !== 0 ? (
                <DataTable
                  table={{ columns: pColumns, rows: pRows }}
                  isSorted={true}
                  canSearch={true}
                  entriesPerPage={false}
                  showTotalEntries={true}
                  noEndBorder={false}
                />
              ) : dbError || dbe ? (
                <MDTypography mx={30} variant="h3" color="error" textGradient={true}>
                  תקלת שרת{" "}
                </MDTypography>
              ) : (
                <MDTypography mx={30} variant="h3" color="mekatnar" textGradient={true}>
                  לא קיימות בקשות בחשבונך
                </MDTypography>
              )}
            </MDBox>
          </Card>
        </Grid>
      </Grid>
    </MDBox>
  );
  return (
    <DashboardLayout>
      <DashboardNavbar />
      {showError()}
      {table()}
      {addFile()}
      <Outlet />
      <Footer />
    </DashboardLayout>
  );
};

export default requestTable;
