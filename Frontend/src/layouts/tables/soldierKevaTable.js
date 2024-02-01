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

import { Autocomplete, Dialog, DialogContent, Icon, TextField } from "@mui/material";
import soldierKevaTableData from "layouts/tables/data/soldierKevaTable";
import { useEffect, useState } from "react";

import axios from "axios";
import MDButton from "components/MDButton";
import HoliyaRequestForm from "layouts/Forms/HoliyaRequestForms/HoliyaRequestForm";
import SoldierKevaForm from "layouts/Forms/SoldierKevaForms/SoldierKevaForm";
import EditUser from "layouts/authentication/editUser/editUser";
import { Outlet } from "react-router-dom";
import { CardBody, Col, Container, Form, FormGroup, FormText, Input, Label, Row } from "reactstrap";

const soldierKevaTable = () => {
  const tableTittle = "ניהול קשרי קבע";

  const [dbError, setDbError] = useState(false);
  const [toAddFile, setToAddFile] = useState(false);

  const [urgents, seturgents] = useState([]);
  const [merhavAmlah, setmerhavAmlah] = useState([]);
  const [typetakala, settypetakala] = useState([]);
  const [sourceHoliya, setsourceHoliya] = useState([]);
  const [typeclass, settypeclass] = useState([]);
  const [statusre, setstatusre] = useState([]);

  const [classReportForSelect, setClassReportForSelect] = useState([]);

  // eslint-disable-next-line global-require
  const XLSX = require("xlsx");

  // useEffect(() => {
  //   axios
  //     .get(`http://localhost:5000/authrityManagmentAPI/SourceHoliClassType/`)
  //     .then((response) => {
  //       const temp1 = response.data.map((item) => ({ label: item.name, id: item._id }));
  //       // const temp = [{ label: "בחר", id: "בחר" }];
  //       // temp.push(...temp1);
  //       setClassReportForSelect(temp1);
  //       // console.log(response.data);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, []);

  //   const { columns, rows } = authorsTableData();
  const {
    columns: pColumns,
    rows: pRows,
    dbError: dbe,
    setDBerror: setDbe,
  } = soldierKevaTableData();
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
          <SoldierKevaForm />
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
      tempdata_to_excel[i].personalnumber
        ? (tempdata_to_excel[i].personalnumber_m = tempdata_to_excel[i].personalnumber)
        : (tempdata_to_excel[i].personalnumber_m = " ");

      tempdata_to_excel[i].updatedDate
        ? (tempdata_to_excel[i].updatedDate_m = tempdata_to_excel[i].updatedDate)
        : (tempdata_to_excel[i].updatedDate_m = " ");

      tempdata_to_excel[i].rank
        ? (tempdata_to_excel[i].rank_m = tempdata_to_excel[i].rank)
        : (tempdata_to_excel[i].rank_m = " ");

      tempdata_to_excel[i].firstName
        ? (tempdata_to_excel[i].firstName_m = tempdata_to_excel[i].firstName)
        : (tempdata_to_excel[i].firstName_m = " ");

      tempdata_to_excel[i].lastName
        ? (tempdata_to_excel[i].lastName_m = tempdata_to_excel[i].lastName)
        : (tempdata_to_excel[i].lastName_m = " ");

      tempdata_to_excel[i].phoneNumber
        ? (tempdata_to_excel[i].phoneNumber_m = tempdata_to_excel[i].phoneNumber)
        : (tempdata_to_excel[i].phoneNumber_m = " ");

      tempdata_to_excel[i].pikod
        ? (tempdata_to_excel[i].pikod_m = tempdata_to_excel[i].pikod)
        : (tempdata_to_excel[i].pikod_m = " ");

      tempdata_to_excel[i].unit
        ? (tempdata_to_excel[i].unit_m = tempdata_to_excel[i].unit)
        : (tempdata_to_excel[i].unit_m = " ");

      tempdata_to_excel[i].pikod_kashak
        ? (tempdata_to_excel[i].pikod_kashak_m = tempdata_to_excel[i].pikod_kashak)
        : (tempdata_to_excel[i].pikod_kashak_m = " ");

      //   tempdata_to_excel[i].ogda
      //     ? (tempdata_to_excel[i].ogda_m = tempdata_to_excel[i].ogda)
      //     : (tempdata_to_excel[i].ogda_m = " ");

      //   tempdata_to_excel[i].hativa
      //     ? (tempdata_to_excel[i].hativa_m = tempdata_to_excel[i].hativa)
      //     : (tempdata_to_excel[i].hativa_m = " ");

      //   tempdata_to_excel[i].gdod
      //     ? (tempdata_to_excel[i].gdod_m = tempdata_to_excel[i].gdod)
      //     : (tempdata_to_excel[i].gdod_m = " ");
    }

    // export to excel -fix
    for (let i = 0; i < tempdata_to_excel.length; i++) {
      // delete unwanted fields
      delete tempdata_to_excel[i].personalnumber;
      delete tempdata_to_excel[i].updatedDate;
      delete tempdata_to_excel[i].rank;
      delete tempdata_to_excel[i].firstName;
      delete tempdata_to_excel[i].lastName;
      delete tempdata_to_excel[i].phoneNumber;
      delete tempdata_to_excel[i].pikod;
      delete tempdata_to_excel[i].unit;
      delete tempdata_to_excel[i].pikod_kashak;

      // delete tempdata_to_excel[i].ogda;
      // delete tempdata_to_excel[i].hativa;
      // delete tempdata_to_excel[i].gdod;
    }

    console.log(tempdata_to_excel);

    const currentDate = new Date();
    const month = (currentDate.getMonth() + 1).toString().padStart(2, "0");
    const day = currentDate.getDate().toString().padStart(2, "0");

    let EXCEL_EXTENSION = ".xlsx";
    let worksheet = XLSX.WorkSheet;
    let sheetName = `דוח אנשי קבע ${day}-${month}-${currentDate.getFullYear()}`;

    const headers = {
      personalnumber_m: "מספר אישי",
      updatedDate_m: "עודכן לאחרונה",
      rank_m: "דרגה",
      firstName_m: "שם פרטי",
      lastName_m: "שם משפחה",
      phoneNumber_m: "טלפון",
      pikod_m: "פיקוד",
      unit_m: "יחידה",
      pikod_kashak_m: 'פיקוד לפי קש"ק',

      // ogda_m: "אוגדה",
      // hativa_m: "חטיבה",
      // gdod_m: "גדוד",
    };
    tempdata_to_excel.unshift(headers); // if custom header, then make sure first row of data is custom header

    worksheet = XLSX.utils.json_to_sheet(tempdata_to_excel, {
      skipHeader: true,
    });

    const workbook = XLSX.utils.book_new();
    const fileName = `דוח אנשי קבע ${day}-${month}-${currentDate.getFullYear()}${EXCEL_EXTENSION}`;
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    XLSX.writeFile(workbook, fileName);

    window.location.reload();
  }

  function handleChange(evt) {
    const { value } = evt.target;
    console.log(evt.target.value);
    setmerhavAmlah({ ...merhavAmlah, [evt.target.name]: evt.target.value });
  }

  function handleChange2(evt) {
    const { value } = evt.target;
    console.log(evt.target.value);
    settypetakala({ ...typetakala, [evt.target.name]: evt.target.value });
  }

  function handleChange3(evt) {
    const { value } = evt.target;
    console.log(evt.target.value);
    setsourceHoliya({ ...sourceHoliya, [evt.target.name]: evt.target.value });
  }

  function handleChange4(evt) {
    const { value } = evt.target;
    console.log(evt.target.value);
    seturgents({ ...urgents, [evt.target.name]: evt.target.value });
  }

  function handleChange5(evt) {
    const { value } = evt.target;
    console.log(evt.target.value);
    setstatusre({ ...statusre, [evt.target.name]: evt.target.value });
  }

  const table = () => (
    <MDBox pt={6} pb={3}>
      <Grid container spacing={6}>
        <Grid item xs={12}>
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
                <Grid item xs={2} md={1} xl={0.5}>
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
                </Grid>
                <Grid item xs={2} md={1} xl={0.5}>
                  <MDButton
                    circular="true"
                    iconOnly="true"
                    size="medium"
                    onClick={FixDataAndExportToExcel}
                  >
                    <Icon>download</Icon>
                  </MDButton>
                </Grid>
                {/* </Link> */}
              </Grid>
            </MDBox>
            {/* <MDBox mx={2} mt={1} px={2}>
              <Row>
                <Col
                  style={{
                    justifyContent: "right",
                    alignContent: "right",
                    textAlign: "right",
                  }}
                >
                  <h6 style={{}}>מרחב אמל&quot;ח</h6>
                  <Input
                    placeholder='מרחב האמל"ח'
                    type="select"
                    name="merhav_amlah"
                    value={merhavAmlah.merhav_amlah}
                    onChange={handleChange}
                  >
                    <option value="בחר">בחר</option>
                    <option value="צפון">צפון</option>
                    <option value="דרום">דרום</option>
                    <option value="מרכז">מרכז</option>
                  </Input>
                </Col>
                <Col
                  style={{
                    justifyContent: "right",
                    alignContent: "right",
                    textAlign: "right",
                  }}
                >
                  <h6 style={{}}>סוג התקלה</h6>
                  <Input
                    placeholder="סוג התקלה"
                    type="select"
                    name="type_happend"
                    value={typetakala.type_happend}
                    onChange={handleChange2}
                  >
                    <option value="בחר">בחר</option>
                    <option value={true}>משבית</option>
                    <option value={false}>לא משבית</option>
                  </Input>
                </Col>
                <Col
                  style={{
                    justifyContent: "right",
                    alignContent: "right",
                    textAlign: "right",
                  }}
                >
                  <h6 style={{}}>מקור החוליה</h6>
                  <Input
                    placeholder="מקור החוליה"
                    type="select"
                    name="source_holi"
                    value={sourceHoliya.source_holi}
                    onChange={handleChange3}
                  >
                    <option value="בחר">בחר</option>
                    <option value="1">אגד טנ&quot;א ארצי</option>
                    <option value="2">חט&quot;ל</option>
                    <option value="3">רפ&quot;ט</option>
                    <option value="4">מש&quot;א</option>
                    <option value="5">תעשייה</option>
                    <option value="6">מקטנא"ר</option>
                    <option value="7">בה"ד 20</option>
                  </Input>
                </Col>
                <Col
                  style={{
                    justifyContent: "right",
                    alignContent: "right",
                    textAlign: "right",
                  }}
                >
                  <h6 style={{}}>דחיפות</h6>
                  <Input
                    // placeholder={textPlaceHolderInputs[5]}
                    name="urgent"
                    type="select"
                    value={urgents.urgent}
                    onChange={handleChange4}
                    // disabled={user.admin === "1"}
                  >
                    <option value="בחר">בחר</option>
                    <option value={false}>לא דחוף</option>
                    <option value={true}>דחוף - מבצעי מאוד</option>
                  </Input>
                </Col>
                <Col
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
                    onChange={handleChange5}
                    // id="selamlah"
                  >
                    <option value="בחר">בחר</option>
                    <option value="5">ממתין להשלמת נתונים</option>
                    <option value="15">חדש</option>
                    <option value="25">ממתין לאישור מכלול טנ&quot;א </option>
                    <option value="50">אושר</option>
                    <option value="75">בתהליך</option>
                    <option value="100">הסתיים</option>
                    <option value="999">הסתיים - עקב ביטול</option>
                    <option value="888">נדחה</option>
                  </Input>
                </Col>
                <Col
                  style={{
                    justifyContent: "right",
                    alignContent: "right",
                    textAlign: "right",
                  }}
                >
                  <h6 style={{}}>סוג כיתה</h6>
                  <Autocomplete
                    disablePortal
                    id="classReport"
                    name="classReport"
                    options={classReportForSelect}
                    value={typeclass.classReport}
                    selectOnFocus
                    onChange={(event, newValue) => {
                      console.log(newValue);
                      settypeclass({ ...typeclass, classReport: newValue });
                    }} // sx={{ width: 300 }}
                    renderInput={(params) => <TextField {...params} label="בחר" />}
                  />
                </Col>
              </Row>
            </MDBox> */}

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

export default soldierKevaTable;
