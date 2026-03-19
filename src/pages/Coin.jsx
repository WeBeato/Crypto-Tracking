import { useParams } from "react-router-dom";
import { detailsUrl } from "../constants/api";
import { useEffect, useState } from "react";
import axios from "axios";
import Spinner from "../components/ui/Spinner";
import CoinDetails from "../components/coins/CoinDetails";

export default function Coin() {
  const paramObject = useParams();

  const url = detailsUrl(paramObject.id);

  const [coin, setCoin] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    axios(url)
      .then((response) => {
        setLoading(false);
        setCoin(response.data);
      })
      .catch((error) => {
        setError("An error occured!");
      });
  }, []);

  return (
    <div className="container">
      {loading ? (
        <Spinner />
      ) : error !== "" ? (
        <h1>{error}</h1>
      ) : (
        <CoinDetails coin={coin} />
      )}
    </div>
  );
}
