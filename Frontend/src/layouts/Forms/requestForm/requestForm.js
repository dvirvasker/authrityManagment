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

// console.log("Hozla Print Request Form");
// console.log(user);

export default function RequestForm() {
  const params = useParams();
  const navigate = useNavigate();

  // const currentDate = new Date();
  // console.log(currentDate);
  // let dateString = "";
  // let minDateString = "";
  // if (currentDate.getMonth() + 1 >= 10) {
  //   if (currentDate.getDate() >= 10) {
  //     dateString = `${currentDate.getFullYear()}-${
  //       currentDate.getMonth() + 1
  //     }-${currentDate.getDate()}`;
  //   } else {
  //     dateString = `${currentDate.getFullYear()}-${
  //       currentDate.getMonth() + 1
  //     }-0${currentDate.getDate()}`;
  //   }
  // } else {
  //   if (currentDate.getDate() >= 10) {
  //     dateString = `${currentDate.getFullYear()}-0${
  //       currentDate.getMonth() + 1
  //     }-${currentDate.getDate()}`;
  //   } else {
  //     dateString = `${currentDate.getFullYear()}-0${
  //       currentDate.getMonth() + 1
  //     }-0${currentDate.getDate()}`;
  //   }
  // }
  // if (currentDate.getMonth() + 1 >= 10) {
  //   if (currentDate.getDate() + 1 >= 10) {
  //     minDateString = `${currentDate.getFullYear()}-${currentDate.getMonth() + 1}-${
  //       currentDate.getDate() + 1
  //     }`;
  //   } else {
  //     minDateString = `${currentDate.getFullYear()}-${currentDate.getMonth() + 1}-0${
  //       currentDate.getDate() + 1
  //     }`;
  //   }
  // } else {
  //   if (currentDate.getDate() + 1 >= 10) {
  //     minDateString = `${currentDate.getFullYear()}-0${currentDate.getMonth() + 1}-${
  //       currentDate.getDate() + 1
  //     }`;
  //   } else {
  //     minDateString = `${currentDate.getFullYear()}-0${currentDate.getMonth() + 1}-0${
  //       currentDate.getDate() + 1
  //     }`;
  //   }
  // }
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [fileLimit, setFileLimit] = useState(false);
  const [file, setFile] = useState([]);

  const [soldiersKevaList, setSoldiersKevaList] = useState([]);
  const [relationshipList, setRelationshipList] = useState([]);

  const [data, setData] = useState({
    fullName: `${user.firstName} ${user.lastName}`,

    personalnumber: user.personalnumber,

    medicalProfile: "",

    gdodId: "",
    professionId: "",
    stageId: "",

    tasks: [],
    requiredTasks: [],
    recommandation: "",
    recommandationFileId: null,
    signatureName: "",
    signatureRank: "",
    signaturePersonalnumber: "",

    files: [],

    standInCritia: false,

    appointmentDate: null,

    donePracticalTest: "",
    doneTheoreticTest: "",

    status: "",

    note: "",

    error: false,
    successmsg: false,
    loading: false,
    NavigateToReferrer: false,
  });

  // useEffect(() => {
  //   axios
  //     .get(`http://localhost:5000/authrityManagmentAPI/SoldiersKeva/`)
  //     .then((response) => {
  //       const temp = response.data.map((item) => ({
  //         label: `${item.firstName} ${item.lastName} - ${item.personalnumber}`,
  //         id: item._id,
  //       }));
  //       setSoldiersKevaList(temp);
  //       // console.log(response.data);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });

  // }, []);

  function handleChange(evt) {
    const { value } = evt.target;

    setData({ ...data, [evt.target.name]: value });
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

    // if (data.idNumber === "") {
    //   flag = false;
    //   ErrorReason.push("אנא הכנס מספר תעודת זהות");
    // }

    // if (data.firstName === "") {
    //   flag = false;
    //   ErrorReason.push("אנא הכנס שם פרטי");
    // }

    // if (data.lastName === "") {
    //   flag = false;
    //   ErrorReason.push("אנא הכנס שם משפחה");
    // }

    // if (data.phoneNumber === "") {
    //   flag = false;
    //   ErrorReason.push("אנא הכנס מספר טלפון");
    // }

    if (data.relationship === "") {
      flag = false;
      ErrorReason.push("אנא הכנס פרטי שאר");
    }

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
    // console.log(`params.id: ${params.id}`);
    const requestData = {
      fullName: data.fullName,
      personalnumber: data.personalnumber,
      medicalProfile: data.medicalProfile,

      gdodId: data.gdodId,
      professionId: data.professionId,
      stageId: data.stageId,

      tasks: data.tasks,
      requiredTasks: data.requiredTasks,
      recommandation: data.recommandation,
      recommandationFileId: data.recommandationFileId,
      signatureName: data.signatureName,
      signatureRank: data.signatureRank,
      signaturePersonalnumber: data.signaturePersonalnumber,

      files: data.files,

      standInCritia: data.standInCritia,

      appointmentDate: data.appointmentDate,

      donePracticalTest: data.donePracticalTest,
      doneTheoreticTest: data.doneTheoreticTest,

      status: data.status,

      note: data.note,
    };

    console.log(requestData);
    axios
      .post(`http://localhost:5000/authrityManagmentAPI/Request/add`, requestData)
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
      // navigate("/casualtiesTable");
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
          הוספת בקשה הסתיימה בהצלחה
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

  const requestForm = () => (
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
                  טופס בקשה חדשה
                </MDTypography>
              </MDBox>
              <Form
                style={{ textAlign: "right", paddingBottom: "1rem", paddingTop: "1rem" }}
                role="form"
              >
                <FormGroup>
                  <Row>
                    {/* <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}></h6>
                      <Input
                        placeholder=""
                        type="string"
                        name=""
                        value={data.}
                        onChange={handleChange}
                      />
                    </Col> */}
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>קירבה</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="relationship"
                        type="select"
                        value={data.relationship}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {relationshipList.map((rl) => (
                          <option value={rl._id}>{rl.name}</option>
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
                      <h6 style={{}}>שם פרטי</h6>
                      <Input
                        placeholder="שם פרטי"
                        type="string"
                        name="firstName"
                        value={data.firstName}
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
                      <h6 style={{}}>שם משפחה</h6>
                      <Input
                        placeholder="שם משפחה"
                        type="string"
                        name="lastName"
                        value={data.lastName}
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
                      <h6 style={{}}>כתובת</h6>
                      <Input
                        placeholder="כתובת"
                        type="string"
                        name="address"
                        value={data.address}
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
                      <h6 style={{}}>עיר</h6>
                      <Input
                        placeholder="עיר"
                        type="string"
                        name="city"
                        value={data.city}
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
                      <h6 style={{}}> מספר טלפון</h6>
                      <Input
                        placeholder="מספר טלפון"
                        type="string"
                        name="phoneNumber"
                        value={data.phoneNumber}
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
                      <h6 style={{}}>מספר טלפון נוסף</h6>
                      <Input
                        placeholder="מספר טלפון נוסף"
                        type="string"
                        name="phoneNumber2"
                        value={data.phoneNumber2}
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
                      <h6 style={{}}>מקבל מכתב</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="letterReciver"
                        type="select"
                        value={data.letterReciver}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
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
                        // placeholder={textPlaceHolderInputs[5]}
                        name="giftReciver"
                        type="select"
                        value={data.giftReciver}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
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
                        // placeholder={textPlaceHolderInputs[5]}
                        name="visitWanted"
                        type="select"
                        value={data.visitWanted}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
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
                        // placeholder={textPlaceHolderInputs[5]}
                        name="dead"
                        type="select"
                        value={data.dead}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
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
                      <h6 style={{}}>קשר קבע</h6>
                      <Autocomplete
                        disablePortal
                        id="soldiersKeva"
                        name="soldiersKeva"
                        options={soldiersKevaList}
                        value={data.soldiersKeva}
                        selectOnFocus
                        onChange={(event, newValue) => {
                          console.log(newValue);
                          setData({ ...data, soldiersKeva: newValue });
                        }} // sx={{ width: 300 }}
                        renderInput={(params) => <TextField {...params} label="בחר" />}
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
                    הוסף קרוב חלל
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

      {requestForm()}
      <Outlet />
    </MDBox>
  );
}
