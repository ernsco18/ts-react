import { useEffect, useState } from "react";
import type { Welcome } from "./interfaccia/news";
import { Alert, Col } from "react-bootstrap";
import SingleArticle from "./SingleArticle";

const URL = "https://api.spaceflightnewsapi.net/v4/articles";

const ClassComponent = function () {
  const [notizie, setNotizie] = useState<null | Welcome>(null);
  const [errore, setErrore] = useState(false);

  const getNews = () => {
    fetch(URL)
      .then((res) => {
        if (res.ok) return res.json();
        else throw new Error("Errore nella chiamata");
      })
      .then((elem) => {
        setNotizie(elem);
      })
      .catch((err) => {
        alert(err);
        setErrore(true);
      });
  };

  useEffect(() => {
    getNews();
  }, []);

  return (
    <>
      {errore && <Alert>Errore nel recupero dei dati</Alert>}
      {!errore &&
        notizie &&
        notizie.results.map((element) => {
          return (
            <Col key={element.id} xs={12} md={6} lg={4} className="text-center">
              <SingleArticle article={element} />
            </Col>
          );
        })}
    </>
  );
};

export default ClassComponent;
