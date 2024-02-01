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
import casualtiesFamilyTableData from "layouts/tables/data/casualtiesFamilyTable";
import { useEffect, useState } from "react";

import { HDate, months } from "@hebcal/core";
import axios from "axios";
import MDButton from "components/MDButton";
import CasualtiesFamilyForm from "layouts/Forms/CasualtiesFamilyForms/CasualtiesFamilyForm";
import HoliyaRequestForm from "layouts/Forms/HoliyaRequestForms/HoliyaRequestForm";
import EditUser from "layouts/authentication/editUser/editUser";
import { Outlet, useParams } from "react-router-dom";
import { CardBody, Col, Container, Form, FormGroup, FormText, Input, Label, Row } from "reactstrap";

const casualtiesFamilyTable = (props) => {
  const params = useParams();

  const tableTittle = "ניהול שארים";

  const [dbError, setDbError] = useState(false);
  const [toAddFile, setToAddFile] = useState(false);

  const [letterReciver, setLetterReciver] = useState("בחר");
  const [giftReciver, setGiftReciver] = useState("בחר");
  const [visitWanted, setVisitWanted] = useState("בחר");
  const [dead, setDead] = useState("בחר");

  const [currentViewer, setCurrentViewerKeva] = useState({});

  const [ranks, setRanks] = useState([]);
  const [familyStatus, setFamilyStatus] = useState([]);
  const [forces, setForces] = useState([]);
  const [typeService, setTypeService] = useState([]);
  const [professions, setProfession] = useState([]);
  const [minoritys, setMinority] = useState([]);
  const [mainFall, setMainFall] = useState([]);
  const [cemeterys, setCemetery] = useState([]);

  const [pikods, setPikods] = useState([]);
  // const [ogdas, setOgdas] = useState([]);
  // const [hativas, setHativas] = useState([]);
  // const [gdods, setGdods] = useState([]);
  const [pikod_kashaks, setPikodKashaks] = useState([]);
  const [units, setUnits] = useState([]);

  // eslint-disable-next-line global-require
  const XLSX = require("xlsx");

  useEffect(() => {
    if (props.viewType === "Halal") {
      axios
        .get(`http://localhost:5000/authrityManagmentAPI/halals/${params.id}`)
        .then((response) => {
          setCurrentViewerKeva(response.data);
        })
        .catch((error) => {
          console.log(error);
        });
    } else if (props.viewType === "SoldiersKeva") {
      axios
        .get(`http://localhost:5000/authrityManagmentAPI/SoldiersKeva/${params.id}`)
        .then((response) => {
          setCurrentViewerKeva(response.data);
        })
        .catch((error) => {
          console.log(error);
        });
    } else {
      setCurrentViewerKeva({ personalnumber: "כללי" });
    }

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/ranks/`)
      .then((response) => {
        setRanks(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/familystatus`)
      .then((response) => {
        setFamilyStatus(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/forces`)
      .then((response) => {
        setForces(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/servicetypes`)
      .then((response) => {
        setTypeService(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/professions`)
      .then((response) => {
        setProfession(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/minoritys`)
      .then((response) => {
        setMinority(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/mainfalls`)
      .then((response) => {
        setMainFall(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/cemetery`)
      .then((response) => {
        setCemetery(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/Pikod/pikod`)
      .then((response) => {
        setPikods(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/pikodKashak`)
      .then((response) => {
        setPikodKashaks(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios.get(`http://localhost:5000/authrityManagmentAPI/unit`).then((response) => {
      setUnits(response.data);
      // console.log(response.data);
    });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/Ogda/ogda`)
    //   .then((response) => {
    //     setOgdas(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/Hativa/hativa`)
    //   .then((response) => {
    //     setHativas(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/Gdod/gdod`)
    //   .then((response) => {
    //     setGdods(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });
  }, []);

  const getname = (idnum, arr) => {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i]._id === idnum) return arr[i].name;
    }
    return "";
  };

  //   const { columns, rows } = authorsTableData();
  const {
    columns: pColumns,
    rows: pRows,
    dbError: dbe,
    setDBerror: setDbe,
  } = casualtiesFamilyTableData(
    letterReciver,
    giftReciver,
    visitWanted,
    dead,
    props.viewType,
    props.halalID
  );

  // console.log(pRows);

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
          <CasualtiesFamilyForm />
        </DialogContent>
      </MDBox>
    </Dialog>
  );

  // ------------------ excel function -----------------------------------------------
  function FixDataAndExportToExcelAndHalal() {
    let tempdata_to_excel = [];

    for (let i = 0; i < pRows.length; i++) {
      tempdata_to_excel.push({ ...pRows[i] });
    }

    for (let i = 0; i < tempdata_to_excel.length; i++) {
      tempdata_to_excel[i].name_halal === ""
        ? (tempdata_to_excel[i].name_m = " ")
        : (tempdata_to_excel[i].name_m = tempdata_to_excel[i].name_halal);

      tempdata_to_excel[i].lastname_halal === ""
        ? (tempdata_to_excel[i].lastname_m = " ")
        : (tempdata_to_excel[i].lastname_m = tempdata_to_excel[i].lastname_halal);

      tempdata_to_excel[i].personalnumber_halal === ""
        ? (tempdata_to_excel[i].personalnumber_m = " ")
        : (tempdata_to_excel[i].personalnumber_m = tempdata_to_excel[i].personalnumber_halal);

      tempdata_to_excel[i].idnum_halal === ""
        ? (tempdata_to_excel[i].idnum_m = " ")
        : (tempdata_to_excel[i].idnum_m = tempdata_to_excel[i].idnum_halal);

      tempdata_to_excel[i].rank_halal === ""
        ? (tempdata_to_excel[i].rank_m = " ")
        : (tempdata_to_excel[i].rank_m = getname(tempdata_to_excel[i].rank_halal, ranks));

      tempdata_to_excel[i].pikod_halal === ""
        ? (tempdata_to_excel[i].pikod_m = " ")
        : (tempdata_to_excel[i].pikod_m = getname(tempdata_to_excel[i].pikod_halal, pikods));

      tempdata_to_excel[i].pikod_kashak_halal === ""
        ? (tempdata_to_excel[i].pikod_kashak_m = " ")
        : (tempdata_to_excel[i].pikod_kashak_m = getname(
            tempdata_to_excel[i].pikod_kashak_halal,
            pikods
          ));

      tempdata_to_excel[i].date_death_halal === ""
        ? (tempdata_to_excel[i].date_death_m = " ")
        : (tempdata_to_excel[i].date_death_m = tempdata_to_excel[i].date_death_halal);

      tempdata_to_excel[i].date_death_heb_halal === ""
        ? (tempdata_to_excel[i].date_death_heb_m = " ")
        : (tempdata_to_excel[i].date_death_heb_m = new HDate(
            new Date(tempdata_to_excel[i].date_death_heb_halal)
          ).renderGematriya());

      tempdata_to_excel[i].what_happend_halal === ""
        ? (tempdata_to_excel[i].what_happend_m = " ")
        : (tempdata_to_excel[i].what_happend_m = getname(
            tempdata_to_excel[i].what_happend_halal,
            mainFall
          ));

      tempdata_to_excel[i].Description_death_halal === ""
        ? (tempdata_to_excel[i].Description_death_m = " ")
        : (tempdata_to_excel[i].Description_death_m = tempdata_to_excel[i].Description_death_halal);

      tempdata_to_excel[i].cemetery_halal
        ? (tempdata_to_excel[i].cemetery_m = " ")
        : (tempdata_to_excel[i].cemetery_m = getname(
            tempdata_to_excel[i].cemetery_halal,
            cemeterys
          ));

      tempdata_to_excel[i].kevaInfo === ""
        ? (tempdata_to_excel[i].kevaInfo_m = " ")
        : (tempdata_to_excel[i].kevaInfo_m = tempdata_to_excel[i].kevaInfo);

      tempdata_to_excel[i].plot_halal === ""
        ? (tempdata_to_excel[i].plot_m = " ")
        : (tempdata_to_excel[i].plot_m = tempdata_to_excel[i].plot_halal);

      tempdata_to_excel[i].row_halal === ""
        ? (tempdata_to_excel[i].row_m = " ")
        : (tempdata_to_excel[i].row_m = tempdata_to_excel[i].row_halal);

      tempdata_to_excel[i].grave_halal === ""
        ? (tempdata_to_excel[i].grave_m = " ")
        : (tempdata_to_excel[i].grave_m = tempdata_to_excel[i].grave_halal);

      tempdata_to_excel[i].idNumber
        ? (tempdata_to_excel[i].idNumber_m = tempdata_to_excel[i].idNumber)
        : (tempdata_to_excel[i].idNumber_m = " ");

      tempdata_to_excel[i].relationship
        ? (tempdata_to_excel[i].relationship_m = tempdata_to_excel[i].relationship)
        : (tempdata_to_excel[i].relationship_m = " ");

      tempdata_to_excel[i].firstName
        ? (tempdata_to_excel[i].firstName_m = tempdata_to_excel[i].firstName)
        : (tempdata_to_excel[i].firstName_m = " ");

      tempdata_to_excel[i].lastName
        ? (tempdata_to_excel[i].lastName_m = tempdata_to_excel[i].lastName)
        : (tempdata_to_excel[i].lastName_m = " ");

      tempdata_to_excel[i].phoneNumber
        ? (tempdata_to_excel[i].phoneNumber_m = tempdata_to_excel[i].phoneNumber)
        : (tempdata_to_excel[i].phoneNumber_m = " ");

      tempdata_to_excel[i].phoneNumber2
        ? (tempdata_to_excel[i].phoneNumber2_m = tempdata_to_excel[i].phoneNumber2)
        : (tempdata_to_excel[i].phoneNumber2_m = " ");

      tempdata_to_excel[i].address
        ? (tempdata_to_excel[i].address_m = tempdata_to_excel[i].address)
        : (tempdata_to_excel[i].address_m = " ");

      tempdata_to_excel[i].city
        ? (tempdata_to_excel[i].city_m = tempdata_to_excel[i].city)
        : (tempdata_to_excel[i].city_m = " ");

      tempdata_to_excel[i].letterReciver
        ? (tempdata_to_excel[i].letterReciver_m = tempdata_to_excel[i].letterReciver)
        : (tempdata_to_excel[i].letterReciver_m = " ");

      tempdata_to_excel[i].giftReciver
        ? (tempdata_to_excel[i].giftReciver_m = tempdata_to_excel[i].giftReciver)
        : (tempdata_to_excel[i].giftReciver_m = " ");

      tempdata_to_excel[i].visitWanted
        ? (tempdata_to_excel[i].visitWanted_m = tempdata_to_excel[i].visitWanted)
        : (tempdata_to_excel[i].visitWanted_m = " ");

      tempdata_to_excel[i].note
        ? (tempdata_to_excel[i].note_m = tempdata_to_excel[i].note)
        : (tempdata_to_excel[i].note_m = " ");

      tempdata_to_excel[i].updatedDate
        ? (tempdata_to_excel[i].updatedDate_m = tempdata_to_excel[i].updatedDate)
        : (tempdata_to_excel[i].updatedDate_m = " ");
    }

    // export to excel -fix
    for (let i = 0; i < tempdata_to_excel.length; i++) {
      // delete unwanted fields
      delete tempdata_to_excel[i].name_halal;
      delete tempdata_to_excel[i].personalnumber_halal;
      delete tempdata_to_excel[i].idnum_halal;
      delete tempdata_to_excel[i].rank_halal;
      delete tempdata_to_excel[i].lastname_halal;
      delete tempdata_to_excel[i].pikod_halal;
      delete tempdata_to_excel[i].pikod_kashak_halal;
      delete tempdata_to_excel[i].date_death_halal;
      delete tempdata_to_excel[i].date_death_heb_halal;
      delete tempdata_to_excel[i].what_happend_halal;
      delete tempdata_to_excel[i].Description_death_halal;
      delete tempdata_to_excel[i].cemetery_halal;
      delete tempdata_to_excel[i].plot_halal;
      delete tempdata_to_excel[i].row_halal;
      delete tempdata_to_excel[i].grave_halal;

      delete tempdata_to_excel[i].idNumber;
      delete tempdata_to_excel[i].name;
      delete tempdata_to_excel[i].relationship;
      delete tempdata_to_excel[i].firstName;
      delete tempdata_to_excel[i].lastName;
      delete tempdata_to_excel[i].phoneNumber;
      delete tempdata_to_excel[i].phoneNumber2;
      delete tempdata_to_excel[i].address;
      delete tempdata_to_excel[i].city;
      delete tempdata_to_excel[i].letterReciver;
      delete tempdata_to_excel[i].giftReciver;
      delete tempdata_to_excel[i].visitWanted;
      delete tempdata_to_excel[i].letterReciver_b;
      delete tempdata_to_excel[i].giftReciver_b;
      delete tempdata_to_excel[i].visitWanted_b;
      delete tempdata_to_excel[i].note;
      delete tempdata_to_excel[i].updatedDate;
    }

    console.log(tempdata_to_excel);

    const currentDate = new Date();
    const month = (currentDate.getMonth() + 1).toString().padStart(2, "0");
    const day = currentDate.getDate().toString().padStart(2, "0");

    let EXCEL_EXTENSION = ".xlsx";
    let worksheet = XLSX.WorkSheet;
    let sheetName = `דוח שארים ${day}-${month}-${currentDate.getFullYear()}`;

    const headers = {
      name_m: "שם חלל",
      lastname_m: "שם משפחה חלל",
      personalnumber_m: "מספר אישי חלל",
      idnum_m: "ת.ז חלל",
      rank_m: "דרגה חלל",
      pikod_m: "פיקוד",
      pikod_kashak_m: "פיקוד לפי חלל",
      date_death_m: "תאריך פטירה",
      date_death_heb_m: "תאריך פטירה עברי",
      what_happend_m: "נסיבות נפילה ראשי",
      Description_death_m: "תיאור הנפילה",
      cemetery_m: "בית העלמין",
      plot_m: "חלקה",
      row_m: "שורה",
      grave_m: "קבר",

      idNumber_m: "מספר זהות",
      relationship_m: "קירבה",
      firstName_m: "שם פרטי",
      lastName_m: "שם משפחה",
      phoneNumber_m: "טלפון",
      phoneNumber2_m: "טלפון נוסף",
      address_m: "כתובת",
      city_m: "עיר",
      letterReciver_m: "מקבל מכתב",
      giftReciver_m: "זכאי לשי",
      visitWanted_m: "מעוניין בביקור",
      note_m: "הערות",
      updatedDate_m: "תאריך עדכון",
    };
    tempdata_to_excel.unshift(headers); // if custom header, then make sure first row of data is custom header

    worksheet = XLSX.utils.json_to_sheet(tempdata_to_excel, {
      skipHeader: true,
    });

    const workbook = XLSX.utils.book_new();
    // const fileName = `דוח שארים- ${
    //   currentSoldierKeva.personalnumber
    // }- ${day}-${month}-${currentDate.getFullYear()}${EXCEL_EXTENSION}`;
    const fileName = `דוח שארים- ${currentViewer.personalnumber}${EXCEL_EXTENSION}`;
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    XLSX.writeFile(workbook, fileName);

    window.location.reload();
  }

  function FixDataAndExportToExcel() {
    let tempdata_to_excel = [];
    for (let i = 0; i < pRows.length; i++) {
      tempdata_to_excel.push({ ...pRows[i] });
    }

    for (let i = 0; i < tempdata_to_excel.length; i++) {
      tempdata_to_excel[i].name_halal
        ? (tempdata_to_excel[i].name_m = tempdata_to_excel[i].name_halal)
        : (tempdata_to_excel[i].name_m = " ");

      tempdata_to_excel[i].lastname_halal
        ? (tempdata_to_excel[i].lastname_m = tempdata_to_excel[i].lastname_halal)
        : (tempdata_to_excel[i].lastname_m = " ");

      tempdata_to_excel[i].personalnumber_halal
        ? (tempdata_to_excel[i].personalnumber_m = tempdata_to_excel[i].personalnumber_halal)
        : (tempdata_to_excel[i].personalnumber_m = " ");

      tempdata_to_excel[i].idnum_halal
        ? (tempdata_to_excel[i].idnum_m = tempdata_to_excel[i].idnum_halal)
        : (tempdata_to_excel[i].idnum_m = " ");

      tempdata_to_excel[i].rank_halal
        ? (tempdata_to_excel[i].rank_m = tempdata_to_excel[i].rank_halal)
        : (tempdata_to_excel[i].rank_m = " ");

      tempdata_to_excel[i].pikod_halal
        ? (tempdata_to_excel[i].pikod_m = tempdata_to_excel[i].pikod_halal)
        : (tempdata_to_excel[i].pikod_m = " ");

      tempdata_to_excel[i].pikod_kashak_halal
        ? (tempdata_to_excel[i].pikod_kashak_m = tempdata_to_excel[i].pikod_kashak_halal)
        : (tempdata_to_excel[i].pikod_kashak_m = " ");

      tempdata_to_excel[i].date_death_halal
        ? (tempdata_to_excel[i].date_death_m = tempdata_to_excel[i].date_death_halal)
        : (tempdata_to_excel[i].date_death_m = " ");

      tempdata_to_excel[i].date_death_heb_halal
        ? (tempdata_to_excel[i].date_death_heb_m = tempdata_to_excel[i].date_death_heb_halal)
        : (tempdata_to_excel[i].date_death_heb_m = " ");

      tempdata_to_excel[i].what_happend_halal
        ? (tempdata_to_excel[i].what_happend_m = tempdata_to_excel[i].what_happend_halal)
        : (tempdata_to_excel[i].what_happend_m = " ");

      tempdata_to_excel[i].Description_death_halal
        ? (tempdata_to_excel[i].Description_death_m = tempdata_to_excel[i].Description_death_halal)
        : (tempdata_to_excel[i].Description_death_m = " ");

      tempdata_to_excel[i].cemetery_halal
        ? (tempdata_to_excel[i].cemetery_m = tempdata_to_excel[i].cemetery_halal)
        : (tempdata_to_excel[i].cemetery_m = " ");

      tempdata_to_excel[i].plot_halal
        ? (tempdata_to_excel[i].plot_m = tempdata_to_excel[i].plot_halal)
        : (tempdata_to_excel[i].plot_m = " ");

      tempdata_to_excel[i].row_halal
        ? (tempdata_to_excel[i].row_m = tempdata_to_excel[i].row_halal)
        : (tempdata_to_excel[i].row_m = " ");

      tempdata_to_excel[i].grave_halal
        ? (tempdata_to_excel[i].grave_m = tempdata_to_excel[i].grave_halal)
        : (tempdata_to_excel[i].grave_m = " ");

      tempdata_to_excel[i].kevaInfo
        ? (tempdata_to_excel[i].kevaInfo_m = tempdata_to_excel[i].kevaInfo)
        : (tempdata_to_excel[i].kevaInfo_m = " ");

      // !========================================

      tempdata_to_excel[i].idNumber
        ? (tempdata_to_excel[i].idNumber_m = tempdata_to_excel[i].idNumber)
        : (tempdata_to_excel[i].idNumber_m = " ");

      tempdata_to_excel[i].casualtiesPersonalnumber
        ? (tempdata_to_excel[i].casualtiesPersonalnumber_m =
            tempdata_to_excel[i].casualtiesPersonalnumber)
        : (tempdata_to_excel[i].casualtiesPersonalnumber_m = " ");

      tempdata_to_excel[i].relationship
        ? (tempdata_to_excel[i].relationship_m = tempdata_to_excel[i].relationship)
        : (tempdata_to_excel[i].relationship_m = " ");

      tempdata_to_excel[i].firstName
        ? (tempdata_to_excel[i].firstName_m = tempdata_to_excel[i].firstName)
        : (tempdata_to_excel[i].firstName_m = " ");

      tempdata_to_excel[i].lastName
        ? (tempdata_to_excel[i].lastName_m = tempdata_to_excel[i].lastName)
        : (tempdata_to_excel[i].lastName_m = " ");

      tempdata_to_excel[i].phoneNumber
        ? (tempdata_to_excel[i].phoneNumber_m = tempdata_to_excel[i].phoneNumber)
        : (tempdata_to_excel[i].phoneNumber_m = " ");

      tempdata_to_excel[i].phoneNumber2
        ? (tempdata_to_excel[i].phoneNumber2_m = tempdata_to_excel[i].phoneNumber2)
        : (tempdata_to_excel[i].phoneNumber2_m = " ");

      tempdata_to_excel[i].address
        ? (tempdata_to_excel[i].address_m = tempdata_to_excel[i].address)
        : (tempdata_to_excel[i].address_m = " ");

      tempdata_to_excel[i].city
        ? (tempdata_to_excel[i].city_m = tempdata_to_excel[i].city)
        : (tempdata_to_excel[i].city_m = " ");

      tempdata_to_excel[i].letterReciver
        ? (tempdata_to_excel[i].letterReciver_m = tempdata_to_excel[i].letterReciver)
        : (tempdata_to_excel[i].letterReciver_m = " ");

      tempdata_to_excel[i].giftReciver
        ? (tempdata_to_excel[i].giftReciver_m = tempdata_to_excel[i].giftReciver)
        : (tempdata_to_excel[i].giftReciver_m = " ");

      tempdata_to_excel[i].visitWanted
        ? (tempdata_to_excel[i].visitWanted_m = tempdata_to_excel[i].visitWanted)
        : (tempdata_to_excel[i].visitWanted_m = " ");

      tempdata_to_excel[i].dead
        ? (tempdata_to_excel[i].dead_m = tempdata_to_excel[i].dead)
        : (tempdata_to_excel[i].dead_m = " ");

      tempdata_to_excel[i].note
        ? (tempdata_to_excel[i].note_m = tempdata_to_excel[i].note)
        : (tempdata_to_excel[i].note_m = " ");

      tempdata_to_excel[i].updatedDate
        ? (tempdata_to_excel[i].updatedDate_m = tempdata_to_excel[i].updatedDate)
        : (tempdata_to_excel[i].updatedDate_m = " ");
    }

    // export to excel -fix
    for (let i = 0; i < tempdata_to_excel.length; i++) {
      // delete unwanted fields
      delete tempdata_to_excel[i].name_halal;
      delete tempdata_to_excel[i].personalnumber_halal;
      delete tempdata_to_excel[i].idnum_halal;
      delete tempdata_to_excel[i].rank_halal;
      delete tempdata_to_excel[i].lastname_halal;
      delete tempdata_to_excel[i].pikod_halal;
      delete tempdata_to_excel[i].pikod_kashak_halal;
      delete tempdata_to_excel[i].date_death_halal;
      delete tempdata_to_excel[i].date_death_heb_halal;
      delete tempdata_to_excel[i].what_happend_halal;
      delete tempdata_to_excel[i].Description_death_halal;
      delete tempdata_to_excel[i].cemetery_halal;
      delete tempdata_to_excel[i].plot_halal;
      delete tempdata_to_excel[i].row_halal;
      delete tempdata_to_excel[i].grave_halal;

      delete tempdata_to_excel[i].idNumber;
      delete tempdata_to_excel[i].relationship;
      delete tempdata_to_excel[i].firstName;
      delete tempdata_to_excel[i].lastName;
      delete tempdata_to_excel[i].phoneNumber;
      delete tempdata_to_excel[i].phoneNumber2;
      delete tempdata_to_excel[i].address;
      delete tempdata_to_excel[i].city;
      delete tempdata_to_excel[i].letterReciver;
      delete tempdata_to_excel[i].giftReciver;
      delete tempdata_to_excel[i].visitWanted;
      delete tempdata_to_excel[i].dead;
      delete tempdata_to_excel[i].letterReciver_b;
      delete tempdata_to_excel[i].giftReciver_b;
      delete tempdata_to_excel[i].visitWanted_b;
      delete tempdata_to_excel[i].dead_b;
      delete tempdata_to_excel[i].note;
      delete tempdata_to_excel[i].updatedDate;
      delete tempdata_to_excel[i].kevaInfo;

      delete tempdata_to_excel[i].casualtiesInfo;
      delete tempdata_to_excel[i].casualtiesInfo;
    }

    console.log(tempdata_to_excel);

    const currentDate = new Date();
    const month = (currentDate.getMonth() + 1).toString().padStart(2, "0");
    const day = currentDate.getDate().toString().padStart(2, "0");

    let EXCEL_EXTENSION = ".xlsx";
    let worksheet = XLSX.WorkSheet;
    let sheetName = `דוח שארים ${day}-${month}-${currentDate.getFullYear()}`;

    const headers = {
      name_m: "שם חלל",
      lastname_m: "שם משפחה חלל",
      personalnumber_m: "מספר אישי חלל",
      idnum_m: "ת.ז חלל",
      rank_m: "דרגה חלל",
      pikod_m: "פיקוד",
      pikod_kashak_m: ' פיקוד לפי קש"ק',
      date_death_m: "תאריך פטירה",
      date_death_heb_m: "תאריך פטירה עברי",
      what_happend_m: "נסיבות נפילה ראשי",
      Description_death_m: "תיאור הנפילה",
      cemetery_m: "בית העלמין",
      plot_m: "חלקה",
      row_m: "שורה",
      grave_m: "קבר",

      kevaInfo_m: "פרטי קשר הקבע",
      idNumber_m: "מספר זהות",
      relationship_m: "קירבה",
      firstName_m: "שם פרטי",
      lastName_m: "שם משפחה",
      phoneNumber_m: "טלפון",
      phoneNumber2_m: "טלפון נוסף",
      address_m: "כתובת",
      city_m: "עיר",
      letterReciver_m: "מקבל מכתב",
      giftReciver_m: "זכאי לשי",
      visitWanted_m: "מעוניין בביקור",
      dead_m: "נפטר",
      note_m: "הערות",
      updatedDate_m: "תאריך עדכון",
    };
    tempdata_to_excel.unshift(headers); // if custom header, then make sure first row of data is custom header

    worksheet = XLSX.utils.json_to_sheet(tempdata_to_excel, {
      skipHeader: true,
    });

    const workbook = XLSX.utils.book_new();
    // const fileName = `דוח שארים- ${
    //   currentSoldierKeva.personalnumber
    // }- ${day}-${month}-${currentDate.getFullYear()}${EXCEL_EXTENSION}`;
    const fileName = `דוח שארים- ${currentViewer.personalnumber}${EXCEL_EXTENSION}`;
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    XLSX.writeFile(workbook, fileName);

    window.location.reload();
  }

  function handleChange(evt) {
    const { value, name } = evt.target;
    if (name === "letterReciver") {
      setLetterReciver(value);
    } else if (name === "giftReciver") {
      setGiftReciver(value);
    } else if (name === "visitWanted") {
      setVisitWanted(value);
    } else if (name === "dead") {
      setDead(value);
    }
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
                {props.viewType === "Halal" && (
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
                )}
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
            <MDBox mx={2} mt={1} px={2}>
              <Row>
                <Col
                  style={{
                    justifyContent: "right",
                    alignContent: "right",
                    textAlign: "right",
                  }}
                >
                  <h6 style={{}}>מקבל מכתב</h6>
                  <Input
                    placeholder="מקבל מכתב"
                    type="select"
                    name="letterReciver"
                    value={letterReciver}
                    onChange={handleChange}
                  >
                    <option value="בחר">בחר</option>
                    <option value={true}>כן</option>
                    <option value={false}>לא</option>
                  </Input>
                </Col>
                <Col
                  style={{
                    justifyContent: "right",
                    alignContent: "right",
                    textAlign: "right",
                  }}
                >
                  <h6 style={{}}>זכאי לשי</h6>
                  <Input
                    placeholder="זכאי לשי"
                    type="select"
                    name="giftReciver"
                    value={giftReciver}
                    onChange={handleChange}
                  >
                    <option value="בחר">בחר</option>
                    <option value={true}>כן</option>
                    <option value={false}>לא</option>
                  </Input>
                </Col>
                <Col
                  style={{
                    justifyContent: "right",
                    alignContent: "right",
                    textAlign: "right",
                  }}
                >
                  <h6 style={{}}>מעוניין בביקור</h6>
                  <Input
                    placeholder="מעוניין בביקור"
                    type="select"
                    name="visitWanted"
                    value={visitWanted}
                    onChange={handleChange}
                  >
                    <option value="בחר">בחר</option>
                    <option value={true}>כן</option>
                    <option value={false}>לא</option>
                  </Input>
                </Col>
                <Col
                  style={{
                    justifyContent: "right",
                    alignContent: "right",
                    textAlign: "right",
                  }}
                >
                  <h6 style={{}}>נפטר</h6>
                  <Input
                    placeholder="נפטר"
                    type="select"
                    name="dead"
                    value={dead}
                    onChange={handleChange}
                  >
                    <option value="בחר">בחר</option>
                    <option value={true}>כן</option>
                    <option value={false}>לא</option>
                  </Input>
                </Col>
              </Row>
            </MDBox>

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
                  לא קיימים שארים המקושרים לאיש קבע זה{" "}
                </MDTypography>
              )}
            </MDBox>
          </Card>
        </Grid>
      </Grid>
    </MDBox>
  );
  return props.viewType === "All" ? (
    <DashboardLayout>
      <DashboardNavbar />
      {showError()}
      {table()}
      {addFile()}
      <Outlet />
      <Footer />
    </DashboardLayout>
  ) : (
    <>
      {showError()}
      {table()}
      {addFile()}
      <Outlet />
    </>
  );
};

export default casualtiesFamilyTable;
