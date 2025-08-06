import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
// MATERIAL UI COMPONENTS
import { Button, Container, Typography } from "@mui/material";
import CloudIcon from "@mui/icons-material/Cloud";
import axios from "axios";
import { useEffect, useState } from "react";
import moment from "moment/moment";
import "moment/min/locales";
import { useTranslation } from "react-i18next";

const theme = createTheme({
  typography: {
    fontFamily: ["IBM"],
  },
});
let cancelAxios = null;
function App() {
  const { t, i18n } = useTranslation();
  //============ STATES =================
  const [temp, setTemp] = useState({
    number: null,
    description: "",
    min: null,
    max: null,
    icon: null,
    wind: {
      speed: null,
      deg: null,
    },
  });
  const [dateAndTime, setDateAndTime] = useState();
  const [locale, setLocale] = useState("ar");
  const direction = locale === "ar" ? "rtl" : "ltr";

  //============ EVENT HANDLERS =================
  function handleLanguageClick() {
    if (locale === "en") {
      moment.locale("ar");
      setLocale("ar");
      i18n.changeLanguage("ar");
    } else if (locale === "ar") {
      moment.locale("en");
      setLocale("en");
      i18n.changeLanguage("en");
    }
    setDateAndTime(moment().format("MMMM Do YYYY, h:mm:ss a"));
  }
  useEffect(() => {
    moment.locale(locale);
    i18n.changeLanguage(locale);
    setDateAndTime(moment().format("MMMM Do YYYY, h:mm:ss a"));
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=29.95&lon=31.53&appid=6620bfaf60a91886ab2e3b5b72bf5b4a",
        {
          cancelToken: new axios.CancelToken((c) => {
            cancelAxios = c;
          }),
        }
      )
      .then(function (response) {
        const responseTemp = Math.round(response.data.main.temp - 272.15);
        const min = Math.round(response.data.main.temp_min);
        const max = Math.round(response.data.main.temp_max);
        const description = response.data.weather[0].description;
        const responseIcon = response.data.weather[0].icon;
       const speed = response.data.wind.speed;
        const degree = response.data.wind.deg;
        setTemp({
          number: responseTemp,
          description: description,
          min: min,
          max: max,
          icon: `http://openweathermap.org/img/w/${responseIcon}.png`,
          speed:speed,
          deg:degree,
        });
        console.log(response);
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      });
    return () => {
      console.log("cancelling");

      cancelAxios();
    };
  }, []);
  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container
          maxWidth="sm"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100vh",
          }}
        >
          {/* CARD */}
          <div
            dir={direction}
            style={{
              width: "100%",
              backgroundColor: "rgba(28 52 91 / 36%)",
              padding: "10px",
              borderRadius: "15px",
              boxShadow: "0 11px 1px rgba(0,0,0,0.05)",
            }}
          >
            {/* CONTENT */}
            <div>
              {/* CITY & TIME */}
              <div
                style={{
                  display: "flex",
                  alignItems: "end",
                  justifyContent: "start",
                }}
                dir={direction}
              >
                <Typography
                  variant="h2"
                  gutterBottom
                  style={{ marginRight: "20px", fontWeight: "600" }}
                >
                  {t("Cairo")}
                </Typography>
                <Typography
                  variant="h5"
                  gutterBottom
                  style={{ marginRight: "20px" }}
                >
                  {dateAndTime}
                </Typography>
              </div>
              {/*== CITY & TIME==*/}
              <hr />
              {/* CONTAINER DEGREE + CLOUD ICONS */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-around",
                }}
              >
                {/* DEGREE & DISCRIPTION */}
                <div>
                  {/* TEMP */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Typography
                      variant="h1"
                      gutterBottom
                      style={{ textAlign: "right" }}
                    >
                      {temp.number}
                    </Typography>
                    <img
                      alt="weather icon"
                      style={{
                        width: "100px", // ← ما تكبرش أكتر من كده
                        height: "100px",
                      }}
                      src={temp.icon}
                    />
                  </div>
                  {/*== TEMP ==*/}
                  <Typography variant="h6">{t(temp.description)}</Typography>
                  {/* MIN + MAX */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <h5>
                      {" "}
                      {t("min")} : {temp.min}
                    </h5>
                    <h5 style={{ margin: "0 5px" }}>|</h5>
                    <h5>
                      {" "}
                      {t("max")} : {temp.max}
                    </h5>
                     </div>
                  {/*== MIN + MAX ==*/}
                    {/* SPEED + DIR */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <h5>
                      {t("Wind Speed")}: {temp.speed} {t("m/s")}
                    </h5>
                    <h5 style={{ margin: "0 5px" }}>|</h5>
                    <h5>
                      {t("Direction")}: {temp.deg}°
                    </h5>
                  </div>
                  {/*== SPEED + DIR ==*/}
                </div>
                {/*== DEGREE & DISCRIPTION ==*/}
                <CloudIcon style={{ fontSize: "200px" }} />
              </div>
              {/*== CONTAINER DEGREE + CLOUD ICONS ==*/}
            </div>
            {/*== CONTENT==*/}
          </div>
          {/*== CARD==*/}
          {/* TRANSLATION CONTAINER */}
          <div
            dir={direction}
            style={{
              display: "flex",
              justifyContent: "end",
              width: "100%",
              marginTop: "20px",
            }}
          >
            <Button
              variant="text"
              style={{
                color: "white",
              }}
              onClick={handleLanguageClick}
            >
              {locale === "en" ? "Arabic" : "إنجليزي"}
            </Button>
          </div>
          {/*== TRANSLATION CONTAINER ==*/}
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;
