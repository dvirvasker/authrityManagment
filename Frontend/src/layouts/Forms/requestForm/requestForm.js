/* eslint-disable no-unused-expressions */
/* eslint-disable eqeqeq */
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
  FormFeedback,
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
  Typography,
  createFilterOptions,
} from "@mui/material";
import MDAlert from "components/MDAlert";
// import Rank from "const/Rank";
import { DropzoneAreaBase } from "material-ui-dropzone";
import { DropzoneArea } from "react-mui-dropzone";

// for file upload from Data
import { singleFileUpload } from "Data/api";

// user and auth import
import { authenticate, isAuthenticated, signin } from "auth/index";
const { user } = isAuthenticated();

const rankOption = [
  { id: "טוראי", value: "טוראי" },
  { id: `רב"ט`, value: `רב"ט` },
  { id: `סמל`, value: `סמל` },
  { id: `סמ"ר`, value: `סמ"ר` },
  { id: `רס"ל`, value: `רס"ל` },
  { id: `רס"ר`, value: `רס"ר` },
  { id: `רס"ם`, value: `רס"ם` },
  { id: `רס"ב`, value: `רס"ב` },
  { id: `רנ"ג`, value: `רנ"ג` },
  { id: `קר"ף`, value: `קר"ף` },
  { id: `סג"מ`, value: `סג"מ` },
  { id: `סגן`, value: `סגן` },
  { id: `סרן`, value: `סרן` },
  { id: `רס"ן`, value: `רס"ן` },
  { id: `סא"ל`, value: `סא"ל` },
  { id: `אל"מ`, value: `אל"מ` },
  { id: `תא"ל`, value: `תא"ל` },
  { id: `אלוף`, value: `אלוף` },
  { id: `קמ"א`, value: `קמ"א` },
  { id: `קא"ב`, value: `קא"ב` },
  { id: `קא"מ`, value: `קא"מ` },
];

const stageOption = [
  { id: "07", value: "07" },
  { id: "09", value: "09" },
  { id: "10", value: "10" },
  { id: "11", value: "11" },
  { id: "12", value: "12" },
];

const serviceOption = [
  { id: "sadir", value: "חובה" },
  { id: "keva", value: "קבע" },
  { id: "miloohim", value: "מילואים" },
];

// console.log("Hozla Print Request Form");
// console.log(user);
const filter = createFilterOptions();

export default function RequestForm() {
  const params = useParams();
  const navigate = useNavigate();
  const validFirstCharacters = ["s", "m", "c", "o"];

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

  const [recommandationFile, setRecommandationFile] = useState([]);
  const [files, setFiles] = useState([]);

  const [professionIdList, setProfessionIdList] = useState([]);
  const [existingProfessionIdList, setExistingProfessionIdList] = useState([]);
  const [relationshipList, setRelationshipList] = useState([]);
  const [gdodList, setGdodList] = useState([]);
  const [temptasks, settemptasks] = useState({});
  const [value, setValue] = useState("");

  const [msdArray, setMSDArray] = useState([]);

  const [currentMSD, setCurrentMSD] = useState("");

  const [bankData, setBankData] = useState({});
  const [pikods, setPikods] = useState([]);
  const [ogdas, setOgdas] = useState([]);
  const [hativas, setHativas] = useState([]);
  const [gdods, setGdods] = useState([]);

  const [chosenPikod, setChosenPikod] = useState("בחר");
  const [chosenOgda, setChosenOgda] = useState("בחר");
  const [chosenHativa, setChosenHativa] = useState("בחר");
  const [chosenGdod, setChosenGdod] = useState("בחר");

  const [data, setData] = useState({
    requestID: "",
    fullNameCreator: `${user.firstName} ${user.lastName}`,
    firstName: "",
    lastName: "",
    personalnumberCreator: user.personalnumber,
    rank: "",

    personalnumber: "",
    personalPhoneNumber: "",
    medicalProfile: 97,
    existingProfessionId: "",
    existingStageId: "",
    existingServiceType: "",

    gdodId: "",
    professionId: "",
    stageId: "",

    tasks: [],
    requiredTasks: [],
    recommandation: "",
    recommandationFileId: null,
    signatureName: "",
    signatureRole: "",
    signatureRank: "",
    signaturePersonalnumber: "",
    declaration: false,

    files: [],

    standInCritia: "",

    appointmentDate: null,

    donePracticalTest: "",
    doneTheoreticTest: "",

    status: "25",
    isQualified: "",
    note: "",

    error: false,
    successmsg: false,
    loading: false,
    NavigateToReferrer: false,
  });

  useEffect(() => {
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
    // bhd-66
    axios
      .get(`http://localhost:5000/authrityManagmentAPI/existingProfession/fullData`)
      .then((response) => {
        const temp = response.data.map((item) => ({
          label: `${item.name} - ${item.number}`,
          id: item._id,
        }));
        setExistingProfessionIdList(temp);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/Gdod/gdod`)
    //   .then((response) => {
    //     setGdodList(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });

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

  // useEffect(() => {
  //   axios
  //     .get(`http://localhost:5000/TowingLogApi/CarDatas`)
  //     .then((response) => {
  //       if (Object.keys(bankData).length === 0) return;
  //       const toSet = response.data.map((carDataInfo) => {
  //         const gdod = bankData.Unit_bank.gdods[carDataInfo.gdodId];
  //         if (!gdod) return carDataInfo;
  //         const hativa = bankData.Unit_bank.hativas[gdod.hativaId];
  //         const ogda = bankData.Unit_bank.ogdas[hativa.ogdaId];
  //         const pikod = bankData.Unit_bank.pikods[ogda.pikodId];
  //         return {
  //           ...carDataInfo,
  //           gdodName: gdod.name,
  //           gdodId: gdod.name,
  //           hativaId: gdod.hativaId,
  //           hativaName: hativa.name,
  //           ogdaId: hativa.ogdaId,
  //           ogdaName: ogda.name,
  //           pikodId: ogda.pikodId,
  //           pikodName: pikod.name,
  //         };
  //         // console.log(carDataInfo);
  //       });
  //       if (toSet && toSet.length > 0) setCarData(toSet);
  //     })
  //     .catch((error) => {});
  // }, [bankData]);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/authrityManagmentAPI/Request/getAllRequestID`)
      .then(async (response) => {
        // console.log(response.data);
        [...msdArray, ...response.data];
        // console.log(msdArray);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const makemsd = (length) => {
    // console.log(msdArray);
    let result = "";
    // const characters =
    //   "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyz0123456789";
    const characters_str = "ABCDEFGHIJKLMNOPQRSTUVWXYabcdefghijklmnopqrstuvwxyz";
    const characters_num =
      "012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789";
    const charactersLength_str = characters_str.length;
    const charactersLength_num = characters_num.length;
    let counter = 0;
    while (counter < length) {
      // result += characters.charAt(Math.floor(Math.random() * charactersLength));
      // if (counter === 0) {
      //   result += characters_str.charAt(Math.floor(Math.random() * charactersLength_str));
      // } else {
      result += characters_num.charAt(Math.floor(Math.random() * charactersLength_num));
      // }
      counter += 1;
    }
    return result;
  };
  const handleUploadFiles = (uploadFiles) => {
    const uploaded = [...recommandationFile];
    let flag = true;
    const ErrorReason = [];
    let limitExceeded = false;
    uploadFiles.forEach((filePush, index) => {
      if (uploaded.findIndex((f) => f.name === filePush.name) === -1) {
        if (
          filePush.type === "application/pdf" ||
          filePush.type === "image/jpeg" ||
          filePush.type === "image/png" ||
          // filePush.type === "application/vnd.ms-excel" ||
          // filePush.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
          filePush.type === "application/vnd.ms-powerpoint" ||
          filePush.type ===
            "application/vnd.openxmlformats-officedocument.presentationml.presentation" ||
          filePush.type === "application/msword" ||
          filePush.type ===
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ) {
          uploaded.push(filePush);
          const newfield = {
            nameFile: `${filePush.name}`,
          };
          // console.log(uploaded);

          // setPropPrint([
          //   {
          //     ...propPrint[index],
          //     nameFile: `${filePush.name}`,
          //     propCopyType: "b&w2",
          //     propPageType: "A4",
          //   },
          // ]);
        } else {
          flag = false;
          ErrorReason.push(`לא תקין ${filePush.name} קובץ`);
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
        // console.log("file name: " + data.propPrint.nameFile);
        // setPropPrint({ ...propPrint, nameFile: filePush.name });
        // setTextArea({ ...textArea, nameFiletxt: filePush.name });

        // if (uploaded.length === MAX_COUNT) setFileLimit(true);
        if (uploaded.length < 0) {
          // alert(`You can only add a maximum of ${MAX_COUNT} files`);
          // setFileLimit(false);
          limitExceeded = false;
          return false;
        }
      }
      console;
      return setRecommandationFile(uploaded);
    });
    if (!limitExceeded) setRecommandationFile(uploaded);
  };
  const handleUploadFilesMulti = (uploadFiles) => {
    const uploaded = [...files];
    let flag = true;
    const ErrorReason = [];
    let limitExceeded = false;
    uploadFiles.forEach((filePush, index) => {
      if (uploaded.findIndex((f) => f.name === filePush.name) === -1) {
        // console.log(filePush);
        if (
          filePush.type === "application/pdf" ||
          filePush.type === "image/jpeg" ||
          filePush.type === "image/png" ||
          // filePush.type === "application/vnd.ms-excel" ||
          // filePush.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
          filePush.type === "application/vnd.ms-powerpoint" ||
          filePush.type ===
            "application/vnd.openxmlformats-officedocument.presentationml.presentation" ||
          filePush.type === "application/msword" ||
          filePush.type ===
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ) {
          uploaded.push(filePush);
          const newfield = {
            nameFile: `${filePush.name}`,
          };
          // console.log(uploaded);

          // setPropPrint([
          //   {
          //     ...propPrint[index],
          //     nameFile: `${filePush.name}`,
          //     propCopyType: "b&w2",
          //     propPageType: "A4",
          //   },
          // ]);
        } else {
          flag = false;
          ErrorReason.push(`לא תקין ${filePush.name} קובץ`);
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
        // console.log("file name: " + data.propPrint.nameFile);
        // setPropPrint({ ...propPrint, nameFile: filePush.name });
        // setTextArea({ ...textArea, nameFiletxt: filePush.name });

        // if (uploaded.length === MAX_COUNT) setFileLimit(true);
        if (uploaded.length < 0) {
          // alert(`You can only add a maximum of ${MAX_COUNT} files`);
          // setFileLimit(false);
          limitExceeded = false;
          return false;
        }
      }
      return setFiles(uploaded);
    });
    if (!limitExceeded) setFiles(uploaded);
  };

  const handleFileEvent = (e) => {
    e.preventDefault();
    const chosenFiles = Array.prototype.slice.call(e.target.files);
    // console.log(chosenFiles);
    // console.log(e.target.name == "recommandationFile");
    if (e.target.name == "recommandationFile") {
      handleUploadFiles(chosenFiles);
    } else {
      handleUploadFilesMulti(chosenFiles);
    }
  };
  const handleOnDragEnd = (res) => {
    if (!res.destination) return;
    // const filesCopy = [...files];
    const filesCopy = Array.from(files);

    const [reorderedItem] = filesCopy.splice(res.source.index, 1);

    filesCopy.splice(res.destination.index, 0, reorderedItem);

    setFiles(filesCopy);
  };
  function handleChange(evt) {
    const { value } = evt.target;

    if (evt.target.name === "stageId" || evt.target.name === "professionId") {
      setData({ ...data, [evt.target.name]: value, tasks: [] });
      settemptasks({});
    } else {
      setData({ ...data, [evt.target.name]: value });
    }
  }

  const handleCheckboxChange = (itemId) => {
    // console.log(itemId);
    // console.log(data.tasks.indexOf(itemId));
    // console.log(data.tasks.indexOf(itemId));
    // console.log(data.tasks.indexOf(itemId) != -1);
    const updatedCheckedItems = { ...temptasks, [itemId]: !temptasks[itemId] };
    settemptasks(updatedCheckedItems);
    if (data.tasks.indexOf(itemId) != -1) {
      data.tasks.splice(data.tasks.indexOf(itemId), 1);
    } else {
      data.tasks.push(itemId);
    }
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (CheckFormData(event)) {
      SendFormData(event);
    }
  };
  const CheckFormData = () => {
    let flag = true;
    const ErrorReason = [];

    if (data.firstName == "") {
      flag = false;
      ErrorReason.push("אנא הכנס שם פרטי");
    }
    if (data.lastName == "") {
      flag = false;
      ErrorReason.push("אנא הכנס שם משפחה");
    }
    if (data.rank == "") {
      flag = false;
      ErrorReason.push("אנא הכנס דרגה");
    }
    if (data.personalPhoneNumber == "" || !/^\d{10}$/.test(data.personalPhoneNumber)) {
      flag = false;
      ErrorReason.push("אנא הכנס מספר טלפון תקין");
    }
    const c = data.personalnumberCreator.charAt(0);
    const theNumbers = data.personalnumber.substring(1);
    const theNumbers2 = data.signaturePersonalnumber.substring(1);
    if (recommandationFile.length == 0 && !/^\d+$/.test(theNumbers2)) {
      flag = false;
      ErrorReason.push("שבע ספרות המ.א של הממליץ לאחר האות צריכים להיות מספרים");
    }
    if (
      data.personalnumberCreator == "" ||
      data.personalnumberCreator.length < 8 ||
      !(
        c.toLowerCase() === "s" ||
        c.toLowerCase() === "c" ||
        c.toLowerCase() === "o" ||
        c.toLowerCase() === "m"
      )
    ) {
      flag = false;
      ErrorReason.push("s1234567 - אנא הזן מספר אישי תקין כדוגמה");
    }
    if (!/^\d+$/.test(theNumbers)) {
      flag = false;
      ErrorReason.push("שבע הספרות המ.א לאחר האות צריכים להיות מספרים");
    }

    if (data.fullNameCreator == "") {
      flag = false;
      ErrorReason.push("אנא הכנס שם מלא מתמודד לקידום מקצועי");
    }

    if (data.personalnumber == "" || data.personalnumber.length != 7) {
      flag = false;
      ErrorReason.push("אנא הכנס מספר אישי תקין עבור מתמודד לקידום מקצועי כדוגמה - 1234567");
    }

    if (data.medicalProfile == "" || data.medicalProfile == 0) {
      flag = false;
      ErrorReason.push("אנא הכנס פרופיל רפואי תקין");
    }

    // if (data.gdodId == "") {
    if (chosenGdod == "" || chosenGdod == "בחר") {
      flag = false;
      ErrorReason.push("אנא בחר גדוד");
    }

    if (data.professionId == "") {
      flag = false;
      ErrorReason.push("אנא בחר מקצוע מבוקש לקידום");
    }

    if (
      data.professionId != "" &&
      data.professionId.stagesData.length !== 0 &&
      data.stageId == ""
    ) {
      flag = false;
      ErrorReason.push("אנא בחר שלב מקצועי מבוקש לקידום ");
    }
    if (data.existingServiceType == "") {
      flag = false;
      ErrorReason.push("אנא מלא סוג שירות ");
    }
    if (
      data.professionId != "" &&
      data.professionId.stagesData.length != 0 &&
      data.stageId != "" &&
      data.professionId?.stagesData.filter((obj) => obj._id == data.stageId)[0]?.tasks != 0 &&
      data.tasks.length == 0
    ) {
      flag = false;
      ErrorReason.push("אנא בחר מטלה אחת לפחות");
    }
    // console.log(recommandationFile.length);
    if (
      !(
        data.signatureName != "" &&
        data.signatureRole != "" &&
        data.signaturePersonalnumber != "" &&
        data.signatureRank != "" &&
        data.recommandation != ""
      ) &&
      recommandationFile.length == 0
    ) {
      flag = false;
      ErrorReason.push("אנא השלם את פרטי החוות דעת - ע”י מילוי השדות ו/או העלאת הקובץ");
    }

    if (
      recommandationFile.length == 0 &&
      (data.signatureName == "" ||
        data.signatureRole == "" ||
        data.signaturePersonalnumber == "" ||
        data.signatureRank == "" ||
        data.recommandation == "")
    ) {
      flag = false;
      ErrorReason.push("יש להשלים את פרטי החוות דעת");
    }
    if (data.declaration === false) {
      flag = false;
      ErrorReason.push("אנא סמן את הצהרת מתמודד לקידום המקצועי ");
    }
    if (!value) {
      flag = false;
      ErrorReason.push("אנא מלא מקצוע קיים");
    }
    const c5 = data.signaturePersonalnumber.charAt(0);

    if (
      recommandationFile.length == 0 &&
      (data.signaturePersonalnumber == "" ||
        data.signaturePersonalnumber.length < 8 ||
        !(
          c5.toLowerCase() === "s" ||
          c5.toLowerCase() === "c" ||
          c5.toLowerCase() === "o" ||
          c5.toLowerCase() === "m"
        ))
    ) {
      flag = false;
      ErrorReason.push(
        "אנא הכנסת את המספר האישי באופן תקין בשדות פרטי החווד והמלצות כדוגמה - s1234567"
      );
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

  const dataFiles = files.map(
    (el, i) => (
      <div style={{ margin: "10px", boxShadow: "8px 8px 8px lightblue" }}>
        <FormGroup>
          <MDAlert color="mekatnar">
            <MDButton
              dir="ltr"
              iconOnly
              variant="text"
              // onClick={deleteFile1(el.id)}
              onClick={() => {
                if (i > -1) {
                  setFiles((currentFile) => files.filter((oneFile, oneIndex) => oneIndex !== i));
                }
              }}
            >
              <Icon fontSize="small">delete</Icon>&nbsp;
            </MDButton>
            <MDBox>
              <MDTypography variant="h6" color="white">
                {el.name}
              </MDTypography>
              <MDTypography variant="body2" color="white">
                {el.size} MB
              </MDTypography>
            </MDBox>
          </MDAlert>
        </FormGroup>
      </div>
    )
    // }
  );

  const dataRecommandationFile = recommandationFile.map((el, i) => (
    <div style={{ margin: "10px", boxShadow: "8px 8px 8px lightblue" }}>
      <FormGroup>
        <MDAlert color="mekatnar">
          <MDButton
            dir="ltr"
            iconOnly
            variant="text"
            // onClick={deleteFile1(el.id)}
            onClick={() => {
              if (i > -1) {
                setRecommandationFile((currentFile) =>
                  recommandationFile.filter((oneFile, oneIndex) => oneIndex !== i)
                );
              }
            }}
          >
            <Icon fontSize="small">delete</Icon>&nbsp;
          </MDButton>
          <MDBox>
            <MDTypography variant="h6" color="white">
              {el.name}
            </MDTypography>
            <MDTypography variant="body2" color="white">
              {el.size} MB
            </MDTypography>
          </MDBox>
        </MDAlert>
      </FormGroup>
    </div>
  ));

  const SendFormData = (event) => {
    event.preventDefault();
    let msd = makemsd(9);
    while (msdArray.includes(msd)) {
      msd = makemsd(9);
    }
    console.log(msd);
    setData({
      ...data,
      requestID: msd,
      loading: true,
      successmsg: false,
      error: false,
      NavigateToReferrer: false,
    });
    const formRecommandationFilesData = new FormData();
    Object.keys(recommandationFile).forEach((key) => {
      formRecommandationFilesData.append("files", recommandationFile[key]);
    });
    const formFilesData = new FormData();
    Object.keys(files).forEach((key) => {
      formFilesData.append("files", files[key]);
    });
    // console.log(`params.id: ${params.id}`);
    if (recommandationFile.length !== 0 && files.length !== 0) {
      axios
        .post(
          "http://localhost:5000/authrityManagmentAPI/multipleFiles",
          formRecommandationFilesData,
          {}
        )
        .then((resRecommandationFiles) => {
          axios
            .post("http://localhost:5000/authrityManagmentAPI/multipleFiles", formFilesData, {})
            .then((resFiles) => {
              const requestData = {
                firstName: data.firstName,
                lastName: data.lastName,
                rank: data.rank,
                existingProfessionId: value.label,
                existingStageId: data.existingStageId,
                existingServiceType: data.existingServiceType,
                declaration: data.declaration,
                fullNameCreator: data.fullNameCreator,
                personalnumberCreator: data.personalnumberCreator,
                requestID: msd,
                personalnumber: data.personalnumber,
                medicalProfile: data.medicalProfile,
                personalPhoneNumber: data.personalPhoneNumber,

                gdodId: chosenGdod,
                professionId: data.professionId.id,
                stageId: data.stageId,

                tasks: data.tasks,
                requiredTasks: data.requiredTasks,
                recommandation: data.recommandation,
                recommandationFileId: resRecommandationFiles.data,
                signatureName: data.signatureName,
                signatureRole: data.signatureRole,
                signatureRank: data.signatureRank,
                signaturePersonalnumber: data.signaturePersonalnumber,

                files: resFiles.data,

                standInCritia: data.standInCritia,

                appointmentDate: data.appointmentDate,

                donePracticalTest: data.donePracticalTest,
                doneTheoreticTest: data.doneTheoreticTest,

                status: data.status,
                isQualified: data.isQualified,

                note: data.note,
              };

              setCurrentMSD(msd);
              // console.log(requestData);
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
                  // console.log(response.data);
                  if (response.data.status == 25) {
                    axios
                      .post(
                        `http://localhost:5000/authrityManagmentAPI/sendemail/user1user2NewRequestMail`,
                        {
                          requestID: response.data.requestID,
                          reportIDdb: response.data._id,
                          professionId: response.data.professionId,
                        }
                      )
                      .catch((error) => {
                        console.log(error);
                      });
                  }
                });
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
    } else if (recommandationFile.length !== 0 && files.length === 0) {
      axios
        .post(
          "http://localhost:5000/authrityManagmentAPI/multipleFiles",
          formRecommandationFilesData,
          {}
        )
        .then((resRecommandationFiles) => {
          const requestData = {
            firstName: data.firstName,
            lastName: data.lastName,
            rank: data.rank,
            existingProfessionId: value.label,
            existingStageId: data.existingStageId,
            existingServiceType: data.existingServiceType,
            declaration: data.declaration,
            fullNameCreator: data.fullNameCreator,
            personalnumberCreator: data.personalnumberCreator,
            personalPhoneNumber: data.personalPhoneNumber,
            requestID: msd,
            personalnumber: data.personalnumber,
            medicalProfile: data.medicalProfile,

            gdodId: chosenGdod,
            professionId: data.professionId.id,
            stageId: data.stageId,

            tasks: data.tasks,
            requiredTasks: data.requiredTasks,
            recommandation: data.recommandation,
            recommandationFileId: resRecommandationFiles.data,
            signatureName: data.signatureName,
            signatureRole: data.signatureRole,
            signatureRank: data.signatureRank,
            signaturePersonalnumber: data.signaturePersonalnumber,

            files: data.files,

            standInCritia: data.standInCritia,

            appointmentDate: data.appointmentDate,

            donePracticalTest: data.donePracticalTest,
            doneTheoreticTest: data.doneTheoreticTest,

            status: data.status,
            isQualified: data.isQualified,

            note: data.note,
          };

          setCurrentMSD(msd);
          // console.log(requestData);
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
              // console.log(response.data);
              if (response.data.status == 25) {
                axios
                  .post(
                    `http://localhost:5000/authrityManagmentAPI/sendemail/user1user2NewRequestMail`,
                    {
                      requestID: response.data.requestID,
                      reportIDdb: response.data._id,
                      professionId: response.data.professionId,
                    }
                  )
                  .catch((error) => {
                    console.log(error);
                  });
              }
            });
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
    } else if (files.length !== 0 && recommandationFile.length === 0) {
      axios
        .post("http://localhost:5000/authrityManagmentAPI/multipleFiles", formFilesData, {})
        .then((resFiles) => {
          const requestData = {
            firstName: data.firstName,
            lastName: data.lastName,
            rank: data.rank,
            existingProfessionId: value.label,
            existingStageId: data.existingStageId,
            existingServiceType: data.existingServiceType,
            declaration: data.declaration,
            fullNameCreator: data.fullNameCreator,
            personalnumberCreator: data.personalnumberCreator,
            requestID: msd,
            personalnumber: data.personalnumber,
            medicalProfile: data.medicalProfile,
            personalPhoneNumber: data.personalPhoneNumber,

            gdodId: chosenGdod,
            professionId: data.professionId.id,
            stageId: data.stageId,

            tasks: data.tasks,
            requiredTasks: data.requiredTasks,
            recommandation: data.recommandation,
            recommandationFileId: "",
            signatureName: data.signatureName,
            signatureRole: data.signatureRole,
            signatureRank: data.signatureRank,
            signaturePersonalnumber: data.signaturePersonalnumber,

            files: resFiles.data,

            standInCritia: data.standInCritia,

            appointmentDate: data.appointmentDate,

            donePracticalTest: data.donePracticalTest,
            doneTheoreticTest: data.doneTheoreticTest,

            status: data.status,
            isQualified: data.isQualified,

            note: data.note,
          };

          setCurrentMSD(msd);
          // console.log(requestData);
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
              // console.log(response.data);
              if (response.data.status == 25) {
                axios
                  .post(
                    `http://localhost:5000/authrityManagmentAPI/sendemail/user1user2NewRequestMail`,
                    {
                      requestID: response.data.requestID,
                      reportIDdb: response.data._id,
                      professionId: response.data.professionId,
                    }
                  )
                  .catch((error) => {
                    console.log(error);
                  });
              }
            });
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
    } else {
      const requestData = {
        firstName: data.firstName,
        lastName: data.lastName,
        rank: data.rank,
        existingProfessionId: value.label,
        existingStageId: data.existingStageId,
        existingServiceType: data.existingServiceType,
        declaration: data.declaration,
        fullNameCreator: data.fullNameCreator,
        personalnumberCreator: data.personalnumberCreator,
        requestID: msd,
        personalnumber: data.personalnumber,
        medicalProfile: data.medicalProfile,
        personalPhoneNumber: data.personalPhoneNumber,

        gdodId: chosenGdod,
        professionId: data.professionId.id,
        stageId: data.stageId,

        tasks: data.tasks,
        requiredTasks: data.requiredTasks,
        recommandation: data.recommandation,
        recommandationFileId: "",
        signatureName: data.signatureName,
        signatureRole: data.signatureRole,
        signatureRank: data.signatureRank,
        signaturePersonalnumber: data.signaturePersonalnumber,

        files: [],

        standInCritia: data.standInCritia,

        appointmentDate: data.appointmentDate,

        donePracticalTest: data.donePracticalTest,
        doneTheoreticTest: data.doneTheoreticTest,

        status: data.status,
        isQualified: data.isQualified,

        note: data.note,
      };
      setCurrentMSD(msd);

      // console.log(requestData);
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
          // console.log(response.data);
          if (response.data.status == 25) {
            axios
              .post(
                `http://localhost:5000/authrityManagmentAPI/sendemail/user1user2NewRequestMail`,
                {
                  requestID: response.data.requestID,
                  reportIDdb: response.data._id,
                  professionId: response.data.professionId,
                }
              )
              .catch((error) => {
                console.log(error);
              });
          }
        });
    }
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
      // navigate("/");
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

        <DialogContent>
          <MDTypography variant="h4" fontWeight="medium" color="white" mt={1}>
            מספר אסמכתא: {currentMSD}
          </MDTypography>
        </DialogContent>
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

  const filteredOgdas = ogdas.filter((ogda) => ogda.pikodId === chosenPikod);
  const filteredHativas = hativas.filter((hativa) => hativa.ogdaId === chosenOgda);
  const filteredGdods = gdods.filter((gdod) => gdod.hativaId === chosenHativa);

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
                  <h6 style={{ fontWeight: "bold" }}>פרטי מגיש הבקשה</h6>
                  <Row
                    style={{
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
                      <h6 style={{}}>שם</h6>
                      <Input
                        placeholder="שם"
                        type="string"
                        name="fullNameCreator"
                        value={data.fullNameCreator}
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
                      <h6 style={{}}>מספר אישי</h6>
                      <Input
                        placeholder="מספר אישי"
                        type="string"
                        name="personalnumberCreator"
                        value={data.personalnumberCreator}
                        onChange={handleChange}
                        maxlength="8"
                        valid={validFirstCharacters.includes(
                          data.personalnumberCreator.charAt(0).toLowerCase()
                        )}
                        invalid={
                          data.personalnumberCreator.length > 0 &&
                          !validFirstCharacters.includes(
                            data.personalnumberCreator.charAt(0).toLowerCase()
                          )
                        }
                      />
                      {data.personalnumberCreator.length > 0 &&
                        !validFirstCharacters.includes(
                          data.personalnumberCreator.charAt(0).toLowerCase()
                        ) && (
                          <FormFeedback>התו הראשון חייב להיות 's', 'm', 'c' או 'o'</FormFeedback>
                        )}
                    </Col>
                  </Row>
                  <h6 style={{ fontWeight: "bold" }}> פרטי מתמודד לקידום מקצועי</h6>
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
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>דרגה</h6>
                      <Input
                        placeholder="דרגה"
                        type="select"
                        name="rank"
                        value={data.rank}
                        onChange={handleChange}
                      >
                        <option value="בחר">בחר</option>
                        {rankOption.map((rank) => (
                          <>
                            <option value={rank.id}>{rank.value}</option>
                          </>
                        ))}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>מ.א.</h6>
                      <Input
                        placeholder="מ.א. מתמודד לקידום מקצועי"
                        type="string"
                        name="personalnumber"
                        value={data.personalnumber}
                        onChange={handleChange}
                        maxlength="8"
                      />
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>מס' טלפון</h6>
                      <Input
                        placeholder="מס' טלפון"
                        type="string"
                        name="personalPhoneNumber"
                        value={data.personalPhoneNumber}
                        onChange={handleChange}
                        maxlength="10"
                      />
                    </Col>
                  </Row>
                </FormGroup>
                <FormGroup>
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
                      <h6 style={{}}>מקצוע קיים</h6>
                      {/* <Input
                        laceholder="מקצוע קיים"
                        type="string"
                        name="existingProfessionId"
                        value={data.existingProfessionId}
                        onChange={handleChange}
                      /> */}
                      {/* bhd-66  */}
                      {/* <Autocomplete
                        disablePortal
                        id="existingProfessionId"
                        name="existingProfessionId"
                        options={existingProfessionIdList}
                        value={data.existingProfessionId}
                        selectOnFocus
                        onChange={(event, newValue) => {
                          console.log(newValue);
                          setData({
                            ...data,
                            existingProfessionId: newValue != null ? newValue : "",
                          });
                        }} // sx={{ width: 300 }}
                        renderInput={(params) => <TextField {...params} label="בחר" />}
                      /> */}
                      <Autocomplete
                        value={value}
                        onChange={(event, newValue) => {
                          if (typeof newValue === "string") {
                            setValue({
                              label: newValue,
                            });
                          } else if (newValue && newValue.inputValue) {
                            // Create a new value from the user input
                            setValue({
                              label: newValue.inputValue,
                            });
                          } else {
                            setValue(newValue);
                          }
                        }}
                        filterOptions={(options, params) => {
                          const filtered = filter(options, params);

                          const { inputValue } = params;
                          // Suggest the creation of a new value
                          const isExisting = options.some((option) => inputValue === option.label);
                          if (inputValue !== "" && !isExisting) {
                            filtered.push({
                              inputValue,
                              label: `הוסף - ${inputValue}`,
                            });
                          }

                          return filtered;
                        }}
                        selectOnFocus
                        clearOnBlur
                        handleHomeEndKeys
                        id="existingProfessionId"
                        options={existingProfessionIdList}
                        getOptionLabel={(option) => {
                          // Value selected with enter, right from the input
                          if (typeof option === "string") {
                            return option;
                          }
                          // Add "xxx" option created dynamically
                          if (option.inputValue) {
                            return option.inputValue;
                          }
                          // Regular option
                          return option.label;
                        }}
                        renderOption={(props, option) => <li {...props}>{option.label}</li>}
                        sx={{ width: 300 }}
                        freeSolo
                        renderInput={(params) => (
                          <TextField {...params} label="בחר או הוסף מקצוע" />
                        )}
                      />
                    </Col>

                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>שלב מקצוע</h6>
                      <Input
                        placeholder="שלב מקצוע"
                        type="select"
                        name="existingStageId"
                        value={data.existingStageId}
                        onChange={handleChange}
                      >
                        <option value="בחר">בחר</option>
                        {stageOption.map((rank) => (
                          <>
                            <option value={rank.id}>{rank.value}</option>
                          </>
                        ))}
                      </Input>
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>פרופיל רפואי</h6>
                      <Input
                        placeholder="פרופיל רפואי"
                        type="select"
                        name="medicalProfile"
                        value={data.medicalProfile}
                        onChange={handleChange}
                      >
                        <option value="">בחר</option>
                        <option value="21">21</option>
                        <option value="45">45</option>
                        <option value="64">64</option>
                        <option value="72">72</option>
                        <option value="82">82</option>
                        <option value="97">97</option>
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
                        placeholder="סוג שירות"
                        type="select"
                        name="existingServiceType"
                        value={data.existingServiceType}
                        onChange={handleChange}
                      >
                        <option value="בחר">בחר</option>
                        {serviceOption.map((service) => (
                          <>
                            <option value={service.id}>{service.value}</option>
                          </>
                        ))}
                      </Input>
                    </Col>
                  </Row>
                </FormGroup>
                <FormGroup>
                  <Row
                    style={{
                      marginTop: "1rem",
                      marginBottom: "1rem",
                    }}
                  >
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
                            <>
                              <option value={pikod.id}>{pikod.name}</option>
                            </>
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
                            <>
                              <option value={ogda.id}>{ogda.name}</option>
                            </>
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
                            <>
                              <option value={hativa.id}>{hativa.name}</option>
                            </>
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
                            <>
                              <option value={gdod.id}>{gdod.name}</option>
                            </>
                          ))}
                        </Input>
                      </FormGroup>
                    </Col>
                    {/* <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>גדוד</h6>
                      <Input
                        // placeholder={textPlaceHolderInputs[5]}
                        name="gdodId"
                        type="select"
                        value={data.gdodId}
                        onChange={handleChange}
                      >
                        <option defult value="">
                          בחר
                        </option>
                        {gdodList.map((rl) => (
                          <option value={rl._id}>{rl.name}</option>
                        ))}
                      </Input>
                    </Col> */}
                  </Row>
                </FormGroup>
                <FormGroup>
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
                            stageId:
                              newValue !== "" &&
                              newValue !== null &&
                              newValue.stagesData.length === 1
                                ? newValue.stagesData[0]._id
                                : "",
                            tasks: [],
                          });
                          settemptasks({});
                        }} // sx={{ width: 300 }}
                        renderInput={(params) => <TextField {...params} label="בחר" />}
                      />
                    </Col>
                    {data.professionId != "" && data.professionId.stagesData.length !== 0 && (
                      <Col
                        style={{
                          justifyContent: "right",
                          alignContent: "right",
                          textAlign: "right",
                        }}
                      >
                        <h6 style={{}}>שלב מקצועי מבוקש לקידום</h6>
                        <Input
                          // placeholder={textPlaceHolderInputs[5]}
                          name="stageId"
                          type="select"
                          value={data.stageId}
                          onChange={handleChange}
                        >
                          <option defult value="">
                            בחר
                          </option>
                          {data.professionId.stagesData.map((rl) => (
                            <option value={rl._id}>{rl.name}</option>
                          ))}
                        </Input>
                      </Col>
                    )}
                  </Row>
                </FormGroup>
                {data.professionId != "" &&
                  data.professionId.stagesData.length !== 0 &&
                  data.professionId.stagesData.tasks?.length !== 0 && (
                    <FormGroup>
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
                            marginTop: "1rem",
                            textAlign: "right",
                          }}
                        >
                          {/* TODO-add by array from aggregation */}
                          <h6 style={{}}>ביצוע מטלות</h6>
                          {data.professionId?.stagesData
                            .filter((obj) => obj._id == data.stageId)[0]
                            ?.tasks?.map((rl) => (
                              <h6 style={{}}>
                                <Input
                                  type="checkbox"
                                  name="tasks"
                                  value={rl}
                                  checked={temptasks[rl] || false}
                                  onChange={() => handleCheckboxChange(rl)}
                                />
                                {rl}
                              </h6>
                            ))}
                        </Col>
                      </Row>
                    </FormGroup>
                  )}
                <FormGroup>
                  <h6 style={{ fontWeight: "bold" }}>הצהרת מתמודד לקידום המקצועי</h6>
                  <Col
                    style={{
                      justifyContent: "right",
                      alignContent: "right",
                      marginTop: "1rem",
                      textAlign: "right",
                    }}
                  >
                    <h6 style={{}}>
                      <Input
                        type="checkbox"
                        name="tasks"
                        // value={data.declaration}
                        checked={data.declaration}
                        onChange={() => setData({ ...data, declaration: !data.declaration })}
                      />
                      המתמודד לקידום מקצועי מכיר שההכשרה אינה מזכה בשעות לגמו"ש
                    </h6>
                  </Col>
                </FormGroup>
                <FormGroup>
                  <h5 style={{}}>חוות דעת והמלצות</h5>
                  <MDTypography variant="caption" fontWeight="medium" color="error" mt={1}>
                    יש לצרף מסמך המלצה וחוות דעת (רס"ן לפחות) או להזין את חוות הדעת בשדות המתאימים{" "}
                  </MDTypography>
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
                      <h6 style={{}}>העלאת קובץ</h6>
                      <Input
                        type="file"
                        name="recommandationFile"
                        multiple
                        accept="application/pdf,
                        image/png,
                        image/jpeg,
                        application/vnd.ms-powerpoint, 
                        application/vnd.openxmlformats-officedocument.presentationml.presentation,
                        application/msword,
                        application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        onChange={handleFileEvent}
                        // disabled={fileLimit}
                      />
                      {recommandationFile.length === 0 ? null : dataRecommandationFile}
                      <FormText color="muted">
                        ניתן להעלאות קבצי .doc .docx .jpeg .jpg .png .pdf.
                      </FormText>
                    </Col>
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
                      <h6 style={{}}>חוות דעת מפקד (רס"ן ומעלה)</h6>
                      <Input
                        placeholder='חוות דעת מפקד (רס"ן ומעלה)'
                        type="textarea"
                        name="recommandation"
                        value={data.recommandation}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                  <Row
                    style={{
                      marginTop: "1rem",
                      marginBottom: "1rem",
                    }}
                  >
                    <h6
                      style={{
                        justifyContent: "center",
                        alignContent: "center",
                        textAlign: "center",
                      }}
                    >
                      פרטי ממליץ הבקשה (רס"ן ומעלה)
                    </h6>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>מספר אישי</h6>
                      <Input
                        placeholder="מספר אישי"
                        type="string"
                        name="signaturePersonalnumber"
                        value={data.signaturePersonalnumber}
                        onChange={handleChange}
                        maxlength="8"
                        valid={validFirstCharacters.includes(
                          data.signaturePersonalnumber.charAt(0).toLowerCase()
                        )}
                        invalid={
                          data.signaturePersonalnumber.length > 0 &&
                          !validFirstCharacters.includes(
                            data.signaturePersonalnumber.charAt(0).toLowerCase()
                          )
                        }
                      />
                      {data.signaturePersonalnumber.length > 0 &&
                        !validFirstCharacters.includes(
                          data.signaturePersonalnumber.charAt(0).toLowerCase()
                        ) && (
                          <FormFeedback>התו הראשון חייב להיות 's', 'm', 'c' או 'o'</FormFeedback>
                        )}
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>דרגה</h6>
                      <Input
                        placeholder="דרגה"
                        type="string"
                        name="signatureRank"
                        value={data.signatureRank}
                        onChange={handleChange}
                        // helperText='רס"ן ומעלה'
                      />
                    </Col>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                      }}
                    >
                      <h6 style={{}}>שם מלא</h6>
                      <Input
                        placeholder="שם מלא "
                        type="string"
                        name="signatureName"
                        value={data.signatureName}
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
                      <h6 style={{}}>תפקיד</h6>
                      <Input
                        placeholder="תפקיד"
                        type="string"
                        name="signatureRole"
                        value={data.signatureRole}
                        onChange={handleChange}
                      />
                    </Col>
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
                      <h6 style={{}}>מסמכים נוספים</h6>
                      <Input
                        type="file"
                        name="filesExtra"
                        multiple
                        accept="application/pdf,
                        image/png,
                        image/jpeg,
                        application/vnd.ms-powerpoint, 
                        application/vnd.openxmlformats-officedocument.presentationml.presentation,
                        application/msword,
                        application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        onChange={handleFileEvent}
                        // disabled={fileLimit}
                      />
                      {files.length === 0 ? null : dataFiles}
                      <FormText color="muted">
                        ניתן להעלאות קבצי .doc .docx .jpeg .jpg .png .pdf.
                      </FormText>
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
                    שלח <Icon fontSize="small">upload</Icon>&nbsp;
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
