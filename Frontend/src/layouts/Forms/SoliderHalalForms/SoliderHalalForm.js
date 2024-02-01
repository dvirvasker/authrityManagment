/* eslint-disable import/first */
/* eslint-disable no-shadow */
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
// TODO check mult-files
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

import axios from "axios";
import React, { useEffect, useState } from "react";
import { DragDropContext, Draggable, Droppable } from "react-beautiful-dnd";
import { Link, Navigate, Outlet, useNavigate } from "react-router-dom";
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
  TextField,
} from "@mui/material";
import MDAlert from "components/MDAlert";
import { DropzoneAreaBase } from "material-ui-dropzone";
import { DropzoneArea } from "react-mui-dropzone";

// for file upload from Data
import { singleFileUpload } from "Data/api";
// user and auth import
import { authenticate, isAuthenticated, signin } from "auth/index";
const { user } = isAuthenticated();

// import * as Hebcal from "hebcal";
import { HDate, months } from "@hebcal/core";

// console.log("Hozla Print Request Form");
// console.log(user);

export default function soldierHalalForm() {
  const navigate = useNavigate();

  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [fileLimit, setFileLimit] = useState(false);
  const [file, setFile] = useState([]);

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

  const [day, setDay] = useState([]);
  const [month, setMonth] = useState([]);
  const [year, setYear] = useState([]);

  const [data, setData] = useState({
    personalnumber: "",
    rank: "",
    name: "",
    lastname: "",
    idnum: "",
    date_born: "",
    country_born: "",
    pikod: "",
    unit: "",
    // ogda: "",
    // hativa: "",
    // gdod: "",
    number_case_perants: "",
    number_case_widower: "",
    familiar: "",
    pikod_kashak: "",
    // ogda_kashak: "",
    // hativa_kashak: "",
    // gdod_kashak: "",
    force: "",
    type_service: "",
    military_profession: "",
    type_minority: "",
    bereavement: "",
    date_death: "",

    day_death_heb: "",
    month_death_heb: "",
    year_death_heb: "",

    what_happend: "",
    Description_death: "",
    place_death: "",
    cemetery: "",
    cemeteryArea: "",
    plot: "",
    row: "",
    grave: "",
    family_status: "",
    note: "",
    error: false,
    successmsg: false,
    loading: false,
    NavigateToReferrer: false,
  });

  useEffect(() => {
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
  }, []);

  // useEffect(() => {
  //   axios
  //     .post(`http://localhost:5000/authrityManagmentAPI/Ogda/ogda/ogdotByPikodId`, { pikod: data.pikod })
  //     .then((response) => {
  //       setOgdas(response.data);
  //       // console.log(response.data);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, [data.pikod]);

  // useEffect(() => {
  //   axios
  //     .post(`http://localhost:5000/authrityManagmentAPI/Hativa/hativa/hativasbyogdaid`, { ogda: data.ogda })
  //     .then((response) => {
  //       setHativas(response.data);
  //       // console.log(response.data);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, [data.ogda]);

  // useEffect(() => {
  //   axios
  //     .post(`http://localhost:5000/authrityManagmentAPI/Gdod/gdod/gdodsByHativaId`, { hativa: data.hativa })
  //     .then((response) => {
  //       setGdods(response.data);
  //       // console.log(response.data);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, [data.hativa]);

  function handleChange(evt) {
    const { value } = evt.target;
    // if (evt.target.name === "date_death") {
    //   const inputDateStr = evt.target.value;
    //   const inputDate = new Date(inputDateStr);
    //   const hebcalDate = new HDate(inputDate);
    //   console.log(hebcalDate.renderGematriya());
    //   const hebrewDate = hebcalDate.renderGematriya();
    //   console.log(hebrewDate);

    //   setData({ ...data, [evt.target.name]: value, date_death_heb: hebrewDate });
    // } else {
    setData({ ...data, [evt.target.name]: value });
    // }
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

    if (data.personalnumber === "") {
      flag = false;
      ErrorReason.push("אנא הכנס מספר אישי");
    }
    if (data.idnum === "") {
      flag = false;
      ErrorReason.push("אנא הכנס מספר זהות");
    }

    if (data.rank === "") {
      flag = false;
      ErrorReason.push("אנא הכנס דרגה");
    }

    if (data.name === "") {
      flag = false;
      ErrorReason.push("אנא הכנס שם פרטי");
    }

    if (data.lastname === "") {
      flag = false;
      ErrorReason.push("אנא הכנס שם משפחה");
    }
    // if (data.pikod === "") {
    //   flag = false;
    //   ErrorReason.push("אנא בחר פיקוד");
    // }

    // if (data.pikod_kashak === "") {
    //   flag = false;
    //   ErrorReason.push("אנא בחר פיקוד על פי קשר קבע");
    // }

    // if (data.unit === "") {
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

  const SendFormData = (event) => {
    event.preventDefault();
    setData({
      ...data,
      loading: true,
      successmsg: false,
      error: false,
      NavigateToReferrer: false,
    });
    const requestData = {
      personalnumber: data.personalnumber,
      rank: data.rank,
      name: data.name,
      lastname: data.lastname,
      pikod: data.pikod,
      unit: data.unit,
      // ogda: data.ogda,
      // hativa: data.hativa,
      // gdod: data.gdod,
      idnum: data.idnum,
      date_born: data.date_born,
      country_born: data.country_born,
      family_status: data.family_status,
      number_case_perants: data.number_case_perants,
      number_case_widower: data.number_case_widower,
      familiar: data.familiar,
      pikod_kashak: data.pikod_kashak,
      // ogda_kashak: data.ogda_kashak,
      // hativa_kashak: data.hativa_kashak,
      // gdod_kashak: data.gdod_kashak,
      force: data.force,
      type_service: data.type_service,
      military_profession: data.military_profession,
      type_minority: data.type_minority,
      bereavement: data.bereavement,
      date_death: data.date_death,
      day_death_heb: data.day_death_heb,
      month_death_heb: data.month_death_heb,
      year_death_heb: data.year_death_heb,
      what_happend: data.what_happend,
      Description_death: data.Description_death,
      place_death: data.place_death,
      cemetery: data.cemetery,
      cemeteryArea: data.cemeteryArea,
      plot: data.plot,
      row: data.row,
      grave: data.grave,
      note: data.note,
    };

    console.log(requestData);
    axios
      .post(`http://localhost:5000/authrityManagmentAPI/halals/add`, requestData)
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
        console.log(error);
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
      window.location.href = window.location.href;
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
          הוספת חלל הסתיימה בהצלחה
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

  const soldierHalalForm = () => (
    <Container className="" dir="rtl">
      <Row className="justify-content-center">
        <Col lg="12" md="12">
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
                  טופס הוספת חלל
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
                        value={data.personalnumber}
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
                        value={data.idnum}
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
                        value={data.rank}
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
                        value={data.name}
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
                        value={data.lastname}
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
                        value={data.date_born?.split("T")[0]}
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
                        value={data.country_born}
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
                        value={data.family_status}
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
                        value={data.number_case_perants}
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
                        value={data.number_case_widower}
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
                        value={data.familiar}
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
                        value={data.unit}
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
                        value={data.pikod}
                        onChange={handleChange}
                        // disabled={data.ogda !== ""}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {pikods.map((pikod) => (
                          <option value={pikod._id}>{pikod.name}</option>
                        ))}{" "}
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
                        value={data.ogda}
                        onChange={handleChange}
                        disabled={data.hativa !== ""}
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
                        value={data.hativa}
                        onChange={handleChange}
                        disabled={data.gdod !== ""}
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
                        value={data.gdod}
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
                </FormGroup>
                <FormGroup>
                  <Row> */}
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
                        value={data.pikod_kashak}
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
                      <h6 style={{}}>אוגדה לפי קש"ק</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="ogda_kashak"
                        type="select"
                        value={data.ogda_kashak}
                        onChange={handleChange}
                        disabled={data.hativa_kashak !== ""}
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
                        value={data.hativa_kashak}
                        onChange={handleChange}
                        disabled={data.gdod_kashak !== ""}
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
                        value={data.gdod_kashak}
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
                        value={data.force}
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
                        value={data.type_service}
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
                        value={data.military_profession}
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
                        value={data.type_minority}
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
                        value={data.bereavement}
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
                        value={data.date_death?.split("T")[0]}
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
                        value={data.date_death_heb}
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
                        value={data.day_death_heb}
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
                        value={data.month_death_heb}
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
                        value={data.year_death_heb}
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
                        value={data.what_happend}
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
                        value={data.Description_death}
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
                        value={data.place_death}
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
                        value={data.cemetery}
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
                        value={data.cemeteryArea}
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
                        value={data.plot}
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
                        value={data.row}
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
                        value={data.grave}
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
                        value={data.note}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                </FormGroup>
                <div className="text-center">
                  <MDButton
                    color="mekatnar"
                    size="large"
                    onClick={onSubmit}
                    className="btn-new-blue"
                    type="submit"
                  >
                    שלח בקשה
                    <Icon fontSize="small">upload</Icon>&nbsp;
                  </MDButton>
                </div>
              </Form>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );

  return (
    <MDBox>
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

      {soldierHalalForm()}
      <Outlet />
    </MDBox>
  );
}
