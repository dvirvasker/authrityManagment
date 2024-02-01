/* eslint-disable prettier/prettier */
/* eslint-disable prefer-template */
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
import { Link } from "react-router-dom";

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
export default function data() {
  // const Project = ({ image, name }) => (
  //   <MDBox display="flex" alignItems="center" lineHeight={1}>
  //     <MDAvatar src={image} name={name} size="sm" variant="rounded" />
  //     <MDTypography display="block" variant="button" fontWeight="medium" ml={1} lineHeight={1}>
  //       {name}
  //     </MDTypography>
  //   </MDBox>
  // );
  const [isError, setIsError] = useState(false);
  const [requestDB, setRequestDB] = useState([]);
  const [originaldata, setOriginaldata] = useState([]);

  const [ranksDB, seRanksDB] = useState([]);
  const [pikodsDB, setPikodsDB] = useState([]);
  const [ogdasDB, setOgdasDB] = useState([]);
  const [hativasDB, setHativasDB] = useState([]);
  const [gdodsDB, setGdodsDB] = useState([]);
  const [cemeteryDB, setCemeteryDB] = useState([]);

  // const filteruse = () => {
  //   const beforfilter = originaldata;
  //   console.log(beforfilter);
  //   let filter1 = [];

  //   if (merhavAmlah.merhav_amlah === "בחר" || merhavAmlah.merhav_amlah === undefined) {
  //     filter1 = beforfilter;
  //   } else {
  //     filter1 = beforfilter.filter((el) => el.merhav_amlah === merhavAmlah.merhav_amlah);
  //   }

  //   let filter2 = [];

  //   console.log(typetakala.type_happend);

  //   if (typetakala.type_happend === "בחר" || typetakala.type_happend === undefined) {
  //     filter2 = filter1;
  //   } else if (typetakala.type_happend === "true") {
  //     filter2 = filter1.filter((el) => el.type_happend === true);
  //   } else if (typetakala.type_happend === "false") {
  //     filter2 = filter1.filter((el) => el.type_happend === false);
  //   }

  //   let filter3 = [];

  //   if (sourceHoliya.source_holi === "בחר" || sourceHoliya.source_holi === undefined) {
  //     filter3 = filter2;
  //   } else {
  //     filter3 = filter2.filter((el) => el.source_holi === sourceHoliya.source_holi);
  //   }

  //   let filter4 = [];

  //   if (urgents.urgent === "בחר" || urgents.urgent === undefined) {
  //     filter4 = filter3;
  //   } else if (urgents.urgent === "true") {
  //     filter4 = filter3.filter((el) => el.urgent === true);
  //   } else if (urgents.urgent === "false") {
  //     filter4 = filter3.filter((el) => el.urgent === false);
  //   }

  //   let filter5 = [];

  //   if (statusre.status === "בחר" || statusre.status === undefined) {
  //     filter5 = filter4;
  //   } else if (statusre.status === "5") {
  //     filter5 = filter4.filter((el) => el.status === 5);
  //   } else if (statusre.status === "15") {
  //     filter5 = filter4.filter((el) => el.status === 15);
  //   } else if (statusre.status === "25") {
  //     filter5 = filter4.filter((el) => el.status === 25);
  //   } else if (statusre.status === "50") {
  //     filter5 = filter4.filter((el) => el.status === 50);
  //   } else if (statusre.status === "75") {
  //     filter5 = filter4.filter((el) => el.status === 75);
  //   } else if (statusre.status === "100") {
  //     filter5 = filter4.filter((el) => el.status === 100);
  //   } else if (statusre.status === "888") {
  //     filter5 = filter4.filter((el) => el.status === 888);
  //   } else if (statusre.status === "999") {
  //     filter5 = filter4.filter((el) => el.status === 999);
  //   }

  //   let filter6 = [];

  //   if (typeclass.classReport === "בחר" || typeclass.classReport === undefined) {
  //     filter6 = filter5;
  //   } else {
  //     filter6 = filter5.filter((el) => el.classReport === typeclass.classReport.id);
  //   }

  //   setRequestDB(filter6);
  // };

  // useEffect(async () => {
  //   filteruse();
  // }, [merhavAmlah, typetakala, sourceHoliya, urgents, statusre, typeclass]);

  useEffect(async () => {
    console.log(user.personalnumber);

    axios
      .get(`http://localhost:5000/authrityManagmentAPI/halals/getAllHalals`)
      .then((response) => {
        // const sortedProjects = response.data.sort(
        //   (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        // );
        // console.log(response);
        setRequestDB(response.data);
        setOriginaldata(response.data);
      })
      .catch((error) => {
        console.log(error);
        setIsError(true);
      });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/ranks/`)
    //   .then((response) => {
    //     seRanksDB(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/Pikod/pikod/`)
    //   .then((response) => {
    //     setPikodsDB(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/Ogda/ogda/`)
    //   .then((response) => {
    //     setOgdasDB(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/Hativa/hativa/`)
    //   .then((response) => {
    //     setHativasDB(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/Gdod/gdod/`)
    //   .then((response) => {
    //     setGdodsDB(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });

    // axios
    //   .get(`http://localhost:5000/authrityManagmentAPI/cemetery`)
    //   .then((response) => {
    //     setCemeteryDB(response.data);
    //     // console.log(response.data);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });
  }, []);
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

  const getname = (idnum, arr) => {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i]._id === idnum) return arr[i].name;
    }
    return "";
  };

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

  const dbRows = requestDB.map((sk, index) => ({
    // project: <Project image={LogoAsana} name="Asana" />,
    personalnumber: sk.personalnumber,
    updatedDate: new Date(sk.updatedAt).toLocaleDateString(undefined, options).split(", ")[0],

    rank: sk.rankD.length > 0 ? sk.rankD[0].name : "",

    firstName: sk.name,
    lastName: sk.lastname,

    date_death: sk.date_death,
    date_death_heb:
      sk.day_death_hebD.length > 0 &&
      sk.month_death_hebD.length > 0 &&
      sk.year_death_hebD.length > 0
        ? sk.day_death_hebD[0].name +
          " " +
          sk.month_death_hebD[0].name +
          " " +
          sk.year_death_hebD[0].name
        : "",
    cemetery: sk.cemeteryD.length > 0 ? sk.cemeteryD[0].name : "",

    // phoneNumber: sk.phoneNumber,

    pikod: sk.pikodD.length > 0 ? sk.pikodD[0].name : "",
    pikod_kashak: sk.pikod_kashakD.length > 0 ? sk.pikod_kashakD[0].name : "",
    unit: sk.unitD.length > 0 ? sk.unitD[0].name : "",
    // gdod: getname(sk.gdod, gdodsDB),

    // shar: sk.shar,

    additionalInfo: (
      <Link to={`/soldiersHalal/profile/${sk._id}`} key={sk._id}>
        <MDButton variant="gradient" color="mekatnar" circular="true" iconOnly="true" size="medium">
          <Icon>edit</Icon>
        </MDButton>
      </Link>
    ),
  }));
  // console.log(`isError ${isError}`);
  return {
    //* the tables headers
    columns: [
      { Header: "מספר אישי", accessor: "personalnumber", align: "center" },
      { Header: "דרגה", accessor: "rank", align: "center" },
      { Header: "שם פרטי", accessor: "firstName", align: "center" },
      { Header: "שם משפחה", accessor: "lastName", align: "center" },
      {
        Header: "פיקוד",
        accessor: "pikod",
        align: "center",
      },
      {
        Header: 'פיקוד לפי קש"ק',
        accessor: "pikod_kashak",
        align: "center",
      },
      {
        Header: "יחידה",
        accessor: "unit",
        align: "center",
      },
      // {
      //   Header: "גדוד",
      //   accessor: "gdod",
      //   align: "center",
      // },
      { Header: "תאריך פטירה", accessor: "date_death", align: "center" },
      { Header: "תאריך פטירה עברי", accessor: "date_death_heb", align: "center" },
      { Header: "בית עלמין", accessor: "cemetery", align: "center" },
      {
        Header: "עודכן לאחרונה",
        accessor: "updatedDate",
        align: "center",
      },
      {
        Header: "פרטים נוספים",
        accessor: "additionalInfo",
        align: "center",
      },
    ],

    rows: dbRows,
    dbError: isError,
    setDBerror: setIsError,
  };
}
