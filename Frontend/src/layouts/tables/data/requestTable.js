/* eslint-disable eqeqeq */
/* eslint-disable no-nested-ternary */
/* eslint-disable camelcase */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-plusplus */
/* eslint-disable no-underscore-dangle */
/* eslint-disable no-console */
/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable react/prop-types */
/* eslint-disable react/function-component-definition */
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
import Icon from "@mui/material/Icon";

// Material Dashboard 2 React components
import MDBadge from "components/MDBadge";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
// import MDAvatar from "components/MDAvatar";
import axios from "axios";
import MDButton from "components/MDButton";
import MDProgress from "components/MDProgress";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

// user and auth import
import { HDate } from "@hebcal/core";
import { authenticate, isAuthenticated, signin } from "auth/index";

const { user } = isAuthenticated();
// Images
// import LogoAsana from "assets/images/small-logos/logo-asana.svg";
// import logoGithub from "assets/images/small-logos/github.svg";
// import logoAtlassian from "assets/images/small-logos/logo-atlassian.svg";
// import logoSlack from "assets/images/small-logos/logo-slack.svg";
// import logoSpotify from "assets/images/small-logos/logo-spotify.svg";
// import logoInvesion from "assets/images/small-logos/logo-invision.svg";

// export default function data(merhavAmlah, typetakala, sourceHoliya, urgents, statusre, typeclass) {
export default function data(letterReciver, giftReciver, visitWanted, dead, viewType, halalID) {
  // const Project = ({ image, name }) => (
  //   <MDBox display="flex" alignItems="center" lineHeight={1}>
  //     <MDAvatar src={image} name={name} size="sm" variant="rounded" />
  //     <MDTypography display="block" variant="button" fontWeight="medium" ml={1} lineHeight={1}>
  //       {name}
  //     </MDTypography>
  //   </MDBox>
  // );
  const params = useParams();

  const [isError, setIsError] = useState(false);
  const [requestDB, setRequestDB] = useState([]);
  const [originaldata, setOriginaldata] = useState([]);

  // const [relationshipsDB, setRelationshipsDB] = useState([]);
  // const [ranks, setRanks] = useState([]);
  // const [familyStatus, setFamilyStatus] = useState([]);
  // const [forces, setForces] = useState([]);
  // const [typeService, setTypeService] = useState([]);
  // const [professions, setProfession] = useState([]);
  // const [minoritys, setMinority] = useState([]);
  // const [mainFall, setMainFall] = useState([]);
  // const [cemeterys, setCemetery] = useState([]);

  // const [pikods, setPikods] = useState([]);
  // const [ogdas, setOgdas] = useState([]);
  // const [hativas, setHativas] = useState([]);
  // const [gdods, setGdods] = useState([]);

  const [halals, setHalals] = useState([]);

  const filteruse = () => {
    const beforfilter = originaldata;
    // console.log(beforfilter);
    let filter1 = [];

    if (letterReciver === "בחר" || letterReciver === undefined) {
      filter1 = beforfilter;
    } else if (letterReciver === "true") {
      filter1 = beforfilter.filter((el) => el.letterReciver === true);
    } else if (letterReciver === "false") {
      filter1 = beforfilter.filter((el) => el.letterReciver === false);
    }

    let filter2 = [];

    if (giftReciver === "בחר" || giftReciver === undefined) {
      filter2 = filter1;
    } else if (giftReciver === "true") {
      filter2 = filter1.filter((el) => el.giftReciver === true);
    } else if (giftReciver === "false") {
      filter2 = filter1.filter((el) => el.giftReciver === false);
    }

    let filter3 = [];

    if (visitWanted === "בחר" || visitWanted === undefined) {
      filter3 = filter2;
    } else if (visitWanted === "true") {
      filter3 = filter2.filter((el) => el.visitWanted === true);
    } else if (visitWanted === "false") {
      filter3 = filter2.filter((el) => el.visitWanted === false);
    }

    let filter4 = [];

    if (dead === "בחר" || dead === undefined) {
      filter4 = filter3;
    } else if (dead === "true") {
      filter4 = filter3.filter((el) => el.dead === true);
    } else if (dead === "false") {
      filter4 = filter3.filter((el) => el.dead === false);
    }

    // let filter5 = [];

    // if (statusre.status === "בחר" || statusre.status === undefined) {
    //   filter5 = filter4;
    // } else if (statusre.status === "5") {
    //   filter5 = filter4.filter((el) => el.status === 5);
    // } else if (statusre.status === "15") {
    //   filter5 = filter4.filter((el) => el.status === 15);
    // } else if (statusre.status === "25") {
    //   filter5 = filter4.filter((el) => el.status === 25);
    // } else if (statusre.status === "50") {
    //   filter5 = filter4.filter((el) => el.status === 50);
    // } else if (statusre.status === "75") {
    //   filter5 = filter4.filter((el) => el.status === 75);
    // } else if (statusre.status === "100") {
    //   filter5 = filter4.filter((el) => el.status === 100);
    // } else if (statusre.status === "888") {
    //   filter5 = filter4.filter((el) => el.status === 888);
    // } else if (statusre.status === "999") {
    //   filter5 = filter4.filter((el) => el.status === 999);
    // }

    // let filter6 = [];

    // if (typeclass.classReport === "בחר" || typeclass.classReport === undefined) {
    //   filter6 = filter5;
    // } else {
    //   filter6 = filter5.filter((el) => el.classReport === typeclass.classReport.id);
    // }

    setRequestDB(filter4);
  };

  // useEffect(async () => {
  //   filteruse();
  // }, [letterReciver, giftReciver, visitWanted, dead]);

  const getWorkStuts = (value) => {
    let stutus = '20 ממתין להתייחסות בה"ד';
    let color = "info";
    if (value == 25) {
      stutus = '20 ממתין להתייחסות בה"ד';
      color = "info";
    } else if (value == 50) {
      stutus = "ממתין לזימון";
      color = "warning";
    } else if (value == 75) {
      stutus = "ביצע מבחן";
      color = "primary";
    } else if (value == 100) {
      stutus = "הוסמך";
      color = "success";
    } else if (value == 888) {
      stutus = "לא עומד בקריטריונים";
      color = "error";
    } else if (value == 999) {
      stutus = "לא הוסמך";
      color = "error";
    }
    return [stutus, color];
  };

  useEffect(async () => {
    const familysIDarray = [];
    // console.log(`params.id ${params.id}`);
    let axiosStr = "http://localhost:5000/authrityManagmentAPI/Request/find";
    if (user.admin === "4") {
      axiosStr = `http://localhost:5000/authrityManagmentAPI/Request/find/${params.id}`;
    } else if (viewType === "SoldiersKeva") {
      axiosStr = "http://localhost:5000/authrityManagmentAPI/Request/find";
    }
    // console.log(`axiosStr ${axiosStr}`);
    axios
      .get(axiosStr)
      .then((response) => {
        setRequestDB(response.data);
        // setOriginaldata(response.data);
      })
      .catch((error) => {
        console.log(error);
        setIsError(true);
      });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/relationship/`)
    //   .then((response) => {
    //     setRelationshipsDB(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/ranks/`)
    //   .then((response) => {
    //     setRanks(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/mainfalls`)
    //   .then((response) => {
    //     setMainFall(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/cemetery`)
    //   .then((response) => {
    //     setCemetery(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/Pikod/pikod`)
    //   .then((response) => {
    //     setPikods(response.data);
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
  const Progress = ({ color, value }) => (
    <MDBox display="flex" alignItems="center">
      <MDTypography variant="caption" color="text" fontWeight="medium">
        {value}%
      </MDTypography>
      <MDBox ml={0.5} width="9rem">
        <MDProgress variant="gradient" color={color} value={value} />
      </MDBox>
    </MDBox>
  );
  const options = {
    // weekday: 'long', // or 'short', 'narrow'
    year: "numeric",
    month: "numeric", // or 'short', 'narrow'
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    // second: 'numeric',
    // timeZoneName: 'short', // or 'long'
  };

  const dbRows = requestDB.map((cf, index) =>
    // console.log("currentHalal");
    // console.log(cf);
    ({
      // updatedDate: new Date(cf.updatedAt).toLocaleDateString(undefined, options).split(", ")[0],
      requestID: cf.requestID,
      fullName: cf.fullName,
      personalnumber: cf.personalnumber,
      gdod: cf.gdodId,
      professionId: cf.professionId,
      stageId: cf.stageId,
      appointmentDate: cf.appointmentDate,
      status: (
        <>
          <MDTypography component="p" variant="caption" color="text" fontWeight="medium">
            {getWorkStuts(cf.status)[0]}
          </MDTypography>
          <Progress
            variant="gradient"
            color={getWorkStuts(cf.status)[1]}
            value={cf.status > 100 ? 100 : cf.status}
          />
        </>
      ),
      additionalInfo: (
        <Link to={`/Requests/${cf._id}`} key={cf._id}>
          <MDButton
            variant="gradient"
            color="mekatnar"
            circular="true"
            iconOnly="true"
            size="medium"
          >
            <Icon>edit</Icon>
          </MDButton>
        </Link>
      ),
    })
  );
  // console.log(`isError ${isError}`);
  // הרשאת המשתמש.
  // 0 – קה"ד
  // 1 – מפקד מסגרת
  // 2 – מנחה הכשרות חילי
  // 3 – מנחה פיתוח המקצועיות
  // 4 – קצין כ"א

  return {
    //* the tables headers
    columns:
      user.admin === "0" || user.admin === "2" || user.admin === "4"
        ? [
            {
              Header: "מספר אסמכתא",
              accessor: "requestID",
              align: "center",
            },
            {
              Header: "מספר אישי",
              accessor: "fullName",
              align: "center",
            },
            {
              Header: "שם מלא",
              accessor: "personalnumber",
              align: "center",
            },
            {
              Header: "פיקוד",
              accessor: "pikod",
              align: "center",
            },
            {
              Header: "אוגדה",
              accessor: "ogda",
              align: "center",
            },
            {
              Header: "חטיבה",
              accessor: "hativa",
              align: "center",
            },
            {
              Header: "גדוד",
              accessor: "gdod",
              align: "center",
            },
            {
              Header: "מקצוע מבוקש",
              accessor: "professionId",
              align: "center",
            },
            {
              Header: "שלב מקצועי מבוקש",
              accessor: "stageId",
              align: "center",
            },
            {
              Header: "סטטוס הבקשה",
              accessor: "status",
              align: "center",
            },
            {
              Header: "תאריך זימון",
              accessor: "appointmentDate",
              align: "center",
            },
            {
              Header: "עריכה",
              accessor: "additionalInfo",
              align: "center",
            },
          ]
        : [
            {
              Header: "מספר אסמכתא",
              accessor: "requestID",
              align: "center",
            },
            {
              Header: "מספר אישי",
              accessor: "fullName",
              align: "center",
            },
            {
              Header: "שם מלא",
              accessor: "personalnumber",
              align: "center",
            },
            {
              Header: "פיקוד",
              accessor: "pikod",
              align: "center",
            },
            {
              Header: "אוגדה",
              accessor: "ogda",
              align: "center",
            },
            {
              Header: "חטיבה",
              accessor: "hativa",
              align: "center",
            },
            {
              Header: "גדוד",
              accessor: "gdod",
              align: "center",
            },
            {
              Header: "מקצוע מבוקש",
              accessor: "professionId",
              align: "center",
            },
            {
              Header: "שלב מקצועי מבוקש",
              accessor: "stageId",
              align: "center",
            },
            {
              Header: "סטטוס הבקשה",
              accessor: "status",
              align: "center",
            },
            {
              Header: "תאריך זימון",
              accessor: "appointmentDate",
              align: "center",
            },
            // {
            //   Header: "עריכה",
            //   accessor: "additionalInfo",
            //   align: "center",
            // },
          ],

    rows: dbRows,
    dbError: isError,
    setDBerror: setIsError,
  };
}
