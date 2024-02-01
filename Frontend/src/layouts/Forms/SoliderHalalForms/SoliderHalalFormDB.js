/* eslint-disable no-shadow */
/* eslint-disable import/first */
/* eslint-disable eqeqeq */
/* eslint-disable react/prop-types */
/* eslint-disable no-plusplus */
/* eslint-disable no-self-assign */
/* eslint-disable react/jsx-boolean-value */
/* eslint-disable no-underscore-dangle */
/* eslint-disable no-param-reassign */
/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable import/no-unresolved */
/* eslint-disable no-lonely-if */
/* eslint-disable camelcase */
/* eslint-disable prettier/prettier */
/* eslint-disable no-console */
/* eslint-disable react/no-array-index-key */
/* eslint-disable react/function-component-definition */
/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-use-before-define */
/* eslint-disable react/button-has-type */
/* eslint-disable react/jsx-no-bind */
/* eslint-disable consistent-return */
/* eslint-disable import/newline-after-import */
/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable no-unused-vars */
// Material Dashboard 2 React components
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Icon from "@mui/material/Icon";
import NativeSelect from "@mui/material/NativeSelect";
import MDBox from "components/MDBox";
import MDButton from "components/MDButton";
import MDInput from "components/MDInput";
import MDTypography from "components/MDTypography";
import Dropzone from "react-dropzone-uploader";
import Popup from "reactjs-popup";
// import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
// import DialogContent from "@mui/material/DialogContent";
// import DialogTitle from "@mui/material/DialogTitle";
import FormControl from "@mui/material/FormControl";
import Grid from "@mui/material/Grid";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import OutlinedInput from "@mui/material/OutlinedInput";

// Material Dashboard 2 React example components
import Footer from "examples/Footer";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";

import CasualtiesFamilyTable from "layouts/tables/casualtiesFamilyTable";

import axios from "axios";
import React, { useEffect, useState } from "react";
import { DragDropContext, Draggable, Droppable } from "react-beautiful-dnd";
import { Link, Navigate, Outlet, useNavigate, useParams } from "react-router-dom";
// import { Upload } from "antd-upload";
// import { multipleFilesUpload } from "../../data/api";

import TextareaAutosize from "@mui/base/TextareaAutosize";
import { produce } from "immer";
import { generate } from "shortid";

import { useDropzone } from "react-dropzone";
import { Icons, ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  // Button,
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  Form,
  FormGroup,
  FormText,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  Label,
  Row,
} from "reactstrap";

// Material Dashboard 2 React Components
import {
  Autocomplete,
  Dialog,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Modal,
  Select,
  Switch,
  TextField,
} from "@mui/material";
import MDAlert from "components/MDAlert";
import { DropzoneAreaBase } from "material-ui-dropzone";
import { DropzoneArea } from "react-mui-dropzone";

// for file upload from Data
import { singleFileUpload } from "Data/api";

// user and auth import
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import { authenticate, isAuthenticated, signin } from "auth/index";
import MDProgress from "components/MDProgress";
import { m } from "framer-motion";
const { user } = isAuthenticated();

import { HDate, months } from "@hebcal/core";
import Overview from "layouts/profile";

// console.log("Hozla Print Request Form");
// console.log(user);

// FIXME_ARMY - all the alam wans need to be fixed

export default function SoldierHalalFormDB() {
  const params = useParams();
  const navigate = useNavigate();

  const [isEditMode, setEditMode] = useState(false);

  const [ranks, setRanks] = useState([]);
  const [familyStatus, setFamilyStatus] = useState([]);
  const [forces, setForces] = useState([]);
  const [typeService, setTypeService] = useState([]);
  const [professions, setProfession] = useState([]);
  const [minoritys, setMinority] = useState([]);
  const [mainFall, setMainFall] = useState([]);
  const [cemeterys, setCemetery] = useState([]);

  const [pikods, setPikods] = useState([]);
  const [pikod_kashaks, setPikodKashaks] = useState([]);
  const [units, setUnits] = useState([]);
  // const [ogdas, setOgdas] = useState([]);
  // const [hativas, setHativas] = useState([]);
  // const [gdods, setGdods] = useState([]);

  // const [hebdate, sethebdate] = useState("");

  const [data, setData] = useState({
    error: false,
    successmsg: false,
    loading: false,
    NavigateToReferrer: false,
  });

  const [reportData, setReportData] = useState({});
  const [profileData, setProfileData] = useState([]);
  const [profileHeaderData, setProfileHeaderData] = useState([]);

  const inputRef = React.useRef(null);

  const [day, setDay] = useState([]);
  const [month, setMonth] = useState([]);
  const [year, setYear] = useState([]);

  function setProfile(d) {
    setProfileHeaderData([
      { label: "שם פרטי", value: d.name },
      { label: "שם משפחה", value: d.lastname },
      { label: "דרגה", value: d.rank },
      { label: "מספר אישי", value: d.personalnumber },
      { label: "מספר תז", value: d.idnum },
    ]);
    setProfileData([
      // { label: "שם פרטי", value: reportData.name },
      // { label: "שם משפחה", value: reportData.lastname },
      // { label: "דרגה", value: reportData.rank },
      // { label: "מספר אישי", value: reportData.personalnumber },
      // { label: "מספר תז", value: reportData.idnum },

      { label: "תאריך לידה", value: d.date_born },
      { label: "ארץ לידה", value: d.country_born },

      { label: "מצב משפחתי", value: d.family_status },
      { label: 'מספר תיק במשהב"ט הורים', value: d.number_case_perants },
      { label: 'מספר תיק במשהב"ט אלמן/ה', value: d.number_case_widower },
      { label: 'מוכר למשהב"ט', value: d.familiar },

      { label: "פיקוד", value: d.pikod },
      { label: "אוגדה", value: d.ogda },
      { label: "חטיבה", value: d.hativa },
      { label: "גדוד", value: d.gdod },

      { label: 'פיקוד לפי קש"ק', value: d.pikod_kashak },
      { label: 'אוגדה לפי קש"ק', value: d.ogda_kashak },
      { label: 'חטיבה לפי קש"ק', value: d.hativa_kashak },
      { label: 'גדוד לפי קש"ק', value: d.gdod_kashak },

      { label: "חיל משנה", value: d.force },

      { label: "סוג שירות", value: d.type_service },
      { label: "מקצוע צבאי", value: d.military_profession },

      { label: "סוג מיעוטים", value: d.type_minority },

      { label: "שכול מרובה", value: d.bereavement },

      { label: "תאריך פטירה", value: d.date_death },
      { label: "תאריך פטירה עברי", value: d.date_death },

      { label: "נסיבות נפילה ראשי", value: d.what_happend },
      { label: "תיאור הנפילה", value: d.Description_death },
      { label: "מקום הנפילה", value: d.place_death },

      { label: "בית עלמין", value: d.cemetery },
      { label: "חלקה", value: d.plot },
      { label: "שורה", value: d.row },
      { label: "קבר", value: d.grave },
    ]);
  }

  useEffect(() => {
    const classReportTemp = "";
    axios
      .get(`http://localhost:5000/authrityManagmentAPI/halals/${params.id}`)
      .then((response) => {
        setReportData(response.data);
      })
      .catch((error) => {
        setData({
          ...data,
          error: true,
          successmsg: false,
          loading: false,
          NavigateToReferrer: false,
        });
      });

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/day/`)
      .then((response) => {
        setDay(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/month/`)
      .then((response) => {
        setMonth(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/year/`)
      .then((response) => {
        setYear(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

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

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/unit`)
      .then((response) => {
        setUnits(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    //   axios
    //     .get(`http://localhost:5000/authrityManagmentAPI/Ogda/ogda`)
    //     .then((response) => {
    //       setOgdas(response.data);
    //       // console.log(response.data);
    //     })
    //     .catch((error) => {
    //       console.log(error);
    //     });

    //   axios
    //     .get(`http://localhost:5000/authrityManagmentAPI/Hativa/hativa`)
    //     .then((response) => {
    //       setHativas(response.data);
    //       // console.log(response.data);
    //     })
    //     .catch((error) => {
    //       console.log(error);
    //     });

    //   axios
    //     .get(`http://localhost:5000/authrityManagmentAPI/Gdod/gdod`)
    //     .then((response) => {
    //       setGdods(response.data);
    //       // console.log(response.data);
    //     })
    //     .catch((error) => {
    //       console.log(error);
    //     });
  }, []);

  // useEffect(() => {
  //   axios
  //     .post(`http://localhost:5000/authrityManagmentAPI/Ogda/ogda/ogdotByPikodId`, {
  //       pikod: reportData.pikod,
  //     })
  //     .then((response) => {
  //       setOgdas(response.data);
  //       // console.log(response.data);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, [reportData.pikod]);

  // useEffect(() => {
  //   axios
  //     .post(`http://localhost:5000/authrityManagmentAPI/Hativa/hativa/hativasbyogdaid`, {
  //       ogda: reportData.ogda,
  //     })
  //     .then((response) => {
  //       setHativas(response.data);
  //       // console.log(response.data);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, [reportData.ogda]);

  // useEffect(() => {
  //   axios
  //     .post(`http://localhost:5000/authrityManagmentAPI/Gdod/gdod/gdodsByHativaId`, {
  //       hativa: reportData.hativa,
  //     })
  //     .then((response) => {
  //       setGdods(response.data);
  //       // console.log(response.data);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, [reportData.hativa]);

  function handleChange(evt) {
    const { value } = evt.target;
    // if (evt.target.name === "date_death") {
    //     const inputDateStr = evt.target.value;
    //     const inputDate = new Date(inputDateStr);
    //     const hebcalDate = new HDate(inputDate);
    //     console.log(hebcalDate.renderGematriya());
    //     const hebrewDate = hebcalDate.renderGematriya();
    //     console.log(hebrewDate);

    //     setReportData({ ...reportData, [evt.target.name]: value, date_death_heb:hebrewDate});
    //   } else {

    setReportData({ ...reportData, [evt.target.name]: value });
    //   }
  }

  const onSubmit = (event) => {
    event.preventDefault();
    if (CheckFormData(event)) {
      SendFormData(event);
    }
  };
  const CheckFormData = () => {
    let flag = true;
    const ErrorReason = [];

    if (reportData.personalnumber === "") {
      flag = false;
      ErrorReason.push("אנא הכנס מספר אישי");
    }
    if (reportData.idnum === "") {
      flag = false;
      ErrorReason.push("אנא הכנס מספר זהות");
    }

    if (reportData.rank === "") {
      flag = false;
      ErrorReason.push("אנא הכנס דרגה");
    }

    if (reportData.name === "") {
      flag = false;
      ErrorReason.push("אנא הכנס שם פרטי");
    }

    if (reportData.lastname === "") {
      flag = false;
      ErrorReason.push("אנא הכנס שם משפחה");
    }

    // if (reportData.pikod === "") {
    //   flag = false;
    //   ErrorReason.push("אנא בחר פיקוד");
    // }

    // if (reportData.pikod_kashak === "") {
    //   flag = false;
    //   ErrorReason.push("אנא בחר פיקוד על פי קשר קבע");
    // }

    // if (reportData.unit === "") {
    //   flag = false;
    //   ErrorReason.push("אנא בחר יחידה");
    // }

    // if (data.shar === "") {
    //   flag = false;
    //   ErrorReason.push("אנא הכנס פרטי שאר");
    // }

    if (flag !== true) {
      ErrorReason.forEach((reason) => {
        toast.error(reason);
        return false;
        // setData({ ...data, loading: false, successmsg: false, error: true });
      });
    } else {
      return true;
      // setData({ ...data, loading: false, successmsg: true, error: false });
    }
  };

  const SendFormData = async (event) => {
    event.preventDefault();

    setData({
      ...data,
      loading: true,
      successmsg: false,
      error: false,
      NavigateToReferrer: false,
    });
    const requestData = {
      personalnumber: reportData.personalnumber,
      rank: reportData.rank,
      name: reportData.name,
      lastname: reportData.lastname,
      pikod: reportData.pikod,
      unit: reportData.unit,
      // ogda: reportData.ogda,
      // hativa: reportData.hativa,
      // gdod: reportData.gdod,
      idnum: reportData.idnum,
      date_born: reportData.date_born,
      country_born: reportData.country_born,
      family_status: reportData.family_status,
      number_case_perants: reportData.number_case_perants,
      number_case_widower: reportData.number_case_widower,
      familiar: reportData.familiar,
      pikod_kashak: reportData.pikod_kashak,
      // ogda_kashak: reportData.ogda_kashak,
      // hativa_kashak: reportData.hativa_kashak,
      // gdod_kashak: reportData.gdod_kashak,
      force: reportData.force,
      type_service: reportData.type_service,
      military_profession: reportData.military_profession,
      type_minority: reportData.type_minority,
      bereavement: reportData.bereavement,
      date_death: reportData.date_death,
      day_death_heb: reportData.day_death_heb,
      month_death_heb: reportData.month_death_heb,
      year_death_heb: reportData.year_death_heb,

      what_happend: reportData.what_happend,
      Description_death: reportData.Description_death,
      place_death: reportData.place_death,
      cemetery: reportData.cemetery,
      cemeteryArea: reportData.cemeteryArea,
      plot: reportData.plot,
      row: reportData.row,
      grave: reportData.grave,
      note: reportData.note,
    };
    axios
      .post(`http://localhost:5000/authrityManagmentAPI/halals/update/${params.id}`, requestData)
      .then((response) => {
        setData({
          ...data,
          loading: false,
          error: false,
          successmsg: true,
          NavigateToReferrer: false,
        });
        // toast.success(`הטופס נשלח בהצלחה`);
        // history.push(`/signin`);
        console.log(response.data);
      })
      .catch((error) => {
        // console.log(error);
        setData({
          ...data,
          errortype: error.response,
          loading: false,
          error: true,
          NavigateToReferrer: false,
        });
      });
  };

  const handleCloseSuccsecModal = () => {
    setData({ ...data, loading: false, error: false, successmsg: false, NavigateToReferrer: true });
  };
  const handleCloseLoadingModal = () => {
    setData({ ...data, loading: false });
  };
  const handleCloseErrorModal = () => {
    setData({
      ...data,
      loading: false,
      error: false,
      successmsg: false,
      NavigateToReferrer: false,
    });
  };
  const NavigateUser = () => {
    if (data.NavigateToReferrer) {
      navigate(-1);
      // return <Navigate to="/HomePage" />;
      // window.location.href = window.location.href;
    }
  };

  const showSuccess = () => (
    <Dialog
      open={data.successmsg}
      onClose={handleCloseSuccsecModal}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <MDBox
        variant="gradient"
        bgColor="mekatnar"
        coloredShadow="mekatnar"
        borderRadius="l"
        // mx={2}
        // mt={2}
        p={3}
        // mb={2}
        textAlign="center"
      >
        <MDTypography variant="h1" fontWeight="medium" color="white" mt={1}>
          פרטי החלל עודכנו בהצלחה
        </MDTypography>
      </MDBox>
    </Dialog>
  );
  const showError = () => (
    <Dialog
      open={data.error}
      onClose={handleCloseErrorModal}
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
          שגיאה בשליחת הבקשה
        </MDTypography>

        <DialogContent>
          <MDTypography variant="h6" fontWeight="medium" color="white" mt={1}>
            אנא נסה שנית מאוחר יותר
          </MDTypography>
        </DialogContent>
      </MDBox>
    </Dialog>
  );
  const showLoading = () => (
    <Dialog
      open={data.loading}
      onClose={handleCloseLoadingModal}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <MDBox
        variant="gradient"
        bgColor="mekatnar"
        coloredShadow="mekatnar"
        borderRadius="l"
        // mx={2}
        // mt={2}
        p={3}
        px={5}
        // mb={2}
        textAlign="center"
      >
        <MDTypography variant="h1" fontWeight="medium" color="white" mt={1}>
          בטעינה
        </MDTypography>

        <DialogContent>
          <MDTypography variant="h5" fontWeight="medium" color="white" mt={1}>
            שליחת הטופס תיקח מספר רגעים...
          </MDTypography>
        </DialogContent>
      </MDBox>
    </Dialog>
  );

  const getname = (idnum, arr) => {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i]._id === idnum) return arr[i].name;
    }
    return "";
  };

  const soldierHalalFormDB = () => (
    <Container className="" dir="rtl">
      <Row className="justify-content-center">
        <Col lg="8" md="8">
          <Card className="shadow border-0">
            <CardBody className="px-lg-8 py-lg-10">
              <MDBox
                variant="gradient"
                bgColor="mekatnar"
                borderRadius="lg"
                coloredShadow="mekatnar"
                mx={2}
                mt={-3}
                p={3}
                mb={1}
                textAlign="center"
              >
                <MDTypography variant="h4" fontWeight="medium" color="white" mt={1}>
                  טופס עדכון פרטי החלל
                </MDTypography>
              </MDBox>
              <Form
                style={{ textAlign: "right", paddingBottom: "1rem", paddingTop: "1rem" }}
                role="form"
              >
                <FormGroup>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}> מספר אישי*</h6>
                      <Input
                        placeholder="מספר אישי"
                        type="string"
                        name="personalnumber"
                        value={reportData.personalnumber}
                        onChange={handleChange}
                      />
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>מספר זהות*</h6>
                      <Input
                        placeholder="מספר זהות"
                        type="string"
                        name="idnum"
                        value={reportData.idnum}
                        onChange={handleChange}
                      />
                    </Col>

                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>דרגה*</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="rank"
                        type="select"
                        value={reportData.rank}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {ranks.map((rank) => (
                          <option value={rank._id}>{rank.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                  </Row>
                </FormGroup>
                <FormGroup>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>שם פרטי *</h6>
                      <Input
                        placeholder="שם פרטי"
                        type="string"
                        name="name"
                        value={reportData.name}
                        onChange={handleChange}
                      />
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>שם משפחה *</h6>
                      <Input
                        placeholder="שם משפחה"
                        type="string"
                        name="lastname"
                        value={reportData.lastname}
                        onChange={handleChange}
                      />
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>תאריך לידה</h6>
                      <Input
                        placeholder="תאריך לידה"
                        type="date"
                        name="date_born"
                        value={reportData.date_born?.split("T")[0]}
                        onChange={handleChange}
                      />
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>ארץ לידה</h6>
                      <Input
                        placeholder="ארץ לידה"
                        type="string"
                        name="country_born"
                        value={reportData.country_born}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                </FormGroup>
                <FormGroup>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>מצב משפחתי</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="family_status"
                        type="select"
                        value={reportData.family_status}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {familyStatus.map((familystatus) => (
                          <option value={familystatus._id}>{familystatus.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>מספר תיק במשהב"ט הורים</h6>
                      <Input
                        placeholder='מספר תיק במשהב"ט הורים'
                        type="string"
                        name="number_case_perants"
                        value={reportData.number_case_perants}
                        onChange={handleChange}
                      />
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>מספר תיק במשהב"ט אלמן/ה</h6>
                      <Input
                        placeholder='מספר תיק במשהב"ט אלמן/ה'
                        type="string"
                        name="number_case_widower"
                        value={reportData.number_case_widower}
                        onChange={handleChange}
                      />
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>מוכר למשהב"ט</h6>
                      <Input
                        placeholder='מוכר למשהב"ט'
                        type="select"
                        name="familiar"
                        value={reportData.familiar}
                        onChange={handleChange}
                        id="selfamiliar"
                      >
                        <option value="בחר">בחר</option>
                        <option value={true}>כן</option>
                        <option value={false}>לא</option>
                      </Input>
                    </Col>
                  </Row>
                </FormGroup>
                <FormGroup>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>יחידה*</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="unit"
                        type="select"
                        value={reportData.unit}
                        onChange={handleChange}
                        // disabled={data.ogda_kashak !== ""}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {units.map((unit) => (
                          <option value={unit._id}>{unit.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>פיקוד *</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="pikod"
                        type="select"
                        value={reportData.pikod}
                        onChange={handleChange}
                        // disabled={reportData.ogda !== ""}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {pikods.map((pikod) => (
                          <option value={pikod._id}>{pikod.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>פיקוד לפי קש"ק*</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="pikod_kashak"
                        type="select"
                        value={reportData.pikod_kashak}
                        onChange={handleChange}
                        // disabled={data.ogda_kashak !== ""}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {pikod_kashaks.map((pikod) => (
                          <option value={pikod._id}>{pikod.name}</option>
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
                      <h6 style={{}}>אוגדה *</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="ogda"
                        type="select"
                        value={reportData.ogda}
                        onChange={handleChange}
                        disabled={reportData.hativa !== ""}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {ogdas.map((ogda) => (
                          <option value={ogda._id}>{ogda.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>חטיבה *</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="hativa"
                        type="select"
                        value={reportData.hativa}
                        onChange={handleChange}
                        disabled={reportData.gdod !== ""}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {hativas.map((hativa) => (
                          <option value={hativa._id}>{hativa.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>גדוד *</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="gdod"
                        type="select"
                        value={reportData.gdod}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {gdods.map((gdod) => (
                          <option value={gdod._id}>{gdod.name}</option>
                        ))}{" "}
                      </Input>
                    </Col> */}
                  </Row>
                </FormGroup>
                {/* <FormGroup>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>פיקוד לפי קש"ק</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="pikod_kashak"
                        type="select"
                        value={reportData.pikod_kashak}
                        onChange={handleChange}
                        disabled={reportData.ogda_kashak !== ""}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {pikods.map((pikod) => (
                          <option value={pikod._id}>{pikod.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>אוגדה לפי קש"ק</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="ogda_kashak"
                        type="select"
                        value={reportData.ogda_kashak}
                        onChange={handleChange}
                        disabled={reportData.hativa_kashak !== ""}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {ogdas.map((ogda) => (
                          <option value={ogda._id}>{ogda.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>חטיבה לפי קש"ק</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="hativa_kashak"
                        type="select"
                        value={reportData.hativa_kashak}
                        onChange={handleChange}
                        disabled={reportData.gdod_kashak !== ""}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {hativas.map((hativa) => (
                          <option value={hativa._id}>{hativa.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>גדוד לפי קש"ק</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="gdod_kashak"
                        type="select"
                        value={reportData.gdod_kashak}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {gdods.map((gdod) => (
                          <option value={gdod._id}>{gdod.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                  </Row>
                </FormGroup> */}
                <FormGroup>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>חיל משנה</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="force"
                        type="select"
                        value={reportData.force}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {forces.map((force) => (
                          <option value={force._id}>{force.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>סוג שירות</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="type_service"
                        type="select"
                        value={reportData.type_service}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {typeService.map((typeservice) => (
                          <option value={typeservice._id}>{typeservice.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>מקצוע צבאי</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="military_profession"
                        type="select"
                        value={reportData.military_profession}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {professions.map((profession) => (
                          <option value={profession._id}>{profession.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                  </Row>
                </FormGroup>
                <FormGroup>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>סוג מיעוטים</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="type_minority"
                        type="select"
                        value={reportData.type_minority}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {minoritys.map((minority) => (
                          <option value={minority._id}>{minority.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>שכול מרובה</h6>
                      <Input
                        placeholder="שכול מרובה"
                        type="select"
                        name="bereavement"
                        value={reportData.bereavement}
                        onChange={handleChange}
                        id="selbereavement"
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
                      <h6 style={{}}>תאריך פטירה</h6>
                      <Input
                        placeholder="תאריך פטירה"
                        type="date"
                        name="date_death"
                        value={reportData.date_death?.split("T")[0]}
                        onChange={handleChange}
                      />
                    </Col>
                    {/* <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>תאריך פטירה עברי</h6>
                      <Input
                        placeholder="תאריך פטירה עברי"
                        type="string"
                        name="date_death_heb"
                        value={reportData.date_death_heb}
                        onChange={handleChange}
                      />
                    </Col> */}
                  </Row>
                </FormGroup>
                <FormGroup>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>יום פטירה עברי</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="day_death_heb"
                        type="select"
                        value={reportData.day_death_heb}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {day.map((d) => (
                          <option value={d._id}>{d.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>חודש פטירה עברי</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="month_death_heb"
                        type="select"
                        value={reportData.month_death_heb}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {month.map((m) => (
                          <option value={m._id}>{m.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>שנה פטירה עברי</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="year_death_heb"
                        type="select"
                        value={reportData.year_death_heb}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {year.map((y) => (
                          <option value={y._id}>{y.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                  </Row>
                </FormGroup>
                <FormGroup>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>נסיבות נפילה ראשי</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="what_happend"
                        type="select"
                        value={reportData.what_happend}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {mainFall.map((mainfall) => (
                          <option value={mainfall._id}>{mainfall.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>תיאור הנפילה</h6>
                      <Input
                        placeholder="תיאור הנפילה"
                        type="textarea"
                        name="Description_death"
                        value={reportData.Description_death}
                        onChange={handleChange}
                      />
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>מקום הנפילה</h6>
                      <Input
                        placeholder="מקום הנפילה"
                        type="string"
                        name="place_death"
                        value={reportData.place_death}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                </FormGroup>
                <FormGroup>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>בית עלמין</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="cemetery"
                        type="select"
                        value={reportData.cemetery}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {cemeterys.map((cemetery) => (
                          <option value={cemetery._id}>{cemetery.name}</option>
                        ))}{" "}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>אזור קבורה</h6>
                      <Input
                        placeholder="אזור קבורה"
                        type="string"
                        name="cemeteryArea"
                        value={reportData.cemeteryArea}
                        onChange={handleChange}
                      />
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>חלקה</h6>
                      <Input
                        placeholder="חלקה"
                        type="string"
                        name="plot"
                        value={reportData.plot}
                        onChange={handleChange}
                      />
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>שורה</h6>
                      <Input
                        placeholder="שורה"
                        type="string"
                        name="row"
                        value={reportData.row}
                        onChange={handleChange}
                      />
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>קבר</h6>
                      <Input
                        placeholder="קבר"
                        type="string"
                        name="grave"
                        value={reportData.grave}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                </FormGroup>
                <FormGroup>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        marginTop: "1rem",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>הערות</h6>
                      <Input
                        placeholder="הערות"
                        type="textarea"
                        name="note"
                        value={reportData.note}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                </FormGroup>
                <FormGroup>
                  <Row>
                    <Col>
                      <div style={{ paddingRight: "200px" }}>
                        <MDButton
                          color="success"
                          size="large"
                          onClick={onSubmit}
                          className="btn-new-blue"
                          type="submit"
                          startIcon={<Icon fontSize="small">done</Icon>}
                        >
                          שמור שינויים
                        </MDButton>
                      </div>
                    </Col>
                    <Col>
                      <div style={{ paddingLeft: "200px" }}>
                        <MDButton
                          color="error"
                          size="large"
                          className="btn-new-blue"
                          startIcon={<Icon fontSize="small">clear</Icon>}
                          onClick={() => navigate(-1)}
                        >
                          אל תשמור שינויים
                        </MDButton>
                      </div>
                    </Col>
                  </Row>
                </FormGroup>
              </Form>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );

  const handleEditModeClick = () => {
    setEditMode(!isEditMode);
  };

  return isEditMode ? (
    <DashboardLayout>
      <DashboardNavbar />
      <MDBox display="flex" alignItems="center" mb={0.5} ml={-1.5}>
        <MDBox mt={0.5}>
          <Switch checked={isEditMode} onChange={handleEditModeClick} />
        </MDBox>
        <MDBox width="80%" ml={0.5}>
          <MDTypography variant="body1" fontWeight="regular" color="text">
            מצב עריכה
          </MDTypography>
        </MDBox>
        {/* <MDButton
          onClick={handleEditModeClick}
          variant="gradient"
          color="mekatnar"
          circular="true"
          iconOnly="true"
          size="medium"
        >
          <Icon>visibility</Icon>
        </MDButton> */}
      </MDBox>
      <MDBox pt={6} pb={3}>
        {/* //! fot the pop up warning windoes */}
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
        {showError()}
        {showSuccess()}
        {showLoading()}
        {NavigateUser()}
        {soldierHalalFormDB()}
      </MDBox>
      <MDBox pt={6} pb={3}>
        <CasualtiesFamilyTable halalID={params.id} viewType="Halal" />
      </MDBox>
      <Footer />
      <Outlet />
    </DashboardLayout>
  ) : (
    <>
      <Overview
        profileTitle="פרטי החלל"
        profileDescription=""
        // profileInfo={profileData}
        // profileHeader={profileHeaderData}
        isEditMode={isEditMode}
        handleEditModeClick={handleEditModeClick}
      />
    </>
  );
}
