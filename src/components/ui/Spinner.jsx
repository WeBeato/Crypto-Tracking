import spinner from "../../assets/images/spinner.gif";

export default function Spinner() {
  return (
    <div className="d-flex justify-content-center align-items-center">
      <img src={spinner} alt="spinner" />
    </div>
  );
}
