import React from "react";
import Header from "./components/Header/Header";
import Banner from "./components/Banner/Banner";
import Row from "./components/Row/Row";
import Footer from "./components/Footer/Footer";
import requests from "./requests";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />
      <Banner />
      <Row 
        title="NETFLIX ORIGINALS"
        fetchUrl={requests.fetchTrending}
        isLargeRow     
      />
      <Row title="Top Rated" fetchUrl={requests.fetchTopRated} />
      <Row title="Action Movies" fetchUrl={requests.fetchActionMovies} />
      <Row title="Comedy Movies" fetchUrl={requests.fetchComedyMovies} />
      <Row title="Horror Movies" fetchUrl={requests.fetchHorrorMovies} />
      <Row title="Romance Movies" fetchUrl={requests.fetchRomanceMovies} />
      <Row title="Documentaries" fetchUrl={requests.fetchDocumentaries} />
      <Footer />
    </div>
  );
}

export default App;
