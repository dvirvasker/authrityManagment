/* eslint-disable spaced-comment */
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const mongoose = require("mongoose");
const ejs = require("ejs");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const path = require("path");

// ! --------------- nodemailer --------------------

// const nodemailer = require("nodemailer");
// const hbs = require("nodemailer-express-handlebars");

// const viewPath = path.resolve(__dirname, "./templates/views/");
// const partialsPath = path.resolve(__dirname, "./templates/partials");

// ! -----------------------------------
require("dotenv").config();

//app config
const app = express();
const port = process.env.PORT || 5000;
app.set("view engine", "ejs");

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());
// !
app.use(morgan("dev"));
app.use(cookieParser());
// !
app.use("/uploads", express.static("uploads")); // to acsses the uploades folder in the server
// Configure Mongo
// const dbUrl = "mongodb://localhost/HozlaDB";
const dbUrl = process.env.DB_URL;

// Connect to Mongo with Mongoose
// Connect to Mongo with Mongoose
mongoose
  .connect(dbUrl, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    // useCreateIndex: true,
  })
  .then(() =>
    console.log("MongoDB database connection established successfully")
  )
  .catch((err) => console.log(err));

//user routes
const authRoutes = require("./routes/authentication/auth");
const userRoutes = require("./routes/authentication/users");
app.use("/TapiTableApi", authRoutes);
app.use("/TapiTableApi", userRoutes);

//Template Example Requests routes for Client
// const HolyaReports = require("./routes/reports/report");
// app.use("/TapiTableApi/HolyaReports", HolyaReports);

const CasualtiesFamily = require("./routes/casualtiesFamily/casualtiesFamily");
app.use("/TapiTableApi/CasualtiesFamily", CasualtiesFamily);

const SoldiersKeva = require("./routes/soldiersKeva/soldiersKeva");
app.use("/TapiTableApi/SoldiersKeva", SoldiersKeva);

const halals = require("./routes/halal/halal");
app.use("/TapiTableApi/halals", halals);

const ranks = require("./routes/rank/rank");
app.use("/TapiTableApi/ranks", ranks);

const familystatus = require("./routes/familystatus/familystatus");
app.use("/TapiTableApi/familystatus", familystatus);

const forces = require("./routes/force/force");
app.use("/TapiTableApi/forces", forces);

const servicetypes = require("./routes/servicetype/servicetype");
app.use("/TapiTableApi/servicetypes", servicetypes);

const professions = require("./routes/profession/profession");
app.use("/TapiTableApi/professions", professions);

const minoritys = require("./routes/minority/minority");
app.use("/TapiTableApi/minoritys", minoritys);

const mainfalls = require("./routes/mainfall/mainfall");
app.use("/TapiTableApi/mainfalls", mainfalls);

const cemeterys = require("./routes/cemetery/cemetery");
app.use("/TapiTableApi/cemetery", cemeterys);

const relationships = require("./routes/relationship/relationship");
app.use("/TapiTableApi/relationship", relationships);

const Pikod = require("./routes/units/pikod");
app.use("/TapiTableApi/Pikod", Pikod);

const pikodkashak = require("./routes/units/pikodkashak");
app.use("/TapiTableApi/pikodkashak", pikodkashak);

const unit = require("./routes/units/unit");
app.use("/TapiTableApi/unit", unit);

const Ogda = require("./routes/units/ogda");
app.use("/TapiTableApi/Ogda", Ogda);

const Hativa = require("./routes/units/hativa");
app.use("/TapiTableApi/Hativa", Hativa);

const Gdod = require("./routes/units/gdod");
app.use("/TapiTableApi/Gdod", Gdod);

const day = require("./routes/date/day");
app.use("/TapiTableApi/day", day);

const month = require("./routes/date/month");
app.use("/TapiTableApi/month", month);

const year = require("./routes/date/year");
app.use("/TapiTableApi/year", year);


//* file uploader Routes
// upload files
const fileuploaderRoutes = require("./routes/fileuploader/fileuploader");
app.use("/TapiTableApi", fileuploaderRoutes);

//! ----------------- nodemailer --------------------
// app.use(express.static(path.join(__dirname, "./public")));
// app.post("/TapiTableApi/sendemail", (req, res) => {
//   console.log(req.body);
//   const { mail } = req.body;
//   const { type } = req.body;
//   const { msd } = req.body;
//   const { reportID } = req.body;
//   const { zadik } = req.body;
//   const { amlah } = req.body;
//   const mailList = mail.map((m) => m.mail);
//   res.status(200).send({
//     status: "200",
//     message: "Mail Sent!",
//   });
//   sendEmail(mailList, type, msd, reportID, zadik, amlah);
// });
// app.post("/TapiTableApi/sendemail/sourceHoli", (req, res) => {
//   console.log("sendemail/sourceHoli");
//   console.log(req.body);
//   // const { sourceHoli } = req.body;
//   const { mail } = req.body;
//   const { msd } = req.body;
//   const { reportID } = req.body;
//   const { zadik } = req.body;
//   const { amlah } = req.body;
//   // const mailList = mail.map((m) => m.mail);
//   res.status(200).send({
//     status: "200",
//     message: "Mail Sent!",
//   });
//   sendEmailSourceHoli(mail, msd, reportID, zadik, amlah);
// });
// //FIXME_ARMY -  - uncomand the  process.env.MAIL and process.env.MAIL_PASS lines (the working mail and pass in the army)
// const transport = nodemailer.createTransport({
//   service: "Outlook",
//   // logger: true,
//   // debug: true,
//   // FIXME_ARMY - uncomand the host and the port, a copy from the given one in the manual
//   // host: "",
//   // port: ,
//   auth: {
//     user: "mail@outlook.com",
//     // user: "mail@outlook.com",
//     // user: process.env.MAIL,
//     pass: "pass",
//     // pass: "process.env.MAIL_PASS",
//   },
// });

// const sendEmail = (mailList, type, msd, reportID, zadik, amlah) => {
//   ejs.renderFile(
//     __dirname + "/templates/welcome.ejs",
//     { type, msd, reportID, zadik, amlah },
//     (err, data) => {
//       if (err) {
//         console.log(err);
//       } else {
//         var mailOptions = {
//           from: "mail@outlook.com",
//           // from: process.env.MAIL,
//           to: mailList,
//           subject: `עדכון לבקשת חוליה ${msd}`,
//           html: data,
//           attachments: [
//             {
//               filename: "Logo.png",
//               path: path.resolve(__dirname, "./image/HoliyotLogo.png"),
//               cid: "logo", //my mistake was putting "cid:logo@cid" here!
//             },
//           ],
//           // text: type,
//           // template: "index",
//           // attachments: [
//           //   { filename: "abc.jpg", path: path.resolve(__dirname, "./image/abc.jpg") },
//           // ],
//         };

//         transport.sendMail(mailOptions, (error, info) => {
//           if (error) {
//             return console.log(error);
//           }
//           console.log("Message sent: %s", info.messageId);
//         });
//       }
//     }
//   );
// };

// const sendEmailSourceHoli = (mailList, msd, reportID, zadik, amlah) => {
//   ejs.renderFile(
//     __dirname + "/templates/sourceHoli.ejs",
//     { msd, reportID, zadik, amlah },
//     (err, data) => {
//       if (err) {
//         console.log(err);
//       } else {
//         var mailOptions = {
//           from: "mail@outlook.com",
//           // from: process.env.MAIL,
//           to: mailList,
//           subject: `נדרש שיוך חוליה לבקשה מספר ${msd}`,
//           html: data,
//           attachments: [
//             {
//               filename: "Logo.png",
//               path: path.resolve(__dirname, "./image/HoliyotLogo.png"),
//               cid: "logo", //my mistake was putting "cid:logo@cid" here!
//             },
//           ],
//           // text: type,
//           // template: "index",
//           // attachments: [
//           //   { filename: "abc.jpg", path: path.resolve(__dirname, "./image/abc.jpg") },
//           // ],
//         };

//         transport.sendMail(mailOptions, (error, info) => {
//           if (error) {
//             return console.log(error);
//           }
//           console.log("Message sent: %s", info.messageId);
//         });
//       }
//     }
//   );
// };
// ! -------------------------------------

if (process.env.NODE_ENV === "production") {
  //set static folder
  app.use(express.static("frontend/build"));
  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "build", "index.html"));
  });
}

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});

//to run type: npm run devStart
